import { adminAuth, isFirebaseAdminConfigured } from "./firebaseAdmin";

export async function requireAdmin(request) {
  if (!isFirebaseAdminConfigured || !adminAuth) {
    return {
      ok: false,
      status: 503,
      error: "Firebase Admin is not configured. Set FIREBASE_* environment variables.",
    };
  }

  const header = request.headers.get("authorization") || "";
  const token = header.startsWith("Bearer ") ? header.slice(7).trim() : "";
  if (!token) {
    return { ok: false, status: 401, error: "Missing authorization token." };
  }

  try {
    const decoded = await adminAuth.verifyIdToken(token);
    const allowedEmails = (process.env.ADMIN_EMAILS || "")
      .split(",")
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean);

    const isAdmin =
      decoded.role === "admin" ||
      decoded.admin === true ||
      (decoded.email && allowedEmails.includes(decoded.email.toLowerCase()));

    if (!isAdmin) {
      return { ok: false, status: 403, error: "Admin role required." };
    }

    return { ok: true, user: decoded };
  } catch {
    return { ok: false, status: 401, error: "Invalid or expired session token." };
  }
}
