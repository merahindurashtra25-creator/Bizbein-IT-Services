"use client";
import { useEffect, useRef } from "react";
import s from "./genz.module.css";

// Decorative hero background. Shows the poster if the visitor prefers reduced motion.
export default function PhoneVideo() {
  const ref = useRef(null);
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ref.current.muted = true;
      ref.current.play().catch(() => {});
    }
  }, []);
  return (
    <video ref={ref} className={s.bgVideo} muted loop playsInline
      preload="auto" poster="/videos/genz-phone.jpg"
      aria-hidden="true" tabIndex={-1}>
      <source src="/videos/genz-phone.mp4" type="video/mp4" />
    </video>
  );
}
