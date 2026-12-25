"use client";
import { useState } from "react";
import s from "./genz.module.css";

const hooks = [
  "POV: you finally found the place everyone’s been gatekeeping",
  "Nobody’s talking about this, so we will",
  "Tell us you’re a regular without telling us",
  "We tried it so you don’t have to",
];

export default function Hooks() {
  const [done, setDone] = useState("");
  const copy = async (h) => {
    try {
      await navigator.clipboard.writeText(h);
      setDone(h);
    } catch {
      setDone("");
    }
  };
  return (
    <ul className={s.hooks}>
      {hooks.map((h) => (
        <li key={h}>
          <span>{h}</span>
          <button type="button" data-copy={h} onClick={() => copy(h)} aria-live="polite">
            {done === h ? "Copied" : "Copy"}
          </button>
        </li>
      ))}
    </ul>
  );
}
