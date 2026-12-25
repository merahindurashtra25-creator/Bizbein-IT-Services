"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, X } from "lucide-react";
import RecaptchaBox from "./RecaptchaBox";
import { services } from "../lib/data";

const EMPTY = { name: "", email: "", phone: "", type: "General enquiry", message: "" };

// Side panel shown while `children` is on screen. Its button opens the full enquiry form.
export default function EnquiryDrawer({ children }) {
  const area = useRef(null);
  const dialog = useRef(null);
  const [inView, setInView] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [token, setToken] = useState("");
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);
  const field = (key) => ({ value: form[key], onChange: (e) => setForm({ ...form, [key]: e.target.value }) });

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { rootMargin: "-40% 0px -40% 0px" });
    io.observe(area.current);
    return () => io.disconnect();
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", text: "" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, recaptchaToken: token }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not send your enquiry.");
      setForm(EMPTY);
      setStatus({ type: "ok", text: "Enquiry sent. We will contact you within one working day." });
    } catch (err) {
      setStatus({ type: "err", text: err.message });
    } finally {
      window.grecaptcha?.reset?.();
      setToken("");
      setLoading(false);
    }
  }

  return (
    <div ref={area}>
      {children}

      <aside
        aria-label="Free consultation"
        className={`fixed right-0 top-[106px] z-30 rounded-l-2xl bg-[#363a53] p-1.5 text-white shadow-xl transition-[transform,visibility] duration-500 md:top-28 md:w-72 md:p-5 ${
          inView ? "visible translate-x-0" : "invisible translate-x-full"
        }`}
      >
        <p className="m-0 hidden text-lg font-bold leading-snug md:block">Ready to grow your business online?</p>
        <p className="mb-4 mt-2 hidden text-sm text-white/80 md:block">
          Websites, SEO and digital marketing. Your first call is free.
        </p>
        <button type="button" className="btn max-md:!px-3 max-md:!py-2 max-md:!text-sm" onClick={() => dialog.current.showModal()}>
          Consult with us <ArrowRight size={18} aria-hidden="true" />
        </button>
      </aside>

      <dialog
        ref={dialog}
        aria-labelledby="enquiry-title"
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="fixed inset-0 my-auto ml-auto mr-3 h-fit max-h-[calc(100dvh-24px)] w-[calc(100%-24px)] max-w-[460px] overflow-y-auto overscroll-contain rounded-2xl border-0 bg-white p-0 text-[#363a53] shadow-2xl backdrop:bg-black/50"
      >
        <form className="form !gap-3 p-5 [&_.f]:!m-0 [&_.f]:!gap-1 [&_.f]:text-sm [&_input]:!py-2 [&_select]:!py-2 [&_textarea]:!py-2" onSubmit={onSubmit}>
          <div className="flex items-center justify-between gap-4">
            <h2 id="enquiry-title" className="m-0 text-xl">Send us your enquiry</h2>
            <button type="button" aria-label="Close" className="rounded-full p-2 hover:bg-black/5" onClick={() => dialog.current.close()}>
              <X size={22} aria-hidden="true" />
            </button>
          </div>
          <label className="f">Full name<input required autoComplete="name" {...field("name")} /></label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="f">Email<input required type="email" autoComplete="email" {...field("email")} /></label>
            <label className="f">Phone (optional)<input type="tel" autoComplete="tel" {...field("phone")} /></label>
          </div>
          <label className="f">
            Service you are interested in
            <select {...field("type")}>
              <option>General enquiry</option>
              {services.map((s) => <option key={s.slug}>{s.title}</option>)}
            </select>
          </label>
          <label className="f">
            Tell us about your business and what you need
            <textarea required rows="3" {...field("message")} />
          </label>
          <RecaptchaBox onVerify={setToken} />
          <button className="btn" disabled={loading} style={{ justifyContent: "center" }}>
            {loading ? "Sending..." : "Send enquiry"}
          </button>
          {status.text && <p role="status" className={status.type === "err" ? "msg-err" : "msg-ok"}>{status.text}</p>}
        </form>
      </dialog>
    </div>
  );
}
