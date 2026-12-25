"use client";
import Link from "next/link";
import { useState } from "react";
import s from "./genz.module.css";

// [question, fix to suggest when the answer isn't "Yes, fr"]
const qs = [
  ["Did you post a Reel or Short this week?", "Post one short video a week, minimum."],
  ["Do real people from your team show up on camera?", "Put a real face in your next video."],
  ["Do you reply to comments and DMs within a day?", "Set a daily 10-minute reply slot."],
  ["Do your captions use words people actually search?", "Add what you sell and your city to captions."],
  ["Is most of your content fun or useful, not just selling?", "Make 4 helpful posts for every sales post."],
];
const answers = [["Yes, fr", 2], ["Sometimes", 1], ["Nah", 0]];

export default function VibeCheck() {
  const [picked, setPicked] = useState([]);
  const i = picked.length;
  const done = i === qs.length;
  const score = picked.reduce((a, b) => a + b, 0) * 10;
  const verdict = score >= 80 ? "You ate. Keep it up." : score >= 50 ? "Lowkey solid, needs a glow up." : "It’s giving 2014. We can fix it.";

  return (
    <div className={s.tool} aria-live="polite">
      {done ? (
        <>
          <p className={s.score}>{score}/100</p>
          <h3>{verdict}</h3>
          <ul>
            {qs.map(([q, fix], n) => (picked[n] < 2 ? <li key={q}>{fix}</li> : null))}
          </ul>
          <div className={s.row}>
            <Link href="/contact" className={s.pill}>Get help from BizBein</Link>
            <button type="button" className={s.ghost} onClick={() => setPicked([])}>Retake</button>
          </div>
        </>
      ) : (
        <>
          <p>Question {i + 1} of {qs.length}</p>
          <h3>{qs[i][0]}</h3>
          <div className={s.row}>
            {answers.map(([label, pts]) => (
              <button type="button" key={label} className={s.ghost} onClick={() => setPicked([...picked, pts])}>
                {label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
