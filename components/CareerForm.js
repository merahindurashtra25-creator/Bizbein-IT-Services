"use client";
import { useEffect, useState } from "react";
import { Briefcase, Mail, Phone, User } from "lucide-react";
import RecaptchaBox from "./RecaptchaBox";
import { careerRoles } from "../lib/more-data";

const WRAP = "qq-field";
const BOX = "!rounded-[10px] !border-[1.5px] !border-[#c3c9de] !bg-[#fff] focus:!border-[#1e263d]";

const EMPTY = { name: "", email: "", phone: "", role: "Other role", message: "" };

export default function CareerForm({ title = "Apply to join us" }) {
  const [form, setForm] = useState(EMPTY);
  const [token, setToken] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);
  const field = (key) => ({ value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) });

  // "Apply now" on a job card preselects that role here.
  useEffect(() => {
    const pick = (e) => setForm((f) => ({ ...f, role: e.detail }));
    window.addEventListener("apply-role", pick);
    return () => window.removeEventListener("apply-role", pick);
  }, []);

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
    <form className="card form qq-form mx-auto max-w-3xl" onSubmit={onSubmit} aria-label="Career enquiry form">
      <div className="qq-head">
        <h2>{title}</h2>
        <p className="qq-intro">Tell us about yourself and the role you want.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="f">
          Full name
          <span className={WRAP}>
            <User size={18} aria-hidden="true" />
            <input required autoComplete="name" placeholder="Your name" {...field("name")} />
          </span>
        </label>
        <label className="f">
          Email address
          <span className={WRAP}>
            <Mail size={18} aria-hidden="true" />
            <input required type="email" autoComplete="email" placeholder="you@example.com" {...field("email")} />
          </span>
        </label>
        <label className="f">
          Phone number
          <span className={WRAP}>
            <Phone size={18} aria-hidden="true" />
            <input required type="tel" autoComplete="tel" placeholder="10-digit mobile number" {...field("phone")} />
          </span>
        </label>
        <label className="f">
          Role
          <span className={WRAP}>
            <Briefcase size={18} aria-hidden="true" />
            <select {...field("role")}>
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
