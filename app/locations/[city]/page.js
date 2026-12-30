import Link from "next/link";
import { notFound } from "next/navigation";
import CtaStrip from "../../../components/CtaStrip";
import Faq from "../../../components/Faq";
import ServiceCards from "../../../components/ServiceCards";
import { BuildShowcase } from "../../../components/Fx";
import { locations } from "../../../lib/locations";

export const dynamicParams = false;
export const generateStaticParams = () => locations.map((l) => ({ city: l.slug }));

export async function generateMetadata({ params }) {
  const { city } = await params;
  const l = locations.find((x) => x.slug === city);
  if (!l) return {};
  return {
    title: `Website Design in ${l.city}`,
    description: `Websites, online shops and digital marketing for businesses in ${l.city}.`,
    alternates: { canonical: `/locations/${l.slug}` },
  };
}

export default async function LocationPage({ params }) {
  const { city } = await params;
  const l = locations.find((x) => x.slug === city);
  if (!l) notFound();
  const c = l.city;
  const faqs = [
    [`Do you work with businesses in ${c}?`, `Yes. We work with businesses in ${c}, including ${l.areas}.`],
    ["How much does a website cost?", "It depends on the number of pages and features. Tell us what you need and we will share the price."],
    ["How long does it take?", "A small website takes less time than an online shop. We tell you the timeline before we start."],
    ["Will my website work on mobile?", "Yes. We design it to work on phones, tablets and computers."],
    ["Can customers contact me on WhatsApp?", "Yes. We can add WhatsApp and call buttons."],
    ["What should I send you?", "Your logo, photos, services and contact details."],
    [`Can you help people in ${c} find me on Google?`, "Yes, we offer SEO and digital marketing. No one can promise the first position on Google."],
    ["Do you help after the website goes live?", "Yes. The same team helps you with support and changes."],
  ];

  return (
    <main className="styled">
      <section style={{ position: "relative" }}>
        <img src={`/images/locations/${l.slug}.jpg`} alt="" width={2076} height={445} fetchPriority="high" style={{ display: "block", width: "100%", height: "auto" }} />
        {/* Clickable area over the button drawn in the banner */}
        <a href="#services" aria-label="Explore Services" style={{ position: "absolute", left: "4%", top: "84%", width: "11.7%", height: "12.6%" }} />
      </section>
      <section className="wrap sec" style={{ textAlign: "center" }}>
        {/* The heading is part of the banner; this one is for screen readers and search. */}
        <h1 className="sr-only">IT Services in {c}</h1>
        <p className="lead">{l.intro}</p>
        <Link className="btn" href="/contact">Talk to Us for Free</Link>
      </section>
      <ServiceCards title={`Our services in ${c}`} />
      <BuildShowcase />
      <Faq items={faqs} title={`Questions from ${c}`} />
      <CtaStrip title={`Grow your business in ${c}`} text="Tell us what you need. We will guide you in simple words." />
    </main>
  );
}
