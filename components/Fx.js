"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const CARDS = ".offer-card,.svc-card,.ind-card,.post,.proc-card";

/* Animated network drawn on canvas; pauses when off screen. */
export function Network() {
  const ref = useRef(null);
  useEffect(() => {
    const c = ref.current, ctx = c.getContext("2d");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let w, h, pts = [], raf = 0, mx = -999, my = -999;
    const size = () => {
      const d = Math.min(window.devicePixelRatio || 1, 2);
      w = c.clientWidth; h = c.clientHeight; c.width = w * d; c.height = h * d; ctx.setTransform(d, 0, 0, d, 0, 0);
      pts = Array.from({ length: Math.min(70, Math.round(w / 18)) }, () => ({ x: Math.random() * w, y: Math.random() * h, vx: (Math.random() - .5) * .35, vy: (Math.random() - .5) * .35 }));
    };
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      pts.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        for (const q of [...pts.slice(i + 1), { x: mx, y: my }]) {
          const d = Math.hypot(p.x - q.x, p.y - q.y);
          if (d < 120) { ctx.strokeStyle = `rgba(79,195,220,${(1 - d / 120) * .5})`; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
        }
        ctx.fillStyle = "rgba(170,215,228,.8)"; ctx.fillRect(p.x - 1.5, p.y - 1.5, 3, 3);
      });
      raf = requestAnimationFrame(draw);
    };
    const move = (e) => { const r = c.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    size();
    const io = new IntersectionObserver(([e]) => { cancelAnimationFrame(raf); if (e.isIntersecting) draw(); });
    io.observe(c);
    window.addEventListener("resize", size); window.addEventListener("pointermove", move);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener("resize", size); window.removeEventListener("pointermove", move); };
  }, []);
  return <canvas ref={ref} className="fx-net" aria-hidden="true" />;
}

/* Card tilt and spotlight for every page. */
export function Interactions() {
  const path = usePathname();
  useEffect(() => {
    if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
    const move = (e) => {
      const el = e.target.closest?.(CARDS);
      if (!el) return;
      const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.style.setProperty("--mx", `${x * 100}%`); el.style.setProperty("--my", `${y * 100}%`);
      el.style.setProperty("--rx", `${(.5 - y) * 6}deg`); el.style.setProperty("--ry", `${(x - .5) * 6}deg`);
    };
    document.addEventListener("pointermove", move, { passive: true });
    return () => document.removeEventListener("pointermove", move);
  }, [path]);
  return null;
}

const STAGES = [
  ["Plan", "We sketch your pages and agree the timeline."],
  ["Build", "Your design takes shape, ready for phones."],
  ["Get found", "SEO and Instagram bring people to the site."],
  ["Get enquiries", "Visitors call, message or book."],
];

/* The GIF carries the heading and steps as artwork, so the same text is repeated for screen readers and search. */
export function BuildShowcase() {
  return (
    <section className="fx-build" aria-label="How your website grows your business">
      <div className="sr-only">
        <h2>From a sketch to your next customer</h2>
        <ol>
          {STAGES.map(([t, d]) => (
            <li key={t}><h3>{t}</h3><p>{d}</p></li>
          ))}
        </ol>
      </div>
      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcSet="/gifs/sketch-to-customer.png" />
        <img src="/gifs/sketch-to-customer.gif" alt="" width="380" height="508" loading="lazy" />
      </picture>
    </section>
  );
}
