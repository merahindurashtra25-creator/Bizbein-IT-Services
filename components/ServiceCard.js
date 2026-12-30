import Link from "next/link";
import { ArrowRight, Code2, House, Layers } from "lucide-react";
import { serviceIcons } from "../lib/icons";

const icons = { ...serviceIcons, "multi-page-websites": Layers, "real-estate-websites": House };

const lines = {
  "single-page-websites": "A focused online presence.",
  "multi-page-websites": "A complete business website.",
  "restaurant-hotel-websites": "Menus, rooms and reservations.",
  "real-estate-websites": "Property listings and enquiries.",
  "ecommerce-websites": "Product catalogues and checkout.",
  "school-university-websites": "Admissions and campus information.",
  "instagram-handling": "Content and page management.",
  seo: "Better visibility on search.",
  "digital-marketing": "Campaigns that bring enquiries.",
};

export function ServiceCardsHeader() {
  return (
    <div className="sc-head">
      <h2>Website Solutions for Every Business</h2>
      <p>From a focused landing page to a complete online store, we design websites around your business goals.</p>
      <Link href="/services#all-services" className="sc-all">
        View All Services <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </div>
  );
}

export default function ServiceCard({ service: s }) {
  const Icon = icons[s.slug] || Code2;
  return (
    <li className="sc-card">
      <img src={`/images/services/${s.slug}.jpg`} alt="" width={832} height={448} loading="lazy" />
      <div className="sc-body">
        <span className="sc-icon"><Icon size={26} aria-hidden="true" /></span>
        <div>
          <h3>{s.title}</h3>
          <p>{lines[s.slug] || s.summary}</p>
        </div>
      </div>
      <div className="sc-foot">
        <Link href={`/services/${s.slug}`} className="sc-explore" aria-label={`Explore ${s.title}`}>
          Explore Service <ArrowRight size={18} aria-hidden="true" />
        </Link>
        {s.demoUrl && (
          <a href={s.demoUrl} className="sc-demo" target="_blank" rel="noopener noreferrer">View Demo</a>
        )}
      </div>
    </li>
  );
}
