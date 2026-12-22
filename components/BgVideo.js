"use client";
import { useEffect, useRef } from "react";

// Decorative looping background. Stays on the poster image if the visitor prefers reduced motion.
export default function BgVideo({ name }) {
  const ref = useRef(null);
  useEffect(() => {
    const video = ref.current;
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (query.matches) video.pause();
      else video.play().catch(() => {});
    };
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  return (
    <video ref={ref} className="bgvid" muted loop playsInline preload="metadata"
      poster={`/videos/${name}.jpg`} aria-hidden="true" tabIndex={-1}>
      <source src={`/videos/${name}.mp4`} type="video/mp4" />
    </video>
  );
}
