import TechBackdrop from "./TechBackdrop";
import ServiceCard from "./ServiceCard";
import { services } from "../lib/data";

export default function ServiceCards({ title = "Our services" }) {
  return (
    <section className="svc-section" id="services">
      <TechBackdrop variant="light" />
      <div className="wrap sec" style={{ position: "relative", zIndex: 1 }}>
        <h2 className="dh"><span>{title}</span></h2>
        <ul className="sc-grid">
          {services.map((s) => <ServiceCard key={s.slug} service={s} />)}
        </ul>
      </div>
    </section>
  );
}
