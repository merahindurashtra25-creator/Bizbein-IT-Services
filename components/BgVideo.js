"use client";
import { useEffect, useRef } from "react";

// Decorative looping background. Stays on the poster image if the visitor prefers reduced motion.
export default function BgVideo({ name, hd = false }) {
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
      poster={`/videos/${name}${hd ? "-hd" : ""}.jpg`} aria-hidden="true" tabIndex={-1}>
      {hd ? (
        <>
          {/* 4K for wider screens, 1080p for phones and small tablets */}
          <source src={`/videos/${name}-4k.mp4`} type="video/mp4" media="(min-width: 1024px)" />
          <source src={`/videos/${name}-1080.mp4`} type="video/mp4" />
        </>
      ) : (
        <source src={`/videos/${name}.mp4`} type="video/mp4" />
      )}
    </video>
  );
}
