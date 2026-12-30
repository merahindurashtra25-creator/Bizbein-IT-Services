import Link from "next/link";
import { ArrowRight, Code2 } from "lucide-react";
import TechBackdrop from "./TechBackdrop";
import { services } from "../lib/data";
import { serviceIcons } from "../lib/icons";

// Same service cards as the home page
export default function ServiceCards({ title = "Our services" }) {
  return (
    <section className="svc-section" id="services">
      <TechBackdrop variant="light" />
      <div className="wrap sec" style={{ position: "relative", zIndex: 1, paddingBottom: 24 }}>
        <h2 className="dh"><span>{title}</span></h2>
      </div>
      <div className="wrap svc-rows">
        {services.map((s) => {
          const SvcIcon = serviceIcons[s.slug] || Code2;
          const demo = s.demoUrl === "/demo/fitness" ? null : s.demoUrl;
          return (
            <div key={s.slug} className="svc-card">
              <div className="svc-thumb">
                <img src={`/images/services/${s.slug}.jpg`} alt={s.title} loading="lazy" />
                <span className="svc-thumb-badge"><SvcIcon size={18} aria-hidden="true" /></span>
              </div>
              <div className="svc-card-body">
                <h4>{s.title}</h4>
                <p>{s.summary}</p>
                <div className="svc-card-foot">
                  {demo && <a className="svc-demo" href={demo} target="_blank" rel="noopener noreferrer">Demo</a>}
                  <Link className="svc-more" href={`/services/${s.slug}`} aria-label={`View ${s.title}`}>
                    <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
