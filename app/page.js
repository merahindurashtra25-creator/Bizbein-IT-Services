import Faq from "../../../components/Faq";
import Link from "next/link";
import { notFound } from "next/navigation";
import QuickQuote from "../../../components/QuickQuote";
import { serviceExtras, serviceHighlights } from "../../../lib/serviceExtras";
import { serviceCategories, services } from "../../../lib/data";

const banners = {
  "restaurant-hotel-websites": {
    src: "/images/restaurant-banner.jpg",
    alt: "Sample restaurant homepage banner for The Saffron Terrace, with a plated dish and table booking buttons",
    width: 2172,
    height: 724,
  },
  "multi-page-websites": {
    src: "/images/multi-page-banner.jpg",
    alt: "Sample photography studio homepage banner for StudioFrame, with a camera on a wooden table",
    width: 2172,
    height: 724,
  },
  "real-estate-websites": {
    src: "/images/real-estate-banner.jpg",
    alt: "Sample real estate homepage banner for UrbanNest, with a modern villa and a property search bar",
    width: 2172,
    height: 724,
  },
  "ecommerce-websites": {
    src: "/images/ecommerce-banner.jpg",
    alt: "Sample online store banner for Shopverse, with shoes, a bag, a watch and headphones",
    width: 2172,
    height: 724,
  },
  "school-university-websites": {
    src: "/images/school-banner.jpg",
    alt: "Sample school homepage banner for Greenfield International School, with two students outside the campus",
    width: 2172,
    height: 724,
  },
  "single-page-websites": {
    src: "/images/single-page-banner.jpg",
    alt: "Sample portfolio homepage banner for Ava Haust, a web designer and developer",
    width: 2170,
    height: 725,
  },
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
      {banners[service.slug] && <img {...banners[service.slug]} className="block h-auto w-full" />}

      <section className="phero svc">
        <div className="wrap grid items-start gap-x-10 gap-y-6 lg:grid-cols-[1fr_380px]">
          <div className="text-center lg:col-span-2">
            <h1 className="h1 dh !m-0 !mb-3 !text-3xl !tracking-[-0.01em] sm:!text-4xl xl:!text-[44px]"><span>{service.title}</span></h1>
            {extra && <p className="m-0 text-lg font-medium text-[#1e263d]">{extra.tagline}</p>}
            <p className="lead mx-auto">{service.summary}</p>
          </div>
          <div>
            <img
              src={banners[service.slug] ? `/images/screens/${service.slug}.jpg` : `/images/services/${service.slug}.jpg`}
              alt={banners[service.slug] ? `${service.title} demo screenshot` : ""}
              className={`w-full rounded-2xl border-2 border-[#1e263d] shadow-[8px_8px_0_#f8b50e] ${banners[service.slug] ? "h-auto" : "aspect-[16/9] object-cover"}`}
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
              <li key={title} className="rounded-2xl border-2 border-[#1e263d] border-b-[6px] border-b-[#f8b50e] overflow-hidden">
                <h3 className="!m-0 bg-[#1e263d] px-5 py-4 !text-xl !text-white">{title}</h3>
                <p className="m-0 p-5">{text}</p>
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
                    <li key={step} className="rounded-xl border-2 border-[#1e263d] border-b-[6px] border-b-[#f8b50e] p-4">
                      <span className="mb-2 grid h-9 w-9 place-items-center rounded-lg bg-[#1e263d] font-bold text-[#f8b50e]">{i + 1}</span>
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
            <h3 className="!-mx-[26px] !-mt-[26px] !mb-0 rounded-t-md bg-[#1e263d] px-[26px] py-4 !text-white">At a glance</h3>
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
