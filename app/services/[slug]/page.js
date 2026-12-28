import Faq from "../../../components/Faq";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gif from "../../../components/Gif";
import QuickQuote from "../../../components/QuickQuote";
import { serviceExtras, serviceHighlights } from "../../../lib/serviceExtras";
import { serviceCategories, services } from "../../../lib/data";

const serviceGifs = {
  "single-page-websites": "desktop",
  "restaurant-hotel-websites": "heart",
  "real-estate-websites": "sketch-browser",
  "school-university-websites": "sketch-to-customer",
  "multi-page-websites": "wordpress",
  "ecommerce-websites": "api",
  "instagram-handling": "wifi",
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
  const extra = serviceExtras[service.slug];
  const related = services.filter((s) => s.category === service.category && s.slug !== service.slug);

  return (
    <main>
      <section className="phero svc">
        <div className="wrap grid items-start gap-x-10 gap-y-6 lg:grid-cols-[1fr_380px]">
          <div>
            {/* top padding and height match the quote box heading, so both titles share a line */}
            <div className="mb-4 flex items-start gap-4 lg:pt-[25px]">
              {serviceGifs[service.slug] && <Gif name={serviceGifs[service.slug]} size={44} />}
              <h1 className="h1 !m-0 !text-3xl sm:!text-4xl xl:!text-5xl !leading-[44px]">{service.title}</h1>
            </div>
            {extra && <p className="text-xl font-bold text-[#1e263d]">{extra.tagline}</p>}
            <p className="lead">{service.summary}</p>
            <img
              src={`/images/services/${service.slug}.jpg`}
              alt=""
              className="mt-6 aspect-[16/9] w-full rounded-2xl border-2 border-[#1e263d] object-cover shadow-[8px_8px_0_#f8b50e]"
            />
          </div>
          <div id="enquiry" className="[&_h2]:!m-0 [&_h2]:!text-3xl [&_h2]:!leading-[44px] [&_.qq-intro]:!mt-2">
            <QuickQuote key={service.slug} source={service.slug} service={service.title} />
          </div>
        </div>
      </section>

      {serviceHighlights[service.slug] && (
        <section className="wrap sec !pb-0">
          <h2>{service.category === "marketing" ? "What we work on" : "What your website can include"}</h2>
          <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
            {serviceHighlights[service.slug].map(([title, text]) => (
              <li key={title} className="rounded-2xl border-2 border-[#1e263d] border-b-[6px] border-b-[#f8b50e] p-5">
                <h3 className="!mb-2 !mt-0 !text-xl">{title}</h3>
                <p className="m-0">{text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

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
            {extra && (
              <>
                <h2>How it works</h2>
                <ol className="m-0 mb-10 grid list-none gap-4 p-0 sm:grid-cols-3">
                  {extra.steps.map((step, i) => (
                    <li key={step} className="rounded-xl border-2 border-[#1e263d] p-4">
                      <span className="mb-2 grid h-9 w-9 place-items-center rounded-lg bg-[#f8b50e] font-bold text-[#1e263d]">{i + 1}</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </>
            )}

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
              href="#enquiry"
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
      {extra && <Faq items={extra.faqs} />}

    </main>
  );
}
