"use client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export default function GalleryGrid({ items }) {
  const cats = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState(null);
  const shown = items.filter((i) => cat === "All" || i.category === cat);

  const step = useCallback(
    (d) => setOpen((o) => (o === null ? o : (o + d + shown.length) % shown.length)),
    [shown.length]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, step]);

  return (
    <>
      <div className="tags" role="group" aria-label="Filter gallery" style={{ marginBottom: 28 }}>
        {cats.map((c) => (
          <button
            key={c}
            className={`chip${cat === c ? " on" : ""}`}
            aria-pressed={cat === c}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="gal">
        {shown.map((it, idx) => (
          <button
            key={`${cat}-${it.src}`}
            className="gal-item"
            style={{ "--i": idx }}
            onClick={() => setOpen(idx)}
            aria-label={`Open photo: ${it.caption}`}
          >
            <Image src={it.src} alt={it.alt} width={600} height={450} />
            <span>{it.caption}</span>
          </button>
        ))}
      </div>
      {open !== null && shown[open] && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={shown[open].caption} onClick={() => setOpen(null)}>
          <button className="lb-close" aria-label="Close photo" onClick={() => setOpen(null)}>×</button>
          <button className="lb-nav prev" aria-label="Previous photo" onClick={(e) => { e.stopPropagation(); step(-1); }}>‹</button>
          <button className="lb-nav next" aria-label="Next photo" onClick={(e) => { e.stopPropagation(); step(1); }}>›</button>
          <figure key={shown[open].src} onClick={(e) => e.stopPropagation()}>
            <Image src={shown[open].src} alt={shown[open].alt} width={1200} height={900} />
            <figcaption>
              {shown[open].caption} <span style={{ opacity: 0.6 }}>({open + 1}/{shown.length})</span>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
