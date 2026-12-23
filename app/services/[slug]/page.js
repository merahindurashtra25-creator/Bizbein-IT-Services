import { Network } from "../../../components/Fx";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gif from "../../../components/Gif";
import { serviceCategories, services } from "../../../lib/data";

const serviceGifs = {
  "single-page-websites": "desktop",
  "multi-page-websites": "wordpress",
  "ecommerce-websites": "api",
  "instagram-handling": "heart",
  "seo": "spider",
  "digital-marketing": "globe",
};

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return { title: "Service Not Found" };
  return { title: service.title, description: service.summary };
}

export default function ServiceDetailPage({ params }) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) notFound();
  const category = serviceCategories.find((c) => c.id === service.category);
  const related = services.filter((s) => s.category === service.category && s.slug !== service.slug);

  return (
    <main>
      <section className="phero">
        <Network />
        <div className="wrap">
          <p className="crumb">
            <Link href="/services">Services</Link> / {category?.title}
          </p>
          {serviceGifs[service.slug] && <Gif name={serviceGifs[service.slug]} size={72} />}
          <h1 className="h1">{service.title}</h1>
          <p className="lead">{service.summary}</p>
        </div>
      </section>

      <section className="wrap sec">
        <div className="detail">
          <div>
            <h2>What you get</h2>
            <ul className="facts" style={{ marginBottom: 40 }}>
              {service.deliverables.map((item) => (
                <li key={item} style={{ gridTemplateColumns: "1fr" }}>
                  <span style={{ color: "var(--ink)" }}>{item}</span>
                </li>
              ))}
            </ul>
            <h2>Ideal for</h2>
            <p className="lead">{service.idealFor}</p>

            {related.length > 0 && (
              <>
                <h2 style={{ marginTop: 48 }}>Related services</h2>
                {related.map((s) => (
                  <Link key={s.slug} href={`/services/${s.slug}`} className="index-row" style={{ paddingTop: 20 }}>
                    <div>
                      <h3 style={{ margin: "0 0 4px" }}>{s.title}</h3>
                      <p>{s.summary}</p>
                    </div>
                    <span className="time">{s.timeline}</span>
                  </Link>
                ))}
              </>
            )}
          </div>

          <aside className="sidebox" aria-label="Service summary">
            <h3 style={{ marginBottom: 0 }}>At a glance</h3>
            <dl style={{ margin: 0 }}>
              <dt>Typical timeline</dt>
              <dd>{service.timeline}</dd>
              <dt>Features and tools</dt>
              <dd>
                <ul className="tags" style={{ marginTop: 8 }}>
                  {service.stack.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </dd>
            </dl>
            <Link
              href={`/contact?service=${service.slug}`}
              className="btn"
              style={{ marginTop: 24, width: "100%", justifyContent: "center" }}
            >
              Get a quote
            </Link>
            {service.demoUrl && (
              <a
                href={service.demoUrl}
                target="_blank"
                rel="noopener"
                className="btn"
                style={{ marginTop: 12, width: "100%", justifyContent: "center" }}
              >
                View live demo
              </a>
            )}
          </aside>
        </div>
      </section>
    </main>
  );
}
