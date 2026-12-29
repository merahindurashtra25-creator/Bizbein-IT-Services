"use client";
import Faq from "../../components/Faq";
import { useEffect, useState } from "react";
import { Briefcase, Mail, MapPin, MessageCircle, Phone, User } from "lucide-react";
import RecaptchaBox from "../../components/RecaptchaBox";
import { company, services } from "../../lib/data";

const faqs = [
  ["How soon will you reply?", "Within one working day."],
  ["What should I include in my message?", "Your business, what you need and the service you are interested in."],
  ["Can I email you instead?", "Yes. Write to info@bizbein.com."],
  ["Can I message you on WhatsApp?", "Yes. Use the WhatsApp card at the top of this page."],
  ["Where is your office?", "SCO 42, Second Floor, VIP Road, Zirakpur, SAS Nagar (Mohali), Punjab 140603."],
  ["Is a phone number required in this form?", "No. It is optional here, but it helps if you would like a call."],
  ["Can I ask about more than one service?", "Yes. Choose General enquiry and list what you need in your message."],
  ["Is the first call free?", "Yes. Every project starts with a free call and a written plan."],
];

export default function ContactPage() {
  const methods = [
    [Phone, "Call us", company.phone, `tel:${company.phone.replace(/[^+\d]/g, "")}`],
    [MessageCircle, "WhatsApp", "Chat with us", `https://wa.me/${company.whatsapp}`],
    [Mail, "Email", company.email, `mailto:${company.email}`],
  ];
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
      <section className="relative overflow-hidden border-b border-[#d9ddea]">
        {/* Blurred copy fills the sides so the whole banner fits a short strip without cutting its text. */}
        <img src="/images/banners/contact-banner.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl" />
        <img src="/images/banners/contact-banner.jpg" alt="" width={1920} height={499} fetchPriority="high" className="relative mx-auto block h-auto w-full object-contain sm:h-[158px]" />
        <div className="relative bg-[#faf8f3] px-4 py-5 text-center sm:sr-only">
          <h1 className="!m-0 !text-3xl">Contact us</h1>
          <p className="mb-0 mt-2">Tell us about your website or marketing requirement. We reply within one working day.</p>
        </div>
      </section>

      <section className="wrap sec !pb-0">
        <ul className="m-0 grid list-none gap-5 p-0 md:grid-cols-3">
          {methods.map(([Icon, label, value, href]) => (
            <li key={label}>
              <a href={href} className="flex h-full items-center gap-4 rounded-2xl border border-[#d9ddea] shadow-[0_14px_30px_-20px_rgba(21,26,42,.35)] p-5 no-underline">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#f8b50e] text-[#1e263d]">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <span>
                  <b className="block text-lg text-[#1e263d]">{label}</b>
                  <span className="text-[#1e263d]">{value}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap sec grid items-stretch gap-6 lg:grid-cols-[1.2fr_1fr]">
        <form className="card form qq-form" onSubmit={onSubmit} aria-label="Contact form">
          <div className="qq-head">
            <h2>Send us a message</h2>
            <p className="qq-intro">We reply within one working day.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
          <label className="f">
            Full name
            <span className="qq-field">
              <User size={18} aria-hidden="true" />
            <input
              required
              autoComplete="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
            </span>
          </label>
          <label className="f">
            Email address
            <span className="qq-field">
              <Mail size={18} aria-hidden="true" />
            <input
              required
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            </span>
          </label>
          <label className="f">
            Phone number (optional)
            <span className="qq-field">
              <Phone size={18} aria-hidden="true" />
            <input
              type="tel"
              autoComplete="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
            />
            </span>
          </label>
          <label className="f">
            Service you are interested in
            <span className="qq-field">
              <Briefcase size={18} aria-hidden="true" />
            <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })}>
              <option>General enquiry</option>
              {services.map((svc) => (
                <option key={svc.slug}>{svc.title}</option>
              ))}
            </select>
            </span>
          </label>
          </div>
          <label className="f">
            Tell us about your business and what you need
            <textarea
              required
              rows="4"
              placeholder="Your business, goals and any timeline"
              className="!rounded-[10px] !border-[1.5px] !border-[#c3c9de] !bg-[#fff] focus:!border-[#1e263d]"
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

        <div className="flex flex-col rounded-3xl bg-[#1e263d] p-6 sm:p-8">
          <h2 className="!mb-4 !mt-0 flex items-center gap-2 !text-white">
            <MapPin size={24} className="text-[#f8b50e]" aria-hidden="true" /> Visit our office
          </h2>
          <p className="mb-5 mt-0 !text-white">{company.address}</p>
          <iframe
            title="BizBein InfoTech Zirakpur Location"
            src={company.mapEmbedUrl}
            className="min-h-[320px] w-full flex-1 rounded-2xl border-2 border-[#f8b50e]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a
            className="btn mt-5 !justify-center"
            href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(company.address)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get directions
          </a>
        </div>
      </section>
      <Faq items={faqs} ask={false} />

    </main>
  );
}
