"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// image name, title, category, one line
const PROJECTS = [
  ["website", "Website development", "Web", "Business, online store and portfolio sites that are fast and SEO friendly."],
  ["school", "School website", "Web", "Admissions, notices, events and academics in one place."],
  ["booking", "Travel booking platform", "Web", "Search and book hotels, flights and holiday packages."],
  ["ondemand", "On-demand website services", "Web", "Add maps, new pages and features to your existing website."],
  ["analytics", "Analytics dashboard", "Data & Security", "Visitors, video views and conversions on one screen."],
  ["security", "Security solution", "Data & Security", "Website and data protection with threat monitoring."],
].map(([img, caption, category, text]) => ({ src: `/images/work/${img}.jpg`, caption, category, text }));

const CATS = ["All", "Web", "Data & Security"];

export default function WorkShowcase() {
  const [cat, setCat] = useState("All");
  const list = PROJECTS.filter((g) => cat === "All" || g.category === cat);
  return (
    <section className="wrap sec home-work-sec">
      <h2 className="dh"><span>Enhanced services we offer</span></h2>
      <p>From new websites to added features, analytics and security. Pick a category to see more.</p>
      <div className="work-cats" role="group" aria-label="Filter projects">
        {CATS.map((c) => (
          <button type="button" key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="home-work">
        {list.map((g, i) => (
          <Link key={`${cat}-${g.src}`} href="/contact" style={{ "--i": i }}>
            <figure><img src={g.src} alt={g.caption} loading="lazy" /></figure>
            <div>
              <small>{g.category}</small>
              <b>{g.caption}</b>
              <p>{g.text}</p>
              <ArrowUpRight size={20} aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
