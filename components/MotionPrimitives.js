"use client";
import { motion, useReducedMotion, useScroll, useSpring } from "framer-motion";

const EASE = [0.22, 1, 0.36, 1];

export function ScrollProgressBar() {
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  if (reduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        background: "linear-gradient(90deg, #12307a, #ff9933, #ffa94d)",
        transformOrigin: "0%",
        scaleX,
        zIndex: 60,
      }}
    />
  );
}

export function TextReveal({
  text,
  highlight = "",
  as: Tag = "h2",
  className = "",
  delay = 0,
}) {
  const reduced = useReducedMotion();
  const words = text.split(" ");
  const highlightWords = new Set(
    highlight
      .split(" ")
      .map((w) => w.trim().toLowerCase())
      .filter(Boolean)
  );

  if (reduced) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <Tag className={className}>
      {words.map((word, idx) => {
        const clean = word.replace(/[.,!?]/g, "").toLowerCase();
        const isRed = highlightWords.has(clean);
        return (
          <span
            key={`${word}-${idx}`}
            style={{
              display: "inline-block",
              overflow: "hidden",
              verticalAlign: "top",
              marginRight: "0.26em",
            }}
          >
            <motion.span
              style={{
                display: "inline-block",
                color: isRed ? "var(--r)" : undefined,
              }}
              initial={{ y: "105%", opacity: 0 }}
              whileInView={{ y: "0%", opacity: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: delay + idx * 0.045,
                ease: EASE,
              }}
            >
              {word}
            </motion.span>
          </span>
        );
      })}
    </Tag>
  );
}
