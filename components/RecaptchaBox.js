"use client";
import Script from "next/script";
import { useEffect, useRef } from "react";

const SITE_KEY = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

export default function RecaptchaBox({ onVerify }) {
  const containerRef = useRef(null);
  const renderedRef = useRef(false);

  const renderWidget = () => {
    if (!SITE_KEY || !containerRef.current || renderedRef.current || !window.grecaptcha?.render) {
      return;
    }
    renderedRef.current = true;
    window.grecaptcha.render(containerRef.current, {
      sitekey: SITE_KEY,
      callback: (token) => onVerify?.(token),
      "expired-callback": () => onVerify?.(""),
    });
  };

  useEffect(() => {
    renderWidget();
  });

  if (!SITE_KEY) return null;

  return (
    <div>
      <Script
        src="https://www.google.com/recaptcha/api.js?render=explicit"
        strategy="afterInteractive"
        onLoad={renderWidget}
      />
      <div ref={containerRef} />
    </div>
  );
}
