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
import ServiceCard, { ServiceCardsHeader } from "@/components/ServiceCard";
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
      <a href="#all-services" className="block">
        <h1 className="sr-only">Our Services</h1>
        <img
          src="/images/banners/services-banner.jpg"
          alt="Digital solutions, endless possibilities: explore our services"
          width={2172}
          height={368}
          fetchPriority="high"
          className="block h-auto w-full"
        />
      </a>

      <section id="all-services" className="mx-auto flex w-full max-w-6xl flex-col items-center px-6 pt-12 pb-10 text-center">
        <div className="w-full"><ServiceCardsHeader /></div>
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
        <ul className="sc-grid">
          {filteredServices.map((s) => <ServiceCard key={s.slug} service={s} />)}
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
