"use client";
import { useState } from "react";
import { InView } from "../../components/Anim";

function fmt(d) {
  return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

export default function NewsGrid({ items }) {
  const [tag, setTag] = useState("All");
  const tags = ["All", ...new Set(items.map((n) => n.tag))];
  const shown = tag === "All" ? items : items.filter((n) => n.tag === tag);

  return (
    <>
      <div className="mb-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter news by category">
        {tags.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={t === tag}
            onClick={() => setTag(t)}
            className={`cursor-pointer rounded-full border-2 border-[#1e263d] px-5 py-2 text-sm font-bold ${t === tag ? "bg-[#1e263d] text-white" : "bg-transparent text-[#1e263d]"}`}
          >
            {t}
          </button>
        ))}
      </div>
        <InView className="posts !grid-cols-1 sm:!grid-cols-2 xl:!grid-cols-4 !gap-6">
          {shown.map((n) => (
            <article key={n.title} className="post group flex flex-col !p-0">
              <div className="aspect-[3/2] overflow-hidden">
                <img
                  src={n.image}
                  alt={n.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
                />
              </div>
              <div className="flex flex-1 flex-col border-t-4 border-[#f8b50e] p-5">
                <small>
                  {n.tag}, <time dateTime={n.date}>{fmt(n.date)}</time>
                </small>
                <h3 className="!text-xl">{n.title}</h3>
                <p className="m-0">{n.summary}</p>
              </div>
            </article>
          ))}
        </InView>
    </>
  );
}
