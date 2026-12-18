import { Globe } from "lucide-react";
import Link from "next/link";
import Reveal from "../../components/Reveal";
import { serviceCategories, services } from "../../lib/data";
import { serviceIcons } from "../../lib/icons";

export const metadata = {
  title: "Our Services",
  description:
    "Single-page and multi-page websites, restaurant & hotel, real estate, e-commerce and school/university websites, Instagram handling, SEO and digital marketing.",
};

export default function ServicesPage() {
  return (
    <main className="wrap sec">
      <h1 className="h1">Our services</h1>
      <p className="lead">
        Websites built for your industry, plus the marketing to bring in customers.
        Every project starts with a free call and a written plan with timeline and
        pricing.
      </p>

      {serviceCategories.map((cat) => (
        <section key={cat.id} style={{ marginTop: 40 }}>
          <h2 style={{ marginBottom: 4 }}>{cat.title}</h2>
          <p className="lead" style={{ marginBottom: 18 }}>
            {cat.blurb}
          </p>
          <div className="grid2">
            {services
              .filter((s) => s.category === cat.id)
              .map((s, i) => {
                const Icon = serviceIcons[s.slug] || Globe;
                return (
                  <Reveal key={s.slug} delay={i * 0.04}>
                    <Link href={`/services/${s.slug}`} className="card">
                      <div className="row" style={{ marginBottom: 8 }}>
                        <Icon size={22} color="var(--r)" />
                        <small>Typical timeline: {s.timeline}</small>
                      </div>
                      <h3>{s.title}</h3>
                      <p>{s.summary}</p>
                      <span style={{ color: "var(--r)", fontWeight: 600, fontSize: 14 }}>
                        See what&apos;s included →
                      </span>
                    </Link>
                  </Reveal>
                );
              })}
          </div>
        </section>
      ))}

      <div className="band">
        <h2>Not sure which service you need?</h2>
        <Link className="btn white" href="/contact">
          Talk to our team
        </Link>
      </div>
    </main>
  );
}
