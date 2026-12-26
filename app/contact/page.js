"use client";
import Faq from "../../components/Faq";
import { Network } from "../../components/Fx";
import { useEffect, useState } from "react";
import MascotWidget from "../../components/MascotWidget";
import RecaptchaBox from "../../components/RecaptchaBox";
import { company, services } from "../../lib/data";

const faqs = [
  ["How soon will you reply?", "Within one working day."],
  ["What should I include in my message?", "Your business, what you need and the service you are interested in."],
  ["Can I email you instead?", "Yes. Write to info@bizbein.com."],
];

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
    <main>
      <section className="phero">
        <Network />
        <div className="wrap with-art">
          <div>
            <h1 className="h1">Contact us</h1>
            <p className="lead">
              Tell us about your website or marketing requirement. We reply within one working day.
            </p>
          </div>
          <MascotWidget
            src="/images/mimo-support.png"
            alt="Mimo Support Mascot"
            initialBubble="Need help?"
          />
        </div>
      </section>

      <section className="wrap sec two">
        <div>
          <h2 style={{ fontSize: 28 }}>Reach us directly</h2>
          <ul className="contact-list">
            <li>
              <b>Office</b>
              <span>{company.address}</span>
            </li>
            <li>
              <b>Email</b>
              <a className="textlink" href={`mailto:${company.email}`}>{company.email}</a>
            </li>
            <li>
              <b>Phone / WhatsApp</b>
              <span>{company.phone}</span>
            </li>
          </ul>
          <iframe
            title="BizBein Technologies Zirakpur Location"
            src={company.mapEmbedUrl}
            className="map-frame"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        <form className="card form" onSubmit={onSubmit} aria-label="Contact form">
          <h2 style={{ fontSize: 28, marginBottom: 4 }}>Send us a message</h2>
          <label className="f">
            Full name
            <input
              required
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </label>
          <label className="f">
            Email address
            <input
              required
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </label>
          <label className="f">
            Phone number (optional)
            <input
              type="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
          </label>
          <label className="f">
            Service you are interested in
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option>General enquiry</option>
              {services.map((svc) => (
                <option key={svc.slug}>{svc.title}</option>
              ))}
            </select>
          </label>
          <label className="f">
            Tell us about your business and what you need
            <textarea
              required
              rows="4"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
          </label>
          <RecaptchaBox onVerify={setRecaptchaToken} />
          <button className="btn" disabled={loading} style={{ justifyContent: "center" }}>
            {loading ? "Sending..." : "Send message"}
          </button>
          {status.text && (
            <p role="status" className={status.type === "err" ? "msg-err" : "msg-ok"}>
              {status.text}
            </p>
          )}
        </form>
      </section>
      <Faq items={faqs} ask={false} />

    </main>
  );
}
