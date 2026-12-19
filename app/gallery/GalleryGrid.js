"use client";
import Image from "next/image";
import { useEffect, useState } from "react";

export default function GalleryGrid({ items }) {
  const cats = ["All", ...Array.from(new Set(items.map((i) => i.category)))];
  const [cat, setCat] = useState("All");
  const [open, setOpen] = useState(null);
  const shown = items.filter((i) => cat === "All" || i.category === cat);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e) => e.key === "Escape" && setOpen(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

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
          <button key={it.src} className="gal-item" onClick={() => setOpen(idx)} aria-label={`Open photo: ${it.caption}`}>
            <Image src={it.src} alt={it.alt} width={600} height={450} />
            <span>{it.caption}</span>
          </button>
        ))}
      </div>
      {open !== null && shown[open] && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={shown[open].caption} onClick={() => setOpen(null)}>
          <button className="lb-close" aria-label="Close photo" onClick={() => setOpen(null)}>×</button>
          <figure onClick={(e) => e.stopPropagation()}>
            <Image src={shown[open].src} alt={shown[open].alt} width={1200} height={900} />
            <figcaption>{shown[open].caption}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
