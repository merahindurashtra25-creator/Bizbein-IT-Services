"use client";
import CtaStrip from "../../components/CtaStrip";
import { Compass } from "lucide-react";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Globe } from "lucide-react";
import { company, serviceCategories, services } from "@/lib/data";
import { serviceIcons } from "@/lib/icons";
import { cn } from "@/lib/utils";
import QuickQuote from "@/components/QuickQuote";
import PackagesFaq from "./PackagesFaq";

export default function ServicesShowcase() {
  const [activeCategory, setActiveCategory] = React.useState<string>("all");

  const filteredServices = React.useMemo(() => {
    if (activeCategory === "all") return services;
    return services.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const currentCategory = serviceCategories.find(
    (c) => c.id === activeCategory,
  );

  return (
    <main className="svc w-full bg-background text-foreground">
      <section className="phero has-video" style={{ minHeight: "min(56.25vw, calc(100svh - 150px))" }}>
        <img
          className="bgvid lg:!left-auto lg:!w-[68%] lg:[mask-image:linear-gradient(90deg,transparent,#000_30%)]"
          src="/images/services-banner.jpg"
          alt="Developer desk with a code editor on a monitor, a laptop, headphones and a desk lamp"
          width={1442}
          height={1091}
          fetchPriority="high"
          style={{ objectPosition: "center 60%" }}
        />
        <div className="wrap">
          <h1 className="h1">Our Services</h1>
          <p className="lead" style={{ maxWidth: 460 }}>
            Websites built for your industry, plus the marketing to bring in customers.
            Every project starts with a free call and a written plan with timeline and pricing.
          </p>
          <div className="cta">
            <a className="btn" href="#quote">Get a free quote</a>
            <a className="btn ghost-dark" href="#all-services">See all services</a>
          </div>
        </div>
      </section>

      <section id="all-services" className="mx-auto flex w-full max-w-6xl flex-col items-center px-6 pt-12 pb-10 text-center">
        <div className="mt-8 flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-medium transition-colors",
              activeCategory === "all"
                ? "bg-foreground text-background"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80",
            )}
          >
            All Services ({services.length})
          </button>
          {serviceCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                activeCategory === cat.id
                  ? "bg-foreground text-background"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80",
              )}
            >
              {cat.title}
            </button>
          ))}
        </div>

        {currentCategory && (
          <p className="mt-4 text-sm text-muted-foreground mx-auto">
            {currentCategory.blurb}
          </p>
        )}
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-16">
        <ul className="m-0 grid list-none gap-6 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {filteredServices.map((s) => {
            const Icon = serviceIcons[s.slug] ?? Globe;
            return (
              <li key={s.slug} className="relative hover:z-10 focus-within:z-10">
                <div
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border-2 border-[#f8b50e] bg-white text-[#1e263d] transition-transform duration-300 hover:scale-[1.06] focus-within:scale-[1.06] motion-reduce:transform-none motion-reduce:transition-none"
                >
                  <img src={`/images/services/${s.slug}.jpg`} alt="" loading="lazy" className="aspect-[16/10] w-full object-cover" />
                  <div className="flex flex-1 flex-col gap-3 border-t border-[#d9ddea] p-5">
                    <h2 className="m-0 flex items-start gap-3 text-xl font-bold leading-snug">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#f8b50e] text-[#1e263d]">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="self-center">{s.title}</span>
                    </h2>
                    <p className="m-0 text-sm leading-relaxed text-[#1e263d]/80">{s.summary}</p>
                    <div className="mt-auto flex gap-2 pt-2">
                      {s.demoUrl && s.demoUrl !== "/demo/fitness" && (
                        <a href={s.demoUrl} target="_blank" rel="noopener noreferrer" className="relative z-10 rounded-lg bg-[#f8b50e] px-4 py-3 text-sm font-semibold text-[#1e263d]">
                          Demo
                        </a>
                      )}
                      <Link href={`/services/${s.slug}`} className="flex flex-1 items-center justify-between rounded-lg bg-[#1e263d] px-4 py-3 text-sm font-semibold text-white after:absolute after:inset-0">
                        View details
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="quote" className="mx-auto grid w-full max-w-6xl scroll-mt-24 items-center gap-10 px-6 pb-6 lg:grid-cols-[1fr_440px]">
        <div>
          <h2 className="!m-0 text-3xl font-bold tracking-tight">What happens after you send it</h2>
          <ol className="m-0 mt-6 grid list-none gap-5 p-0">
            {[
              ["We call you", "Within one working day, to understand your business and goals."],
              ["You get a written plan", "It sets out the scope, timeline and price."],
              ["We design and build", "You see progress and share feedback along the way."],
              ["Launch and support", "We go live, train your team and stay available for help."],
            ].map(([title, text], i) => (
              <li key={title} className="flex gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#1e263d] font-bold text-[#f8b50e]">{i + 1}</span>
                <div>
                  <h3 className="!m-0 !text-lg">{title}</h3>
                  <p className="m-0 mt-1">{text}</p>
                </div>
              </li>
            ))}
          </ol>

          <dl className="m-0 mt-8 grid grid-cols-2 gap-4">
            {[
              ["Single-page website", "3–7 days"],
              ["Multi-page website", "2–4 weeks"],
              ["Online store", "4–8 weeks"],
              ["Marketing services", "Monthly"],
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl border-2 border-[#f8b50e] p-4">
                <dt className="m-0 text-sm">{label}</dt>
                <dd className="m-0 mt-1 text-xl font-bold">{value}</dd>
              </div>
            ))}
          </dl>

          <p className="mb-0 mt-6">
            Prefer to talk now? Call{" "}
            <a className="textlink" href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}>{company.phone}</a>
            {" "}or email{" "}
            <a className="textlink" href={`mailto:${company.email}`}>{company.email}</a>.
          </p>
        </div>
        <QuickQuote source="services" />
      </section>

      <PackagesFaq />

      <CtaStrip
        title="Not Sure Which Service You Need?"
        text="Describe your business and we will suggest where to start."
        href2="/gallery"
        label2="View Our Work"
      />
    </main>
  );
}
