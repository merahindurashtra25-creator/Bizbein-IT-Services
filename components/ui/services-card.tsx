"use client";

import * as React from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import useEmblaCarousel, { type UseEmblaCarouselType } from "embla-carousel-react";
import { Button } from "@/components/ui/button";

// --- Carousel Context ---
type CarouselApi = UseEmblaCarouselType[1];
type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
type CarouselOptions = UseCarouselParameters[0];
type CarouselPlugin = UseCarouselParameters[1];
type CarouselProps = {
  opts?: CarouselOptions;
  plugins?: CarouselPlugin;
  orientation?: "horizontal" | "vertical";
  setApi?: (api: CarouselApi) => void;
};
type CarouselContextProps = {
  carouselRef: ReturnType<typeof useEmblaCarousel>[0];
  api: ReturnType<typeof useEmblaCarousel>[1];
  scrollPrev: () => void;
  scrollNext: () => void;
  canScrollPrev: boolean;
  canScrollNext: boolean;
} & CarouselProps;

const CarouselContext = React.createContext<CarouselContextProps | null>(null);

function useCarousel() {
  const context = React.useContext(CarouselContext);
  if (!context) {
    throw new Error("useCarousel must be used within a <Carousel />");
  }
  return context;
}

// --- Main Carousel Component ---
const Carousel = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement> & CarouselProps
>(
  (
    {
      orientation = "horizontal",
      opts,
      setApi,
      plugins,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const [carouselRef, api] = useEmblaCarousel(
      {
        ...opts,
        axis: orientation === "horizontal" ? "x" : "y",
      },
      plugins,
    );
    const [canScrollPrev, setCanScrollPrev] = React.useState(false);
    const [canScrollNext, setCanScrollNext] = React.useState(false);

    const onSelect = React.useCallback((api: CarouselApi) => {
      if (!api) return;
      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    }, []);

    const scrollPrev = React.useCallback(() => {
      api?.scrollPrev();
    }, [api]);

    const scrollNext = React.useCallback(() => {
      api?.scrollNext();
    }, [api]);

    const handleKeyDown = React.useCallback(
      (event: React.KeyboardEvent<HTMLDivElement>) => {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          scrollPrev();
        } else if (event.key === "ArrowRight") {
          event.preventDefault();
          scrollNext();
        }
      },
      [scrollPrev, scrollNext],
    );

    React.useEffect(() => {
      if (!api || !setApi) return;
      setApi(api);
    }, [api, setApi]);

    React.useEffect(() => {
      if (!api) return;
      onSelect(api);
      api.on("reInit", onSelect);
      api.on("select", onSelect);
      return () => {
        api?.off("select", onSelect);
      };
    }, [api, onSelect]);

    return (
      <CarouselContext.Provider
        value={{
          carouselRef,
          api,
          opts,
          orientation,
          scrollPrev,
          scrollNext,
          canScrollPrev,
          canScrollNext,
        }}
      >
        <div
          ref={ref}
          onKeyDownCapture={handleKeyDown}
          className={cn("relative", className)}
          role="region"
          aria-roledescription="carousel"
          {...props}
        >
          {children}
        </div>
      </CarouselContext.Provider>
    );
  },
);
Carousel.displayName = "Carousel";

// --- Carousel Content ---
const CarouselContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { carouselRef, orientation } = useCarousel();
  return (
    <div ref={carouselRef} className="overflow-hidden">
      <div
        ref={ref}
        className={cn(
          "flex",
          orientation === "horizontal" ? "-ml-4" : "-mt-4 flex-col",
          className,
        )}
        {...props}
      />
    </div>
  );
});
CarouselContent.displayName = "CarouselContent";

// --- Carousel Item ---
const CarouselItem = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const { orientation } = useCarousel();
  return (
    <div
      ref={ref}
      role="group"
      aria-roledescription="slide"
      className={cn(
        "min-w-0 shrink-0 grow-0 basis-full",
        orientation === "horizontal" ? "pl-4" : "pt-4",
        className,
      )}
      {...props}
    />
  );
});
CarouselItem.displayName = "CarouselItem";

// --- Carousel Controls ---
const CarouselNext = React.forwardRef<
  HTMLButtonElement,
  React.ComponentProps<typeof Button>
>(({ className, variant = "outline", size = "icon", ...props }, ref) => {
  const { scrollNext, canScrollNext } = useCarousel();
  return (
    <Button
      ref={ref}
      variant={variant}
      size={size}
      className={cn(
        "absolute h-10 w-10 rounded-full",
        "right-2 top-1/2 -translate-y-1/2",
        className,
      )}
      onClick={scrollNext}
      disabled={!canScrollNext}
      {...props}
    >
      <ArrowRight className="h-4 w-4" />
      <span className="sr-only">Next slide</span>
    </Button>
  );
});
CarouselNext.displayName = "CarouselNext";

// --- Service Card & Carousel Section ---
export interface Service {
  number: string;
  title: string;
  description: string;
  icon: React.ElementType;
  gradient: string;
  image?: string;
  href?: string;
  timeline?: string;
  accentText?: string;
  accentButton?: string;
  accentSurface?: string;
}

function splitTitleAccent(title: string) {
  const parts = title.trim().split(" ");
  if (parts.length <= 1) return { lead: "", accent: title };
  return {
    lead: parts.slice(0, -1).join(" "),
    accent: parts[parts.length - 1],
  };
}

const ServiceCard = ({ service, index }: { service: Service; index: number }) => {
  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.08,
      },
    },
  };

  const { lead, accent } = splitTitleAccent(service.title);

  const content = (
    <motion.div
      variants={cardVariants}
      className={cn(
        "group relative flex h-[480px] w-full flex-col overflow-hidden rounded-3xl border border-black/5 bg-white shadow-[0_14px_40px_-12px_rgba(15,19,31,0.16)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_22px_50px_-12px_rgba(15,19,31,0.24)]",
        service.accentSurface,
      )}
    >
      {/* Top Poster Area */}
      <div className="relative h-[245px] w-full shrink-0 overflow-hidden bg-slate-900">
        {service.image ? (
          <img
            src={service.image}
            alt={service.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className={cn("h-full w-full bg-gradient-to-r", service.gradient)} />
        )}

        {/* Subtle top scrim for pill readability */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/45 to-transparent" />

        {/* Number & Timeline Pills */}
        <div className="absolute inset-x-4 top-4 z-10 flex items-center justify-between gap-2">
          <span className="rounded-full border border-white/25 bg-black/30 px-3 py-1 font-mono text-xs font-medium text-white backdrop-blur-md">
            ( {service.number} )
          </span>
          {service.timeline && (
            <span className="inline-flex max-w-[65%] items-center gap-1.5 truncate rounded-full border border-white/25 bg-black/30 px-3 py-1 text-xs font-medium text-white backdrop-blur-md">
              <Calendar className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate">{service.timeline}</span>
            </span>
          )}
        </div>

        {/* Organic Wave Transition */}
        <svg
          viewBox="0 0 400 36"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-px left-0 h-9 w-full"
        >
          <path
            d="M0,18 C90,38 180,2 280,16 C340,24 375,14 400,6 L400,36 L0,36 Z"
            fill="#faf8f3"
          />
        </svg>
      </div>

      {/* Floating Icon Badge */}
      <div className="relative z-10 -mt-9 ml-6 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-100 bg-white shadow-md">
        <service.icon
          className={cn("h-6 w-6", service.accentText ?? "text-[#1e263d]")}
        />
      </div>

      {/* Bottom Content Panel */}
      <div className="relative flex flex-1 flex-col justify-between px-6 pt-3 pb-6 text-left">
        <div>
          <h3 className="mb-2 text-lg font-extrabold uppercase tracking-tight text-[#0f131f] leading-snug">
            {lead && <span>{lead} </span>}
            <span className={service.accentText ?? "text-[#1e263d]"}>
              {accent}
            </span>
          </h3>
          <p className="line-clamp-3 text-sm leading-relaxed text-slate-600">
            {service.description}
          </p>
        </div>

        <div className="mt-4 flex items-center justify-between">
          {service.href && (
            <span
              className={cn(
                "inline-flex items-center gap-2 rounded-full bg-gradient-to-r px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all group-hover:gap-2.5",
                service.accentButton ?? "from-[#1e263d] to-[#1e263d]",
              )}
            >
              View Details
              <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </span>
          )}
        </div>

        {/* Faint Decorative Watermark Icon */}
        <service.icon
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute right-5 bottom-4 h-16 w-16 opacity-[0.07]",
            service.accentText ?? "text-[#1e263d]",
          )}
        />
      </div>
    </motion.div>
  );

  if (service.href) {
    return (
      <Link href={service.href} className="block focus:outline-none">
        {content}
      </Link>
    );
  }

  return content;
};

export const ServiceCarousel = ({ services }: { services: Service[] }) => {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [api, setApi] = React.useState<CarouselApi>();
  const [paused, setPaused] = React.useState(false);

  // Move to the next card every 3s. Pauses on hover or keyboard focus, and
  // stays still for visitors who prefer reduced motion.
  React.useEffect(() => {
    if (!api || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer: number;
    const restart = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        api.scrollNext();
        restart();
      }, 3000);
    };
    restart();
    api.on("select", restart); // a manual swipe or click restarts the 3s wait
    return () => {
      window.clearTimeout(timer);
      api.off("select", restart);
    };
  }, [api, paused]);

  return (
    <div className="w-full max-w-6xl mx-auto px-4">
      <Carousel
        ref={ref}
        setApi={setApi}
        onPointerEnter={(e) => e.pointerType === "mouse" && setPaused(true)}
        onPointerLeave={() => setPaused(false)}
        onFocus={(e) => e.target.matches(":focus-visible") && setPaused(true)}
        onBlur={() => setPaused(false)}
        opts={{
          align: "start",
          loop: true,
        }}
        className="relative"
      >
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          transition={{ staggerChildren: 0.1 }}
        >
          <CarouselContent>
            {services.map((service, index) => (
              <CarouselItem
                key={service.number + service.title}
                className="md:basis-1/2 lg:basis-1/3"
              >
                <div className="p-1">
                  <ServiceCard service={service} index={index} />
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
        </motion.div>
        <CarouselNext className="bg-foreground/10 border-0 hover:bg-foreground/20 text-foreground" />
      </Carousel>
    </div>
  );
};
