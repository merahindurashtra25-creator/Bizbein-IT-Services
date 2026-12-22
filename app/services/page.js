import { ArrowRight } from "lucide-react";
import Link from "next/link";
import LottieArt from "../../components/LottieArt";
import { InView } from "../../components/Anim";
import { serviceCategories, services } from "../../lib/data";

export const metadata = {
  title: "Our Services",
  description:
    "Single-page and multi-page websites, restaurant & hotel, real estate, e-commerce and school/university websites, Instagram handling, SEO and digital marketing.",
};

export default function ServicesPage() {
  return (
    <main>
      <section className="phero">
        <div className="wrap with-art">
          <div>
          <h1 className="h1">Our services</h1>
          <p className="lead">
            Websites built for your industry, plus the marketing to bring in customers. Every
            project starts with a free call and a written plan with timeline and pricing.
          </p>
          </div>
          <LottieArt name="web-development" />
        </div>
      </section>

      <section className="wrap sec">
        {serviceCategories.map((cat, i) => (
          <div className="index-group" key={cat.id} style={i === 0 ? { paddingTop: 0, borderTop: 0 } : undefined}>
            <div>
              <h2 style={{ fontSize: 28 }}>{cat.title}</h2>
              <p>{cat.blurb}</p>
            </div>
            <InView>
              {services
                .filter((s) => s.category === cat.id)
                .map((s) => (
                  <Link key={s.slug} href={`/services/${s.slug}`} className="index-row">
                    <div>
                      <h3 style={{ margin: "0 0 4px" }}>{s.title}</h3>
                      <p>{s.summary}</p>
                    </div>
                    <span className="time">{s.timeline}</span>
                  </Link>
                ))}
            </InView>
          </div>
        ))}
      </section>

      <section className="band">
        <div className="wrap">
          <div>
            <h2>Not sure which service you need?</h2>
            <p>Describe your business and we will suggest where to start.</p>
          </div>
          <Link className="btn white" href="/contact">
            Talk to our team <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
