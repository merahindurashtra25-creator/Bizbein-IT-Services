"use client";
import { useEffect, useState } from "react";
import RecaptchaBox from "../../components/RecaptchaBox";
import { company, services } from "../../lib/data";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    type: "General enquiry",
    message: "",
  });
  const [recaptchaToken, setRecaptchaToken] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  // Pre-select the service when arriving from a service page (/contact?service=seo)
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("service");
    const match = services.find((s) => s.slug === slug);
    if (match) setForm((f) => ({ ...f, type: match.title }));
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", text: "" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, recaptchaToken }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not send message.");
      setStatus({
        type: "ok",
        text: "Message sent! We will contact you within one working day.",
      });
      setForm({ name: "", email: "", phone: "", type: "General enquiry", message: "" });
    } catch (err) {
      setStatus({ type: "err", text: err.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="wrap sec two">
      <div>
        <h1 className="h1">Contact us</h1>
        <p className="lead">
          Tell us about your website or marketing requirement. We reply within one
          working day.
        </p>
        <p>
          <strong>Office:</strong> {company.address}
        </p>
        <p>
          <strong>Email:</strong> {company.email}
        </p>
        <p>
          <strong>Phone / WhatsApp:</strong> {company.phone}
        </p>
        <iframe
          title="BizBein Innovations Zirakpur Location"
          src={company.mapEmbedUrl}
          className="map-frame"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>

      <form className="card form" onSubmit={onSubmit} aria-label="Contact form">
        <h3>Send us a message</h3>
        <input
          required
          aria-label="Full name"
          placeholder="Full name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <input
          required
          type="email"
          aria-label="Email address"
          placeholder="Email address"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="tel"
          aria-label="Phone number"
          placeholder="Phone number (optional)"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <select
          aria-label="Service you are interested in"
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <option>General enquiry</option>
          {services.map((svc) => (
            <option key={svc.slug}>{svc.title}</option>
          ))}
        </select>
        <textarea
          required
          rows="4"
          aria-label="Your message"
          placeholder="Tell us about your business and what you need"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
        <RecaptchaBox onVerify={setRecaptchaToken} />
        <button className="btn" disabled={loading}>
          {loading ? "Sending..." : "Send message"}
        </button>
        {status.text && (
          <p role="status" className={status.type === "err" ? "msg-err" : "msg-ok"}>
            {status.text}
          </p>
        )}
      </form>
    </main>
  );
}
