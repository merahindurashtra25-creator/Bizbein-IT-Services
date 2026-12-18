import { ArrowRight, Building2, Code2, Globe, Layers } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { TextReveal } from "../components/MotionPrimitives";
import Reveal from "../components/Reveal";
import { processSteps, services, stats } from "../lib/data";
import { serviceIcons } from "../lib/icons";

const heroStatIcons = [Code2, Building2, Layers, Globe];

const categoryLabel = {
  websites: "Website Development",
  industry: "Industry Website",
  marketing: "Marketing",
};

function ServiceCard({ s, i }) {
  const Icon = serviceIcons[s.slug] || Globe;
  return (
    <Reveal delay={i * 0.05}>
      <Link href={`/services/${s.slug}`} className="card">
        <Icon size={24} color="var(--r)" style={{ marginBottom: 10 }} />
        <small>{categoryLabel[s.category]}</small>
        <h3>{s.title}</h3>
        <p>{s.summary}</p>
      </Link>
    </Reveal>
  );
}

export default function Home() {
  return (
    <main>
      <section className="hero-dark">
        <Image
          src="/images/hero-dev.jpg"
          alt="BizBein web design and development team workspace"
          fill
          priority
          className="hero-bg-img"
        />
        <div className="hero-scrim" />
        <div className="wrap">
          <div className="hero-inner">
            <TextReveal
              text="Websites & Digital Marketing That Grow Your Business."
              highlight="Grow Your Business."
              as="h1"
            />
            <Reveal delay={0.18}>
              <p className="lead">
                Single-page and multi-page websites for restaurants, hotels, real
                estate, e-commerce and schools, plus Instagram handling, SEO and
                digital marketing. Based in Zirakpur, serving clients across India.
              </p>
              <div className="cta">
                <Link className="btn" href="/services">
                  Explore Our Services <ArrowRight size={17} />
                </Link>
                <Link className="btn ghost-dark" href="/contact">
                  Get a Free Quote
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.25}>
            <div className="hero-stats" aria-label="Company statistics">
              {stats.map(([num, label], i) => {
                const Icon = heroStatIcons[i] || Code2;
                return (
                  <div className="hero-stat" key={label}>
                    <Icon size={24} color="#ffa94d" />
                    <div>
                      <b>{num}</b>
                      <span>{label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="wrap sec" id="services">
        <small className="eyebrow">OUR SERVICES</small>
        <TextReveal text="Everything Your Business Needs Online" as="h2" />
        <p className="lead" style={{ marginBottom: 24 }}>
          Websites for every industry, plus Instagram, SEO and digital marketing
          to bring in customers.
        </p>
        <div className="grid3">
          {services.map((s, i) => (
            <ServiceCard key={s.slug} s={s} i={i} />
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 28 }}>
          <Link className="btn" href="/services">
            View all service details <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      <section className="dark-band">
        <div className="wrap">
          <TextReveal text="How We Work" as="h2" />
          <div className="grid4">
            {processSteps.map(([num, title, desc], i) => (
              <Reveal key={num} delay={i * 0.06}>
                <div className="glass-card">
                  <b>{num}</b>
                  <h3 style={{ margin: "6px 0 0", color: "#fff" }}>{title}</h3>
                  <p>{desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap" style={{ marginTop: 40 }}>
        <Reveal>
          <div className="band">
            <div>
              <h2>Ready to get your business online?</h2>
              <p style={{ margin: "6px 0 0", opacity: 0.9 }}>
                Tell us what you need and we will send a clear plan and quote.
              </p>
            </div>
            <Link className="btn white" href="/contact">
              Get a Free Consultation <ArrowRight size={17} />
            </Link>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
