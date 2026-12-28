"use client";
import CtaStrip from "../../components/CtaStrip";
import { Compass } from "lucide-react";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Globe } from "lucide-react";
import { serviceCategories, services } from "@/lib/data";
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
      <section className="svc-hero">
        <div className="svc-hero-media">
          <img src="/images/services-hero.png" alt="Website development, SEO, digital marketing and social media management" />
        </div>
        <QuickQuote source="services" />
      </section>

      <section className="mx-auto flex w-full max-w-6xl flex-col items-center px-6 pt-16 pb-10 text-center">
        <h1 className="dh text-5xl font-bold tracking-tighter sm:text-6xl"><span>Services.</span></h1>
        <p className="mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
          Websites built for your industry, plus the marketing to bring in
          customers. Every project starts with a free call and a written plan
          with timeline and pricing.
        </p>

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

      <PackagesFaq />

      <CtaStrip
        image="/images/cta-services.webp"
        width={1638}
        height={465}
        title="Not sure which service you need?"
        text="Describe your business and we will suggest where to start."
        href="/contact"
        label="Talk to our team"
        Icon={Compass}
        points={["Free first call", "Written plan", "Clear pricing"]}
      />
    </main>
  );
}
