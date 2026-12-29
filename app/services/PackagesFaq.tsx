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
  ["Are the package prices fixed?", "No. They are indicative ranges. Your final price is confirmed in a written plan."],
  ["Can I start small and upgrade later?", "Yes. A single-page website can be expanded into a multi-page website."],
  ["Which payment methods can an online store accept?", "UPI, cards, net banking and Cash on Delivery."],
  ["Are marketing services billed monthly?", "Yes. Instagram handling, SEO and digital marketing run monthly, as agreed in your Statement of Work."],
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
            <li key={p.slug} className="flex flex-col overflow-hidden rounded-2xl border-2 border-[#f8b50e] shadow-[0_14px_30px_-20px_rgba(21,26,42,.35)] bg-[#fff] text-[#1e263d] shadow-[0_18px_36px_-24px_rgba(21,26,42,.5)] transition-transform duration-300 hover:-translate-y-1 motion-reduce:transform-none">
              <div className="bg-[#1e263d] px-6 py-5">
                <h3 className="!m-0 text-xl font-bold !text-white">{p.name}</h3>
                <p className="m-0 mt-2 text-2xl font-bold !text-[#f8b50e]">{p.price}</p>
                <p className="m-0 mt-1 text-sm !text-white">{p.timeline}</p>
              </div>
              <div className="flex flex-1 flex-col p-6">
              <ul className="m-0 my-5 list-none space-y-2 p-0 text-sm">
                {p.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#f8b50e]">
                      <Check className="h-3.5 w-3.5 text-[#1e263d]" aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
              <Link href={`/contact?service=${p.slug}`} className="mt-auto rounded-lg bg-[#f8b50e] px-4 py-3 text-center text-sm font-bold text-[#1e263d] transition-colors hover:bg-[#1e263d] hover:text-white">
                Get a quote
              </Link>
              </div>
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
              <li key={p.slug} className={`flex flex-col overflow-hidden rounded-3xl border-2 border-[#f8b50e] bg-[#fff] text-[#1e263d] ${hot ? "shadow-[0_28px_50px_-20px_rgba(30,38,61,.55)] md:-mt-3" : "shadow-[0_18px_40px_-28px_rgba(30,38,61,.45)]"}`}>
                <div className={`flex items-center justify-between gap-2 px-7 py-5 ${hot ? "bg-[#f8b50e]" : "bg-[#1e263d]"}`}>
                  <h3 className={`!m-0 text-xl font-bold ${hot ? "!text-[#1e263d]" : "!text-white"}`}>{p.name}</h3>
                  {hot && <span className="rounded-full bg-[#1e263d] px-3 py-1 text-xs font-bold text-white">Most popular</span>}
                </div>
                <div className="flex flex-1 flex-col px-7 pb-7">
                <dl className="m-0 text-sm">
                  {rows.map(([label, values]) => {
                    const price = label === "Price range";
                    const off = values[i] === false;
                    return (
                      <div key={label} className={`flex items-center justify-between gap-3 py-3 ${price ? "flex-col !items-start !py-5" : "border-t border-[#1e263d]/10"}`}>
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
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <Faq items={faqs} />
    </>
  );
}
