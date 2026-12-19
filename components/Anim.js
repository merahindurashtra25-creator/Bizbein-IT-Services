"use client";
import { useEffect, useRef, useState } from "react";

const reduce = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Children fade/slide in one after another when the block scrolls into view.
 *  Content stays visible if JavaScript is off or motion is reduced. */
export function InView({ children, className = "", threshold = 0.15, as: Tag = "div" }) {
  const ref = useRef(null);
  const [state, setState] = useState("idle"); // idle -> armed -> in

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce() || !("IntersectionObserver" in window)) return;
    const r = el.getBoundingClientRect();
    if (r.top < window.innerHeight * 0.9) return; // already visible on load: leave as is
    setState("armed");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setState("in");
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return (
    <Tag ref={ref} className={`${className} rv ${state}`.trim()}>
      {children}
    </Tag>
  );
}

/** Counts up to a value like "100+" the first time it is seen. */
export function CountUp({ value, duration = 1300 }) {
  const m = /^(\d+)(.*)$/.exec(String(value));
  const target = m ? parseInt(m[1], 10) : null;
  const suffix = m ? m[2] : "";
  const [n, setN] = useState(target);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (target === null || !el || reduce() || !("IntersectionObserver" in window)) return;
    let raf;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (t) => {
          const p = Math.min((t - start) / duration, 1);
          setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        setN(0);
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, duration]);

  if (target === null) return <span>{value}</span>;
  return (
    <span ref={ref} aria-label={String(value)}>
      {n}
      {suffix}
    </span>
  );
}
