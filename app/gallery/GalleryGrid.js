"use client";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export default function GalleryGrid({ items }) {
  const [open, setOpen] = useState(null);
  const shown = items;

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
      {/* One large photo with four around it; every tile is 16:9, the same shape as the originals. */}
      <ul className="m-0 grid list-none gap-4 p-0 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((it, idx) => (
          <li key={it.src} className={idx === 0 ? "sm:col-span-2 lg:row-span-2" : ""}>
            <button
              type="button"
              className="group relative block aspect-video h-full w-full cursor-zoom-in overflow-hidden rounded-2xl border-2 border-[#f8b50e] bg-[#1e263d] p-0"
              onClick={() => setOpen(idx)}
              aria-label={`Open photo: ${it.caption}`}
            >
              <Image
                src={it.src}
                alt={it.alt}
                fill
                sizes={idx === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 640px) 50vw, 100vw"}
                className="object-cover transition duration-300 group-hover:scale-105"
              />
              <span className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1e263d] to-transparent px-4 pb-3 pt-10 text-left font-bold text-white ${idx === 0 ? "text-xl" : "text-sm"}`}>
                {it.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>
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
