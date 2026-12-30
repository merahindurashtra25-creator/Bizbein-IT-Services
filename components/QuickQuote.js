"use client";
import { useState } from "react";
import { LayoutGrid, Phone, User } from "lucide-react";
import Reveal from "./Reveal";
import RecaptchaBox from "./RecaptchaBox";
import { services } from "../lib/data";

const EMPTY = { name: "", email: "", phone: "", details: "", type: "General enquiry" };

export default function QuickQuote({ source = "home", service = "", detailed = false }) {
  const initial = service ? { ...EMPTY, type: service } : EMPTY;
  const [form, setForm] = useState(initial);
  const [token, setToken] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);
  const field = (key) => ({ value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) });

  async function onSubmit(e) {
    e.preventDefault();
    if (form.phone.replace(/\D/g, "").length < 10) {
      setStatus({ type: "err", text: "Enter a phone number with at least 10 digits." });
      return;
    }
    setLoading(true);
    setStatus({ type: "", text: "" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, message: form.details.trim() || `Quote request from the ${source} page. Please call back.`, recaptchaToken: token }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not send your request.");
      setForm(initial);
      setStatus({ type: "ok", text: "Request sent. We will call you within one working day." });
    } catch (err) {
      setStatus({ type: "err", text: err.message });
    } finally {
      window.grecaptcha?.reset?.();
      setToken("");
      setLoading(false);
    }
  }

  if (detailed) {
    return (
      <form className="card form qq-form qs-form" onSubmit={onSubmit}>
        <h2 id="quote-title">Talk to Us for Free</h2>
        <label className="f">Your Name
          <input required autoComplete="name" placeholder="Type your name" {...field("name")} />
        </label>
        <label className="f">Email
          <input type="email" autoComplete="email" placeholder="Type your email" {...field("email")} />
        </label>
        <label className="f">Mobile Number
          <input required type="tel" autoComplete="tel" placeholder="Type your mobile number" {...field("phone")} />
        </label>
        <label className="f">What do you need?
          <select {...field("type")}>
            <option value="General enquiry">Choose one</option>
            {services.map((s) => <option key={s.slug}>{s.title}</option>)}
          </select>
        </label>
        <label className="f">Tell us about your work
          <textarea rows={3} placeholder="Write a few lines about what you want" {...field("details")} />
        </label>
        <RecaptchaBox onVerify={setToken} />
        <button className="btn" disabled={loading}>{loading ? "Sending..." : "Send My Enquiry"}</button>
        {status.text && <p role="status" className={status.type === "err" ? "msg-err" : "msg-ok"}>{status.text}</p>}
        <p className="qs-note">We’ll only use your details to reply to you.</p>
      </form>
    );
  }

  return (
    <Reveal delay={0.15}>
      <form className="card form qq-form quote-card" onSubmit={onSubmit}>
        <div className="qq-head">
          <h2 id="quote-title">Get a free quote</h2>
          <p className="qq-intro">We will call you within one working day.</p>
        </div>
        <label className="f">
          Full name
          <span className="qq-field">
            <User size={18} aria-hidden="true" />
            <input required autoComplete="name" placeholder="Your name" {...field("name")} />
          </span>
        </label>
        <label className="f">
          Phone number
          <span className="qq-field">
            <Phone size={18} aria-hidden="true" />
            <input required type="tel" autoComplete="tel" placeholder="10-digit mobile number" {...field("phone")} />
          </span>
        </label>
        <label className="f">
          Service
          <span className="qq-field">
            <LayoutGrid size={18} aria-hidden="true" />
            <select {...field("type")}>
              <option>General enquiry</option>
              {services.map((s) => <option key={s.slug}>{s.title}</option>)}
            </select>
          </span>
        </label>
        <RecaptchaBox onVerify={setToken} />
        <button className="btn" disabled={loading} style={{ justifyContent: "center" }}>
          {loading ? "Sending..." : "Request a call"}
        </button>
        {status.text && <p role="status" className={status.type === "err" ? "msg-err" : "msg-ok"}>{status.text}</p>}
      </form>
    </Reveal>
  );
}
