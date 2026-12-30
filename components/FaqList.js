"use client";
import { useEffect, useRef, useState } from "react";

// Shows only the questions that fit beside the FAQ artwork; the rest sit behind "More questions".
export default function FaqList({ items }) {
  const ref = useRef(null);
  const [showAll, setShowAll] = useState(false);
  const [fit, setFit] = useState(null); // null until measured
  const count = fit ?? 4;

  useEffect(() => {
    const list = ref.current;
    const box = list.closest(".faq-center");
    const art = box.querySelector(".faq-art");

    const measure = () => {
      const rows = [...list.children];
      const was = rows.map((row) => row.hidden);
      rows.forEach((row) => (row.hidden = false));

      const artStyle = getComputedStyle(art);
      const artHeight = art.offsetHeight;
      const sideBySide = getComputedStyle(box).display === "grid";
      // Desktop: stop at the artwork's bottom edge. Mobile (stacked): use the artwork's height.
      let room = sideBySide
        ? parseFloat(artStyle.marginTop) + artHeight - (list.getBoundingClientRect().top - box.getBoundingClientRect().top)
        : artHeight;
      room -= 64; // space for the button

      let n = 0;
      for (const row of rows) {
        room -= row.querySelector("summary").offsetHeight + 1; // closed height + divider
        if (room < 0) break;
        n++;
      }
      rows.forEach((row, i) => (row.hidden = was[i]));
      setFit(Math.max(n, 3));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(art);
    observer.observe(box.querySelector(".faq-head"));
    return () => observer.disconnect();
  }, [items]);

  return (
    <div>
      <div ref={ref} className="faq-list">
        {items.map(([q, a], i) => (
          <details key={q} hidden={!showAll && i >= count}>
            <summary>{q}</summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
      {items.length > count && (
        <button type="button" className="faq-more" aria-expanded={showAll} onClick={() => setShowAll(!showAll)}>
          {showAll ? "Show fewer" : `More questions (${items.length - count})`}
        </button>
      )}
    </div>
  );
}
