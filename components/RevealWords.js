"use client";
import { motion, useReducedMotion } from "framer-motion";

export default function RevealWords({ text }) {
  if (useReducedMotion()) return text;
  return (
    <motion.span initial="hide" whileInView="show" viewport={{ once: true, amount: 0.5 }} transition={{ staggerChildren: 0.07 }}>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          <motion.span
            style={{ display: "inline-block" }}
            variants={{ hide: { opacity: 0, y: 24, filter: "blur(6px)" }, show: { opacity: 1, y: 0, filter: "blur(0px)" } }}
            transition={{ duration: 0.5 }}
          >
            {w}
          </motion.span>{" "}
        </span>
      ))}
    </motion.span>
  );
}
