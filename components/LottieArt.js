"use client";
import { useEffect, useRef } from "react";

// Decorative Lottie animation. Plays only while on screen; holds one frame for reduced motion.
export default function LottieArt({ name, className = "" }) {
  const ref = useRef(null);
  useEffect(() => {
    let anim, observer, cancelled = false;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    import("lottie-web/build/player/lottie_light").then(({ default: lottie }) => {
      if (cancelled || !ref.current) return;
      anim = lottie.loadAnimation({
        container: ref.current,
        renderer: "svg",
        loop: true,
        autoplay: false,
        path: `/animations/${name}.json`,
      });
      anim.addEventListener("DOMLoaded", () => {
        if (reduced) return anim.goToAndStop(Math.floor(anim.totalFrames / 2), true);
        observer = new IntersectionObserver(([e]) => (e.isIntersecting ? anim.play() : anim.pause()));
        observer.observe(ref.current);
      });
    });
    return () => {
      cancelled = true;
      observer?.disconnect();
      anim?.destroy();
    };
  }, [name]);
  return <div ref={ref} className={`lottie ${className}`.trim()} aria-hidden="true" />;
}
