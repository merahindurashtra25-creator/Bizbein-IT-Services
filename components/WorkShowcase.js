"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { galleryProjects } from "./workItems";

const PROJECTS = [
  ...galleryProjects.filter((g) => g.caption !== "Robotics showcase").slice(0, 5),
  { src: "/images/services/school-university-websites.jpg", alt: "School and university website", caption: "School website" },
];

const CATS = ["All", "Web", "Apps", "Data & Security"];
// caption: [category, one line]
const INFO = {
  "E-commerce build": ["Web", "Product listings, cart and a layout that works on phones."],
  "Booking platform": ["Web", "Bookings, customers and reports in one dashboard."],
  "On-demand services app": ["Apps", "Request a service and follow it on a live map."],
  "Analytics dashboard": ["Data & Security", "Live numbers and video insights at a glance."],
  "Security solution": ["Data & Security", "Threat activity tracked on a single screen."],
  "School website": ["Web", "Admissions, notices and events in one place."],
};

export default function WorkShowcase() {
  const [cat, setCat] = useState("All");
  const list = PROJECTS.filter((g) => cat === "All" || INFO[g.caption]?.[0] === cat);
  return (
    <section className="wrap sec home-work-sec">
      <h2>Explore our work</h2>
      <p>Websites, apps and tech projects. Pick a category to filter the list.</p>
      <div className="work-cats" role="group" aria-label="Filter projects">
        {CATS.map((c) => (
          <button type="button" key={c} aria-pressed={cat === c} onClick={() => setCat(c)}>{c}</button>
        ))}
      </div>
      <div className="home-work">
        {list.map((g, i) => (
          <Link key={`${cat}-${g.src}`} href="/gallery" style={{ "--i": i }}>
            <figure><img src={g.src} alt={g.alt} loading="lazy" /></figure>
            <div>
              {INFO[g.caption] && <small>{INFO[g.caption][0]}</small>}
              <b>{g.caption}</b>
              {INFO[g.caption] && <p>{INFO[g.caption][1]}</p>}
              <ArrowUpRight size={20} aria-hidden="true" />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
