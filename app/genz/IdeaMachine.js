"use client";
import { useState } from "react";
import s from "./genz.module.css";

const ideas = {
  "Food & cafe": [
    ["Rate my order", "Staff rate customers’ weirdest combos. Zero filter, all love."],
    ["Sound on", "10 seconds of pure sizzle, pour and crunch. No talking. ASMR supremacy."],
    ["Secret menu drop", "Invent an off-menu item only your followers know about."],
  ],
  "Shop & e-com": [
    ["Pack an order with me", "Real order, real packing, one tiny freebie at the end."],
    ["This or that", "Two products, followers vote, the loser gets a sympathy discount."],
    ["Honest review", "Owner roasts and hypes their own bestseller. Self-aware is elite."],
  ],
  "School & coaching": [
    ["Teacher tries slang", "Let a teacher use “rizz” in a sentence. Chaos guaranteed."],
    ["Day in the life", "Follow one student from bell to bell (with parent consent ofc)."],
    ["60-sec cheat code", "One exam tip, one minute, zero yapping."],
  ],
  "Real estate": [
    ["Guess the price", "Walk through a flat, reveal the price at the very end."],
    ["Green flag, red flag", "Teach buyers what to check before they sign anything."],
    ["Empty to aesthetic", "Before and after glow up with one beat drop."],
  ],
};

export default function IdeaMachine() {
  const [niche, setNiche] = useState("Food & cafe");
  const [i, setI] = useState(0);
  const [title, text] = ideas[niche][i];

  return (
    <div className={s.machine}>
      <p className={s.ask}>What do you sell, bestie?</p>
      <div className={s.chips}>
        {Object.keys(ideas).map((n) => (
          <button key={n} type="button" aria-pressed={n === niche} onClick={() => { setNiche(n); setI(0); }}>
            {n}
          </button>
        ))}
      </div>
      <div className={s.card} aria-live="polite">
        <div key={title} className={s.pop}>
        <h2>{title}</h2>
        <p>{text}</p>
        </div>
      </div>
      <button type="button" className={s.spin} onClick={() => setI((i + 1) % ideas[niche].length)}>
        Nah, gimme another
      </button>
    </div>
  );
}
