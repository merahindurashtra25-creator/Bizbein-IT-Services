import Link from "next/link";
import { notFound } from "next/navigation";
import { services } from "../../../lib/data";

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

  return (
    <main className="wrap sec">
      <Link href="/services" style={{ color: "var(--r)", fontWeight: 600 }}>
        ← All Services
      </Link>
      <h1 className="h1" style={{ marginTop: 12 }}>
        {service.title}
      </h1>
      <p className="lead">{service.summary}</p>

      <div className="two" style={{ marginTop: 28 }}>
        <div className="card">
          <small>What you get</small>
          <h3>Key deliverables</h3>
          <ul className="list-clean">
            {service.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p style={{ marginTop: 14 }}>
            <strong>Ideal for:</strong> {service.idealFor}
          </p>
        </div>

        <div className="card">
          <small>Typical timeline: {service.timeline}</small>
          <h3>Features &amp; tools</h3>
          <div className="tags" style={{ marginTop: 12 }}>
            {service.stack.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
          <div style={{ marginTop: 24 }}>
            <Link href={`/contact?service=${service.slug}`} className="btn">
              Get a quote for {service.title}
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
