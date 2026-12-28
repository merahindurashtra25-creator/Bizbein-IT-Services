"use client";
import { useEffect, useRef } from "react";
import s from "./genz.module.css";

// Autoplays muted; visitors can turn sound on with the controls.
export default function PhoneVideo() {
  const ref = useRef(null);
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      ref.current.muted = true;
      ref.current.play().catch(() => {});
    }
  }, []);
  return (
    <video ref={ref} className={s.phoneVideo} muted loop playsInline controls
      preload="auto" poster="/videos/genz-phone.jpg"
      aria-label="BizBein promo: a phone showing social media posts and reactions">
      <source src="/videos/genz-phone.mp4" type="video/mp4" />
    </video>
  );
}
