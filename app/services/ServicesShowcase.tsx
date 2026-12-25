"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Globe } from "lucide-react";
import { ServiceCarousel, type Service } from "@/components/ui/services-card";
import { serviceCategories, services } from "@/lib/data";
import { serviceIcons } from "@/lib/icons";
import { cn } from "@/lib/utils";
import WorkHelix from "@/components/WorkHelix";
import EnquiryDrawer from "@/components/EnquiryDrawer";

const cardThemes = [
  {
    gradient: "from-indigo-100 to-blue-200",
    accentText: "text-[#363a53]",
    accentButton: "from-[#363a53] to-[#f0b929]",
    accentSurface: "bg-gradient-to-b from-white via-white to-indigo-50/70",
  },
  {
    gradient: "from-emerald-100 to-teal-200",
    accentText: "text-emerald-600",
    accentButton: "from-emerald-600 to-teal-500",
    accentSurface: "bg-gradient-to-b from-white via-white to-emerald-50/70",
  },
  {
    gradient: "from-rose-100 to-orange-200",
    accentText: "text-rose-600",
    accentButton: "from-rose-600 to-orange-500",
    accentSurface: "bg-gradient-to-b from-white via-white to-rose-50/70",
  },
  {
    gradient: "from-blue-100 to-sky-200",
    accentText: "text-[#363a53]",
    accentButton: "from-[#363a53] to-[#f0b929]",
    accentSurface: "bg-gradient-to-b from-white via-white to-blue-50/70",
  },
  {
    gradient: "from-amber-100 to-orange-200",
    accentText: "text-orange-500",
    accentButton: "from-orange-500 to-amber-500",
    accentSurface: "bg-gradient-to-b from-white via-white to-orange-50/70",
  },
  {
    gradient: "from-purple-100 to-violet-200",
    accentText: "text-[#363a53]",
    accentButton: "from-[#363a53] to-[#f0b929]",
    accentSurface: "bg-gradient-to-b from-white via-white to-violet-50/70",
  },
  {
    gradient: "from-pink-100 to-fuchsia-200",
    accentText: "text-pink-600",
    accentButton: "from-pink-600 to-rose-500",
    accentSurface: "bg-gradient-to-b from-white via-white to-pink-50/70",
  },
  {
    gradient: "from-teal-100 to-cyan-200",
    accentText: "text-teal-600",
    accentButton: "from-teal-600 to-[#f0b929]",
    accentSurface: "bg-gradient-to-b from-white via-white to-teal-50/70",
  },
  {
    gradient: "from-orange-100 to-amber-200",
    accentText: "text-orange-600",
    accentButton: "from-orange-600 to-amber-500",
    accentSurface: "bg-gradient-to-b from-white via-white to-amber-50/70",
  },
];

const allServiceCards: (Service & { category: string })[] = services.map(
  (s, i) => {
    const theme = cardThemes[i % cardThemes.length];
    return {
      number: String(i + 1).padStart(3, "0"),
      title: s.title,
      description: s.summary,
      icon: serviceIcons[s.slug] ?? Globe,
      gradient: theme.gradient,
      accentText: theme.accentText,
      accentButton: theme.accentButton,
      accentSurface: theme.accentSurface,
      image: `/images/services/${s.slug}.jpg`,
      href: `/services/${s.slug}`,
      timeline: s.timeline,
      category: s.category,
    };
  },
);

export default function ServicesShowcase() {
  const [activeCategory, setActiveCategory] = React.useState<string>("all");

  const filteredServices = React.useMemo(() => {
    if (activeCategory === "all") return allServiceCards;
    return allServiceCards.filter((s) => s.category === activeCategory);
  }, [activeCategory]);

  const currentCategory = serviceCategories.find(
    (c) => c.id === activeCategory,
  );

  return (
    <main className="w-full bg-background text-foreground">
      <EnquiryDrawer>
        <WorkHelix />
      </EnquiryDrawer>

      <section className="mx-auto flex w-full max-w-6xl flex-col items-center px-6 pt-16 pb-10 text-center">
        <h1 className="text-5xl font-bold tracking-tighter sm:text-6xl">
          Services.
        </h1>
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
            All Services ({allServiceCards.length})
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

      <section className="pb-16">
        <ServiceCarousel key={activeCategory} services={filteredServices} />
      </section>

      <section className="border-t border-border bg-secondary/40">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-6 px-6 py-14 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Not sure which service you need?
            </h2>
            <p className="mt-2 text-muted-foreground">
              Describe your business and we will suggest where to start.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-semibold text-background transition-opacity hover:opacity-90"
          >
            Talk to our team
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
