"use client";
import { useEffect, useState } from "react";
import { Briefcase, Mail, Phone, Upload, User } from "lucide-react";
import RecaptchaBox from "./RecaptchaBox";
import { careerRoles } from "../lib/more-data";

const WRAP = "qq-field";
const BOX = "!rounded-[10px] !border-[1.5px] !border-[#c3c9de] !bg-[#fff] focus:!border-[#1e263d]";

const EMPTY = { name: "", email: "", phone: "", role: "Other role", message: "" };

export default function CareerForm({ title = "Apply to join us", roles, type = "Career" }) {
  const options = roles || [...careerRoles.map((r) => r.title), "Other role"];
  const empty = roles ? { ...EMPTY, role: roles[0] } : EMPTY;
  const [form, setForm] = useState(empty);
  const [resume, setResume] = useState(null);
  const [fileKey, setFileKey] = useState(0);
  const [token, setToken] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);
  const field = (key) => ({ value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) });

  // "Apply now" on a job card preselects that role here.
  useEffect(() => {
    const pick = (e) => setForm((f) => ({ ...f, role: e.detail }));
    const click = (e) => {
      const role = e.target.closest?.("[data-apply-role]")?.dataset.applyRole;
      if (role) setForm((f) => ({ ...f, role }));
    };
    window.addEventListener("apply-role", pick);
    document.addEventListener("click", click);
    return () => {
      window.removeEventListener("apply-role", pick);
      document.removeEventListener("click", click);
    };
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", text: "" });
    try {
      const { role, ...rest } = form;
      const res = await fetch("/api/contact", {
        method: "POST",
        body: (() => {
          const data = new FormData();
          Object.entries({ ...rest, type: `${type}: ${role}`, recaptchaToken: token }).forEach(([k, v]) => data.append(k, v));
          if (resume) data.append("resume", resume);
          return data;
        })(),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not send your enquiry.");
      setForm(empty);
      setResume(null);
      setFileKey((k) => k + 1);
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
              {options.map((o) => <option key={o}>{o}</option>)}
            </select>
          </span>
        </label>
      </div>
      <label className="f">
        Your experience and a link to your work
        <textarea required rows="4" placeholder="Skills, past projects and a portfolio or GitHub link" className={BOX} {...field("message")} />
      </label>
      <label className="f">
        Upload your resume (optional)
        <span className="flex items-center gap-3 rounded-[10px] border-[1.5px] border-dashed border-[#c3c9de] bg-[#fff] p-3">
          <Upload size={20} className="shrink-0" aria-hidden="true" />
          <input
            key={fileKey}
            type="file"
            accept=".pdf,.doc,.docx"
            className="min-w-0 flex-1 !border-0 !bg-transparent !p-0 text-sm !shadow-none file:mr-3 file:cursor-pointer file:rounded-lg file:border-0 file:bg-[#1e263d] file:px-4 file:py-2 file:font-bold file:text-white"
            onChange={(e) => {
              const file = e.target.files[0] || null;
              const tooBig = file?.size > 3 * 1024 * 1024;
              e.target.setCustomValidity(tooBig ? "Resume must be 3 MB or smaller." : "");
              if (tooBig) e.target.reportValidity();
              setResume(file);
            }}
          />
        </span>
        <span className="text-xs font-normal">PDF, DOC or DOCX, up to 3 MB</span>
      </label>
      <RecaptchaBox onVerify={setToken} />
      <button className="btn" disabled={loading} style={{ justifyContent: "center" }}>
        {loading ? "Sending..." : "Send enquiry"}
      </button>
      {status.text && <p role="status" className={status.type === "err" ? "msg-err" : "msg-ok"}>{status.text}</p>}
    </form>
  );
}
