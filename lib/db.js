import { adminDb } from "./firebaseAdmin";

// In-memory fallback store used when Firestore credentials are not configured yet
const memoryStore = {
  enquiries: [],
};

export async function listCollection(name) {
  if (adminDb) {
    const snap = await adminDb.collection(name).orderBy("createdAt", "desc").get().catch(async () => {
      return adminDb.collection(name).get();
    });
    if (!snap.empty) {
      return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    }
  }
  return memoryStore[name] || [];
}

export async function addDocument(name, data) {
  const payload = { ...data, createdAt: new Date().toISOString() };
  if (adminDb) {
    const ref = await adminDb.collection(name).add(payload);
    return { id: ref.id, ...payload };
  }
  const item = { id: String(Date.now()), ...payload };
  if (!memoryStore[name]) memoryStore[name] = [];
  memoryStore[name].unshift(item);
  return item;
}

export async function deleteDocument(name, id) {
  if (adminDb) {
    await adminDb.collection(name).doc(String(id)).delete();
    return true;
  }
  if (memoryStore[name]) {
    memoryStore[name] = memoryStore[name].filter((item) => String(item.id) !== String(id));
  }
  return true;
}
