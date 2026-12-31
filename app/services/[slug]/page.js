import WorkShowcase from "../../../components/WorkShowcase";
import CtaStrip from "../../../components/CtaStrip";
import Faq from "../../../components/Faq";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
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
  // Same category first, then other services, so every page shows three
  const others = services.filter((s) => s.slug !== service.slug);
  const related = [
    ...others.filter((s) => s.category === service.category),
    ...others.filter((s) => s.category !== service.category),
  ].slice(0, 3);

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
          <div className="lg:self-center">
            <img
              src={`/images/screens/${service.slug}.jpg`}
              alt={banners[service.slug] ? `${service.title} demo screenshot` : ""}
              className="h-auto w-full rounded-2xl border border-[#f8b50e] shadow-[0_18px_36px_-22px_rgba(21,26,42,.45)]"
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
              <li key={title} className="rounded-2xl border-2 border-[#f8b50e] shadow-[0_14px_30px_-20px_rgba(21,26,42,.35)] overflow-hidden">
                <h3 className="!m-0 border-b-[3px] border-[#f8b50e] bg-[#1e263d] px-5 py-4 !text-xl !text-white">{title}</h3>
                <p className="m-0 p-5">{text}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {service.slug === "single-page-websites" && <WorkShowcase portfoliosOnly />}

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
                    <li key={step} className="rounded-xl border-2 border-[#f8b50e] shadow-[0_14px_30px_-20px_rgba(21,26,42,.35)] p-4">
                      <span className="mb-2 grid h-9 w-9 place-items-center rounded-lg bg-[#1e263d] font-bold text-[#f8b50e]">{i + 1}</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </>
            )}

            <h2>Ideal for</h2>
            <p className="lead">{service.idealFor}</p>
          </div>

          <aside className="sidebox !border-2 !border-t-4 !border-[#f8b50e]" aria-label="Service summary">
            <h3 className="!-mx-[26px] !-mt-[26px] !mb-0 rounded-t-md border-b-[3px] border-[#f8b50e] bg-[#1e263d] px-[26px] py-4 !text-white">At a glance</h3>
            <dl style={{ margin: 0 }}>
              <dt>Typical timeline</dt>
              <dd>{service.timeline}</dd>
              <dt>Features and tools</dt>
              <dd>
                <ul className="tags [&_li]:!border-2 [&_li]:!border-[#f8b50e]" style={{ marginTop: 8 }}>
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
      <section className="wrap sec" style={{ paddingTop: 0 }}>
        <h2 className="dh"><span>Related services</span></h2>
        <ul className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((s) => (
            <li key={s.slug}>
              <Link
                href={`/services/${s.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#d9ddea] bg-white text-[#1e263d] transition hover:-translate-y-1 hover:border-[#1e263d] hover:shadow-lg motion-reduce:transform-none"
              >
                <img src={`/images/services/${s.slug}.jpg`} alt="" loading="lazy" className="aspect-[13/7] w-full object-cover" />
                <div className="flex flex-1 flex-col gap-2 p-5">
                  <h3 className="!m-0 !text-xl">{s.title}</h3>
                  <p className="m-0 text-[15px]">{s.summary}</p>
                  <span className="mt-auto flex items-center justify-between pt-3 text-sm font-bold">
                    View service
                    <span className="grid h-9 w-9 place-items-center rounded-full bg-[#1e263d] text-white transition-colors group-hover:bg-[#f8b50e] group-hover:text-[#1e263d]">
                      <ArrowRight size={18} aria-hidden="true" />
                    </span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      {extra && <Faq items={extra.faqs} />}
      <CtaStrip
        title={`Need Help With ${service.title.replace(/ \(.*\)/, "")}?`}
        text="Tell us what you need and we will send a clear plan and quote."
      />

    </main>
  );
}
