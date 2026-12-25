"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Building2, Car, Dumbbell, Factory, GraduationCap, Handshake, HeartPulse, Landmark, Plane, Scale, Search, ShoppingCart, UtensilsCrossed } from "lucide-react";
import { InView } from "./Anim";

const CATS = ["All", "Retail & Hospitality", "Health & Education", "Business & Finance", "Property & Industry"];
const s = "/services/";
// [name, icon, colour, tagline, category, link]
const ITEMS = [
  ["E-commerce", ShoppingCart, "#4da3ff", "High-converting stores that sell more.", 1, s + "ecommerce-websites"],
  ["Restaurants & Hotels", UtensilsCrossed, "#c27cff", "Delight guests. Drive more bookings.", 1, s + "restaurant-hotel-websites"],
  ["Real Estate", Building2, "#86e04b", "Showcase properties. Close deals faster.", 4, s + "real-estate-websites"],
  ["Schools & Universities", GraduationCap, "#f5b32a", "Empower education. Inspire the future.", 2, s + "school-university-websites"],
  ["Healthcare", HeartPulse, "#ff5470", "Better care starts with a better digital experience.", 2],
  ["Travel & Tourism", Plane, "#38b6ff", "Inspire journeys. Grow your business.", 1],
  ["Finance", Landmark, "#1fd8d0", "Clear, secure and customer-focused.", 3],
  ["Automotive", Car, "#ff8a3d", "Accelerate growth with digital.", 4],
  ["B2B", Handshake, "#4da3ff", "Strong brands. Stronger connections.", 3],
  ["Law Firms", Scale, "#b98cff", "Build trust. Win more enquiries.", 3],
  ["Fitness", Dumbbell, "#86e04b", "Stronger engagement. Healthier business.", 2],
  ["Manufacturing", Factory, "#ff6b4a", "Streamline operations. Boost productivity.", 4],
];

export default function IndustryGrid() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState(0);
  const text = q.trim().toLowerCase();
  const list = ITEMS.filter(([name, , , line, c]) => (!cat || c === cat) && `${name} ${line} ${CATS[c]}`.toLowerCase().includes(text));

  return (
    <section className="sec home-ind">
      <div className="wrap">
        <p className="ind-badge">Industries we serve</p>
        <h2>Whatever your industry,<br />we build for <em>how it works</em></h2>
        <p className="ind-sub">Websites and digital marketing solutions tailored to your business. Choose your industry to explore how we can help you grow.</p>

        <label className="ind-search">
          <Search size={20} aria-hidden="true" />
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search your industry" aria-label="Search industries" />
        </label>
        <div className="ind-cats" role="group" aria-label="Filter by category">
          {CATS.map((c, i) => (
            <button type="button" key={c} aria-pressed={cat === i} onClick={() => setCat(i)}>{c}</button>
          ))}
        </div>

        <InView as="ul" className="ind-anim" threshold={0.05}>
          {list.map(([name, Icon, colour, line, , href], i) => (
            <li key={name} style={{ "--i": i, "--c": colour }}>
              <Link href={href || "/contact"}>
                <i><Icon size={30} aria-hidden="true" /></i>
                <b>{name}</b>
                <span>{line}</span>
                <ArrowRight className="ind-go" size={22} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </InView>
        {!list.length && (
          <p className="ind-none" role="status">No match. <Link href="/contact">Tell us about your business</Link>.</p>
        )}
      </div>
    </section>
  );
}
