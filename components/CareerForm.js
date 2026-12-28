"use client";
import { useState } from "react";
import { Briefcase, Mail, Phone, User } from "lucide-react";
import RecaptchaBox from "./RecaptchaBox";
import { careerRoles } from "../lib/more-data";

const WRAP = "relative block";
const ICON = "pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#1e263d]";
const BOX = "!rounded-xl !border-[#d9ddea] !bg-[#faf8f3] focus:!border-[#1e263d] focus:!bg-white";
const INPUT = `${BOX} !pl-11`;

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
    <form className="form mx-auto max-w-3xl rounded-2xl border border-[#d9ddea] border-t-4 border-t-[#1e263d] bg-white p-6 shadow-[0_18px_40px_-28px_rgba(21,26,42,.35)] sm:p-8" onSubmit={onSubmit} aria-label="Career enquiry form">
      <p className="m-0 text-center">Tell us about yourself and the role you want.</p>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="f">
          Full name
          <span className={WRAP}>
            <User size={18} className={ICON} aria-hidden="true" />
            <input required autoComplete="name" placeholder="Your name" className={INPUT} {...field("name")} />
          </span>
        </label>
        <label className="f">
          Email address
          <span className={WRAP}>
            <Mail size={18} className={ICON} aria-hidden="true" />
            <input required type="email" autoComplete="email" placeholder="you@example.com" className={INPUT} {...field("email")} />
          </span>
        </label>
        <label className="f">
          Phone number
          <span className={WRAP}>
            <Phone size={18} className={ICON} aria-hidden="true" />
            <input required type="tel" autoComplete="tel" placeholder="10-digit mobile number" className={INPUT} {...field("phone")} />
          </span>
        </label>
        <label className="f">
          Role
          <span className={WRAP}>
            <Briefcase size={18} className={ICON} aria-hidden="true" />
            <select className={INPUT} {...field("role")}>
              {careerRoles.map((r) => <option key={r.id}>{r.title}</option>)}
              <option>Other role</option>
            </select>
          </span>
        </label>
      </div>
      <label className="f">
        Your experience and a link to your work
        <textarea required rows="4" placeholder="Skills, past projects and a portfolio or GitHub link" className={BOX} {...field("message")} />
      </label>
      <RecaptchaBox onVerify={setToken} />
      <button className="btn" disabled={loading} style={{ justifyContent: "center" }}>
        {loading ? "Sending..." : "Send enquiry"}
      </button>
      {status.text && <p role="status" className={status.type === "err" ? "msg-err" : "msg-ok"}>{status.text}</p>}
    </form>
  );
}
