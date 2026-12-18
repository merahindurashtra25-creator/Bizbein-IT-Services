"use client";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { useCallback, useEffect, useState } from "react";
import { clientAuth, isFirebaseClientConfigured } from "../../lib/firebaseClient";

export default function AdminPage() {
  const [user, setUser] = useState(null);
  const [creds, setCreds] = useState({ email: "", password: "" });
  const [overview, setOverview] = useState({ enquiries: [] });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchOverview = useCallback(async (currentUser) => {
    if (!currentUser) return;
    setLoading(true);
    setError("");
    try {
      const token = await currentUser.getIdToken();
      const res = await fetch("/api/admin/overview", {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Unauthorized");
      setOverview(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!clientAuth) return;
    return onAuthStateChanged(clientAuth, (u) => {
      setUser(u);
      if (u) fetchOverview(u);
    });
  }, [fetchOverview]);

  async function handleLogin(e) {
    e.preventDefault();
    if (!clientAuth) return;
    setError("");
    try {
      await signInWithEmailAndPassword(clientAuth, creds.email, creds.password);
    } catch (err) {
      setError(err.message);
    }
  }

  async function authFetch(url, options = {}) {
    const token = await user.getIdToken();
    const res = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        ...(options.headers || {}),
      },
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Request failed");
    return data;
  }

  if (!isFirebaseClientConfigured) {
    return (
      <main className="wrap sec">
        <h1 className="h1">Admin Portal</h1>
        <div className="card">
          <h3>Firebase Auth Configuration Required</h3>
          <p>
            Set <code>NEXT_PUBLIC_FIREBASE_*</code> and <code>FIREBASE_*</code>{" "}
            variables in <code>.env.local</code> (see <code>.env.example</code>) to
            enable Firebase Authentication and protected Firestore admin routes.
          </p>
        </div>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="wrap sec" style={{ maxWidth: 460 }}>
        <h1 className="h1">Admin Login</h1>
        <form className="card form" onSubmit={handleLogin}>
          <input
            required
            type="email"
            placeholder="Admin email"
            value={creds.email}
            onChange={(e) => setCreds({ ...creds, email: e.target.value })}
          />
          <input
            required
            type="password"
            placeholder="Password"
            value={creds.password}
            onChange={(e) => setCreds({ ...creds, password: e.target.value })}
          />
          <button className="btn">Sign in</button>
          {error && <p className="msg-err">{error}</p>}
        </form>
      </main>
    );
  }

  return (
    <main className="wrap sec">
      <div className="row">
        <div>
          <h1 className="h1">Admin Dashboard</h1>
          <p className="lead">Signed in as {user.email}</p>
        </div>
        <button className="btn ghost sm" onClick={() => signOut(clientAuth)}>
          Sign out
        </button>
      </div>

      {error && <p className="msg-err">{error}</p>}
      {loading && <p>Refreshing data...</p>}

      <h2>Enquiries ({overview.enquiries.length})</h2>
      <div className="grid2" style={{ marginTop: 16 }}>
        {overview.enquiries.map((q) => (
          <div className="card" key={q.id}>
            <small>{q.type}</small>
            <h4>
              {q.name} ({q.email}{q.phone ? ` · ${q.phone}` : ""})
            </h4>
            <p>{q.message}</p>
          </div>
        ))}
      </div>

    </main>
  );
}
