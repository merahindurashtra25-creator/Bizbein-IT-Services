"use client";
import { useState } from "react";
import s from "./genz.module.css";

const niches = { "Food & cafe": "our food", "Shop & e-com": "our new drop", "School & coaching": "our classes", "Real estate": "this home" };
const moods = {
  Hype: (x) => `Not to be dramatic, but ${x} just ate. Come see for yourself 🔥`,
  Chill: (x) => `Lowkey obsessed with ${x}. No notes ✨`,
  Funny: (x) => `Me pretending I’m not about to post ${x} for the 5th time 😭`,
};

export default function Captions() {
  const [niche, setNiche] = useState("Food & cafe");
  const [mood, setMood] = useState("Hype");
  const [copied, setCopied] = useState("");
  const text = moods[mood](niches[niche]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
    } catch {
      setCopied("");
    }
  };

  return (
    <div className={s.tool}>
      <label>
        Your business
        <select value={niche} onChange={(e) => setNiche(e.target.value)}>
          {Object.keys(niches).map((n) => <option key={n}>{n}</option>)}
        </select>
      </label>
      <label>
        Mood
        <select value={mood} onChange={(e) => setMood(e.target.value)}>
          {Object.keys(moods).map((m) => <option key={m}>{m}</option>)}
        </select>
      </label>
      <p className={s.caption} aria-live="polite">{text}</p>
      <button type="button" className={s.pill} onClick={copy}>{copied === text ? "Copied" : "Copy caption"}</button>
    </div>
  );
}
