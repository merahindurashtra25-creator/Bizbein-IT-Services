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
    <video ref={ref} className={s.phoneVideo} width={640} height={360} muted loop playsInline controls
      preload="metadata" poster="/videos/genz-phone.jpg"
      aria-label="A phone showing BizBein social media posts, surrounded by likes and reactions">
      <source src="/videos/genz-phone.mp4" type="video/mp4" />
    </video>
  );
}
