"use client";
import { useRef, useState } from "react";
import { ArrowRight, BookOpen, Code2, Mail, Megaphone, MessageCircle, PenTool, Phone, Search, Share2, User } from "lucide-react";
import RecaptchaBox from "./RecaptchaBox";
import { company } from "../lib/data";

const courses = [
  [Code2, "Web Development", "Build responsive websites with HTML, CSS, JavaScript and React.", "#1e3a8a"],
  [Megaphone, "Digital Marketing", "Plan campaigns, create content and read the results.", "#d97706"],
  [Search, "Search Engine Optimisation", "Keyword research, on-page SEO and local search basics.", "#4f46e5"],
  [PenTool, "UI / UX Design", "Design clear layouts and user flows in Figma.", "#f8b400"],
  [Share2, "Social Media Marketing", "Content calendars, reels, posts and community management.", "#1e3a8a"],
];

const contacts = [
  [MessageCircle, "Free consultation", "Chat with us on WhatsApp", `https://wa.me/${company.whatsapp}?text=${encodeURIComponent("Hello, I would like a consultation about your online courses.")}`],
  [Phone, "Call us", company.phone, `tel:${company.phone.replace(/[^+\d]/g, "")}`],
  [Mail, "Email us", company.email, `mailto:${company.email}?subject=${encodeURIComponent("Online course enquiry")}`],
];

const EMPTY = { name: "", email: "", phone: "", course: courses[0][1], message: "" };
const BOX = "!rounded-[10px] !border-[1.5px] !border-[#c3c9de] !bg-[#fff] focus:!border-[#1e263d]";

export default function CourseShop() {
  const [form, setForm] = useState(EMPTY);
  const [token, setToken] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);
  const enquiry = useRef(null);
  const nameInput = useRef(null);
  const field = (key) => ({ value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) });

  function apply(course) {
    setForm((f) => ({ ...f, course }));
    setStatus({ type: "", text: "" });
    enquiry.current.scrollIntoView({ behavior: "smooth", block: "start" });
    nameInput.current.focus({ preventScroll: true });
  }

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", text: "" });
    try {
      const { course, message, ...rest } = form;
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...rest,
          type: `Course: ${course}`,
          message: message.trim() || `I would like to join the ${course} course.`,
          recaptchaToken: token,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not send your enquiry.");
      setForm(EMPTY);
      setStatus({ type: "ok", text: "Enquiry sent. We will contact you about your course." });
    } catch (err) {
      setStatus({ type: "err", text: err.message });
    } finally {
      window.grecaptcha?.reset?.();
      setToken("");
      setLoading(false);
    }
  }

  return (
    <>
      <section className="wrap sec" id="courses">
        <h2 className="dh"><span>Online courses</span></h2>
        <ul className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map(([Icon, title, text, color]) => (
            <li key={title} className="relative flex flex-col overflow-hidden rounded-2xl border border-[#d9ddea] p-6 shadow-[0_14px_30px_-20px_rgba(21,26,42,.35)] transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl">
              <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: color }} />
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[#f8b50e] text-[#1e263d]">
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3 className="!mb-2 !mt-4 !text-xl">{title}</h3>
              <p className="mb-5 mt-0">{text}</p>
              <button type="button" className="btn mt-auto !justify-center" onClick={() => apply(title)}>
                Click to apply <ArrowRight size={16} aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap sec !pt-0 scroll-mt-24" id="enquiry" ref={enquiry}>
        <h2 className="dh"><span>Course enquiry</span></h2>
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.35fr]">
          <div>
            <h3 className="!mb-3 !mt-0 !text-3xl">Talk to our team</h3>
            <p className="lead !mt-0">
              Not sure which course suits you? Ask us for a consultation before you apply.
            </p>
            <ul className="m-0 mt-6 grid list-none gap-4 p-0">
              {contacts.map(([Icon, label, value, href]) => (
                <li key={label}>
                  <a href={href} className="flex items-center gap-4 rounded-2xl border border-[#d9ddea] p-4 no-underline transition hover:-translate-y-0.5 hover:border-[#f8b50e] hover:shadow-lg">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#f8b50e] text-[#1e263d]">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 break-words text-[#1e263d]">
                      <b className="block">{label}</b>
                      {value}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        <form className="card form qq-form mx-auto w-full max-w-3xl" onSubmit={onSubmit} aria-label="Course enquiry form">
          <div className="qq-head">
            <h2>Apply for {form.course}</h2>
            <p className="qq-intro">Enter your details and we will contact you.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="f">
              Full name
              <span className="qq-field">
                <User size={18} aria-hidden="true" />
                <input ref={nameInput} required autoComplete="name" placeholder="Your name" {...field("name")} />
              </span>
            </label>
            <label className="f">
              Email address
              <span className="qq-field">
                <Mail size={18} aria-hidden="true" />
                <input required type="email" autoComplete="email" placeholder="you@example.com" {...field("email")} />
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
              Course
              <span className="qq-field">
                <BookOpen size={18} aria-hidden="true" />
                <select {...field("course")}>
                  {courses.map(([, title]) => <option key={title}>{title}</option>)}
                </select>
              </span>
            </label>
          </div>
          <label className="f">
            Message (optional)
            <textarea rows="3" placeholder="Your current level or any questions" className={BOX} {...field("message")} />
          </label>
          <RecaptchaBox onVerify={setToken} />
          <button className="btn !justify-center" disabled={loading}>
            {loading ? "Sending..." : "Send enquiry"}
          </button>
          {status.text && <p role="status" className={status.type === "err" ? "msg-err" : "msg-ok"}>{status.text}</p>}
        </form>
        </div>
      </section>
    </>
  );
}
