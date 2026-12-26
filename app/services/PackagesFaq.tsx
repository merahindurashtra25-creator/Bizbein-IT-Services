import Faq from "../../components/Faq";
import Link from "next/link";
import { Check, Minus, Plus } from "lucide-react";

// Market price ranges. Edit "price" here; the cards and the table both update.
const packages = [
  {
    name: "Single Page",
    slug: "single-page-websites",
    price: "₹8,000 – ₹20,000",
    best: "Launches and personal brands",
    timeline: "3–7 days",
    points: ["One page with all key sections", "Click-to-call, WhatsApp and enquiry form", "Basic on-page SEO"],
  },
  {
    name: "Business",
    slug: "multi-page-websites",
    price: "₹25,000 – ₹1,00,000",
    best: "Growing businesses",
    timeline: "2–4 weeks",
    points: ["Custom design for 5–15 pages", "Admin panel or CMS", "SEO-ready structure and sitemap"],
  },
  {
    name: "Online Store",
    slug: "ecommerce-websites",
    price: "₹60,000 – ₹3,00,000",
    best: "Selling online",
    timeline: "4–8 weeks",
    points: ["Catalogue, cart and checkout", "UPI, cards, net banking and COD", "Order, stock and coupon dashboard"],
  },
];

// Columns follow the order of the packages above.
const rows: [string, (string | boolean)[]][] = [
  ["Price range", packages.map((p) => p.price)],
  ["Best for", packages.map((p) => p.best)],
  ["Typical timeline", packages.map((p) => p.timeline)],
  ["Pages", ["1", "5–15", "Store pages"]],
  ["Mobile-friendly design", [true, true, true]],
  ["Admin panel", [false, true, true]],
  ["Blog", [false, true, false]],
  ["Online payments", [false, false, true]],
];

// Column highlighted as the recommended choice.
const popular = 1;

const faqs = [
  ["How much will my website cost?", "It depends on the pages and features you need. Every project starts with a free call, followed by a written plan with timeline and pricing."],
  ["How long does it take?", "Single page websites usually take 3–7 days, multi-page websites 2–4 weeks and online stores 4–8 weeks."],
  ["Which website is right for my business?", "Choose a single page for a launch, offer or personal brand, a multi-page site if you offer several services, and a store if you want to take orders and payments online."],
  ["Can I update the website myself?", "Multi-page and e-commerce websites include an admin panel. We also train your team at launch."],
  ["Do you help after launch?", "Yes. We offer ongoing support after your website goes live."],
];

function Cell({ value }: { value: string | boolean }) {
  if (typeof value === "string") return <>{value}</>;
  return value ? (
    <Check className="mx-auto h-5 w-5" aria-label="Included" />
  ) : (
    <Minus className="mx-auto h-5 w-5 opacity-40" aria-label="Not included" />
  );
}

const heading = "m-0 text-center text-3xl font-bold tracking-tight";

export default function PackagesFaq() {
  return (
    <>
      <section className="mx-auto w-full max-w-6xl px-6 py-14">
        <h2 className={`dh ${heading}`}><span>Packages</span></h2>
        <ul className="m-0 mt-8 grid list-none gap-6 p-0 md:grid-cols-3">
          {packages.map((p) => (
            <li key={p.slug} className="flex flex-col rounded-2xl border-2 border-[#1e263d] bg-white p-6 text-[#1e263d]">
              <h3 className="m-0 text-xl font-bold">{p.name}</h3>
              <p className="m-0 mt-2 text-2xl font-bold">{p.price}</p>
              <p className="m-0 mt-1 text-sm opacity-70">{p.timeline}</p>
              <ul className="m-0 my-5 list-none space-y-2 p-0 text-sm">
                {p.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <Check className="h-5 w-5 shrink-0 text-[#1e263d]" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
              <Link href={`/contact?service=${p.slug}`} className="mt-auto rounded-lg bg-[#1e263d] px-4 py-3 text-center text-sm font-semibold text-white">
                Get a quote
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-14">
        <h2 className={`dh ${heading}`}><span>Compare packages</span></h2>
        <p className="m-0 mt-3 text-center text-sm text-muted-foreground">
          Indicative price ranges. Your final price is confirmed in a written plan.
        </p>
        <ul className="m-0 mt-10 grid list-none items-start gap-6 p-0 md:grid-cols-3">
          {packages.map((p, i) => {
            const hot = i === popular;
            return (
              <li key={p.slug} className={`flex flex-col rounded-3xl p-7 ${hot ? "bg-[#1e263d] text-white shadow-[0_28px_50px_-20px_rgba(30,38,61,.55)] md:-mt-3" : "border border-[#1e263d]/15 bg-white text-[#1e263d] shadow-[0_18px_40px_-28px_rgba(30,38,61,.45)]"}`}>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="m-0 text-xl font-bold text-inherit">{p.name}</h3>
                  {hot && <span className="rounded-full bg-[#f8b50e] px-3 py-1 text-xs font-bold text-[#1e263d]">Most popular</span>}
                </div>
                <dl className="m-0 mt-5 text-sm">
                  {rows.map(([label, values]) => {
                    const price = label === "Price range";
                    const off = values[i] === false;
                    return (
                      <div key={label} className={`flex items-center justify-between gap-3 border-t py-3 ${hot ? "border-white/15" : "border-[#1e263d]/10"} ${price ? "flex-col !items-start" : ""}`}>
                        <dt className={`m-0 ${price ? "sr-only" : off ? "opacity-45" : "opacity-70"}`}>{label}</dt>
                        <dd className={`m-0 ${price ? "text-2xl font-bold" : "text-right font-semibold"}`}>
                          <Cell value={values[i]} />
                        </dd>
                      </div>
                    );
                  })}
                </dl>
                <Link href={`/contact?service=${p.slug}`} className={`mt-4 rounded-full px-5 py-3 text-center text-sm font-bold ${hot ? "bg-[#f8b50e] text-[#1e263d]" : "bg-[#1e263d] text-white"}`}>
                  Get a quote
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <Faq items={faqs} />
    </>
  );
}
