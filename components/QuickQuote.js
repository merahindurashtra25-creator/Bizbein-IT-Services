"use client";
import { useState } from "react";
import Reveal from "./Reveal";
import RecaptchaBox from "./RecaptchaBox";
import { services } from "../lib/data";

const EMPTY = { name: "", phone: "", type: "General enquiry" };

export default function QuickQuote() {
  const [form, setForm] = useState(EMPTY);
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
        body: JSON.stringify({ ...form, message: "Quote request from the home page. Please call back.", recaptchaToken: token }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not send your request.");
      setForm(EMPTY);
      setStatus({ type: "ok", text: "Request sent. We will call you within one working day." });
    } catch (err) {
      setStatus({ type: "err", text: err.message });
    } finally {
      window.grecaptcha?.reset?.();
      setToken("");
      setLoading(false);
    }
  }

  return (
    <section className="wrap sec two" aria-labelledby="quote-title">
      <div>
        <Reveal direction="left">
          <h2 id="quote-title">Get a free quote</h2>
          <p className="lead">Leave your number and pick a service. We will call you to understand what you need.</p>
        </Reveal>
        <ol className="qq-steps">
          {["Send your number", "We call within one working day", "Tell us what you need"].map((t, i) => (
            <li key={t}><Reveal direction="left" delay={0.2 + i * 0.18}><span>{i + 1}</span>{t}</Reveal></li>
          ))}
        </ol>
      </div>
      <Reveal direction="right" delay={0.15}>
      <form className="card form qq-form" onSubmit={onSubmit}>
        <label className="f">Full name<input required autoComplete="name" {...field("name")} /></label>
        <label className="f">Phone number<input required type="tel" autoComplete="tel" {...field("phone")} /></label>
        <label className="f">
          Service
          <select {...field("type")}>
            <option>General enquiry</option>
            {services.map((s) => <option key={s.slug}>{s.title}</option>)}
          </select>
        </label>
        <RecaptchaBox onVerify={setToken} />
        <button className="btn" disabled={loading} style={{ justifyContent: "center" }}>
          {loading ? "Sending..." : "Request a call"}
        </button>
        {status.text && <p role="status" className={status.type === "err" ? "msg-err" : "msg-ok"}>{status.text}</p>}
      </form>
      </Reveal>
    </section>
  );
}
