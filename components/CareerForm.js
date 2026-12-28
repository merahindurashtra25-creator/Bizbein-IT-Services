"use client";
import { useState } from "react";
import RecaptchaBox from "./RecaptchaBox";
import { careerRoles } from "../lib/more-data";

const EMPTY = { name: "", email: "", phone: "", role: "Other role", message: "" };

export default function CareerForm() {
  const [form, setForm] = useState(EMPTY);
  const [token, setToken] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);
  const field = (key) => ({ value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) });

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", text: "" });
    try {
      const { role, ...rest } = form;
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...rest, type: `Career: ${role}`, recaptchaToken: token }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not send your enquiry.");
      setForm(EMPTY);
      setStatus({ type: "ok", text: "Enquiry sent. Thank you for your interest." });
    } catch (err) {
      setStatus({ type: "err", text: err.message });
    } finally {
      window.grecaptcha?.reset?.();
      setToken("");
      setLoading(false);
    }
  }

  return (
    <form className="card form mx-auto max-w-3xl" onSubmit={onSubmit} aria-label="Career enquiry form">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="f">Full name<input required autoComplete="name" {...field("name")} /></label>
        <label className="f">Email address<input required type="email" autoComplete="email" {...field("email")} /></label>
        <label className="f">Phone number<input required type="tel" autoComplete="tel" {...field("phone")} /></label>
        <label className="f">
          Role
          <select {...field("role")}>
            {careerRoles.map((r) => <option key={r.id}>{r.title}</option>)}
            <option>Other role</option>
          </select>
        </label>
      </div>
      <label className="f">Your experience and a link to your work<textarea required rows="4" {...field("message")} /></label>
      <RecaptchaBox onVerify={setToken} />
      <button className="btn" disabled={loading} style={{ justifyContent: "center" }}>
        {loading ? "Sending..." : "Send enquiry"}
      </button>
      {status.text && <p role="status" className={status.type === "err" ? "msg-err" : "msg-ok"}>{status.text}</p>}
    </form>
  );
}
