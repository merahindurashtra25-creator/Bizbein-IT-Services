"use client";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion, useScroll, useTransform, useReducedMotion, useMotionValueEvent } from "framer-motion";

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

/* Scroll-driven illustration: the section pins while the website assembles. */
export function BuildShowcase() {
  const ref = useRef(null);
  const still = useReducedMotion();
  const [stage, setStage] = useState(0);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(p, "change", (v) => setStage(Math.min(3, Math.floor(v * 4))));
  const s = still ? 3 : stage;
  const paint = useTransform(p, [.2, .42], [0, 1]);
  const line = useTransform(p, [.48, .72], [0, 1]);
  const blocks = [[40, 70, 250, 130], [305, 70, 215, 130], [40, 215, 150, 105], [205, 215, 150, 105], [370, 215, 150, 105]];
  const fills = ["#0b6b85", "#4fc3dc", "#d7eaf0", "#c4e3ec", "#e6eff2"];
  return (
    <section ref={ref} className={`fx-build ${still ? "still" : ""}`} aria-label="How your website grows your business">
      <div className="fx-pin">
        <div className="wrap fx-cols">
          <div>
            <h2>From a sketch to your next customer</h2>
            <ol>
              {STAGES.map(([t, d], i) => (
                <li key={t} className={i === s ? "on" : i < s ? "done" : ""}><h3>{t}</h3><p>{d}</p></li>
              ))}
            </ol>
          </div>
          <svg viewBox="0 0 560 420" aria-hidden="true">
            <rect x="12" y="12" width="536" height="396" rx="18" fill="#fff" />
            {[36, 56, 76].map((x, i) => <circle key={x} cx={x} cy="40" r="6" fill={["#f26d6d", "#f59a23", "#35b37e"][i]} />)}
            <rect x="110" y="30" width="340" height="20" rx="10" fill="#eef2f9" />
            {blocks.map(([x, y, w, h], i) => (
              <motion.g key={i} initial={still ? false : { opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * .12 }}>
                <rect x={x} y={y} width={w} height={h} rx="10" fill="none" stroke="#9aabd0" strokeDasharray="6 5" />
                <motion.rect x={x} y={y} width={w} height={h} rx="10" fill={fills[i]} style={{ opacity: still ? 1 : paint }} />
              </motion.g>
            ))}
            <path d="M58 105h170M58 130h130" stroke="#fff" strokeWidth="11" strokeLinecap="round" />
            <rect x="58" y="158" width="90" height="24" rx="12" fill="#4fc3dc" />
            <path d="M40 388H520" stroke="#d6deed" />
            <motion.path d="M40 385C110 380 140 355 200 362S300 330 350 340 450 295 520 270" fill="none" stroke="#0b6b85" strokeWidth="6" strokeLinecap="round" style={{ pathLength: still ? 1 : line }} />
            {["New call", "New booking", "New message"].map((t, i) => (
              <motion.g key={t} initial={false} animate={{ opacity: s === 3 ? 1 : 0, x: s === 3 ? 0 : 60 }} transition={{ delay: i * .18, type: "spring" }}>
                <rect x="370" y={92 + i * 58} width="166" height="44" rx="22" fill="#0e1f2c" />
                <circle cx="393" cy={114 + i * 58} r="8" fill="#35b37e" />
                <text x="410" y={119 + i * 58} fill="#fff" fontSize="15" fontWeight="600">{t}</text>
              </motion.g>
            ))}
          </svg>
        </div>
      </div>
    </section>
  );
}
