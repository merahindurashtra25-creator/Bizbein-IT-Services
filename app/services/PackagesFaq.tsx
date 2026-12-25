import Link from "next/link";
import { Check, Minus, Plus } from "lucide-react";

// Change "Custom quote" to your starting price, e.g. "From ₹X".
const packages = [
  {
    name: "Single Page",
    slug: "single-page-websites",
    price: "Custom quote",
    timeline: "3–7 days",
    points: ["One page with all key sections", "Click-to-call, WhatsApp and enquiry form", "Basic on-page SEO"],
  },
  {
    name: "Business",
    slug: "multi-page-websites",
    price: "Custom quote",
    timeline: "2–4 weeks",
    points: ["Custom design for 5–15 pages", "Admin panel or CMS", "SEO-ready structure and sitemap"],
  },
  {
    name: "Online Store",
    slug: "ecommerce-websites",
    price: "Custom quote",
    timeline: "4–8 weeks",
    points: ["Catalogue, cart and checkout", "UPI, cards, net banking and COD", "Order, stock and coupon dashboard"],
  },
];

// Columns follow the order of the packages above.
const rows: [string, (string | boolean)[]][] = [
  ["Typical timeline", packages.map((p) => p.timeline)],
  ["Pages", ["1", "5–15", "Store pages"]],
  ["Mobile-friendly design", [true, true, true]],
  ["Admin panel", [false, true, true]],
  ["Blog", [false, true, false]],
  ["Online payments", [false, false, true]],
];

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
        <h2 className={heading}>Packages</h2>
        <ul className="m-0 mt-8 grid list-none gap-6 p-0 md:grid-cols-3">
          {packages.map((p) => (
            <li key={p.slug} className="flex flex-col rounded-2xl border-2 border-[#363a53] bg-white p-6 text-[#363a53]">
              <h3 className="m-0 text-xl font-bold">{p.name}</h3>
              <p className="m-0 mt-2 text-2xl font-bold">{p.price}</p>
              <p className="m-0 mt-1 text-sm opacity-70">{p.timeline}</p>
              <ul className="m-0 my-5 list-none space-y-2 p-0 text-sm">
                {p.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <Check className="h-5 w-5 shrink-0 text-[#d9a014]" aria-hidden="true" />
                    {point}
                  </li>
                ))}
              </ul>
              <Link href={`/contact?service=${p.slug}`} className="mt-auto rounded-lg bg-[#363a53] px-4 py-3 text-center text-sm font-semibold text-white">
                Get a quote
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto w-full max-w-6xl px-6 pb-14">
        <h2 className={heading}>Compare</h2>
        <div className="mt-8 overflow-x-auto rounded-2xl border-2 border-[#363a53] bg-white text-[#363a53]">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <thead className="bg-[#363a53] text-white">
              <tr>
                <th scope="col" className="p-4 text-left">Feature</th>
                {packages.map((p) => (
                  <th key={p.slug} scope="col" className="p-4">{p.name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, values]) => (
                <tr key={label} className="border-t border-[#363a53]/20">
                  <th scope="row" className="p-4 text-left font-medium">{label}</th>
                  {values.map((v, i) => (
                    <td key={i} className="p-4 text-center"><Cell value={v} /></td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mx-auto w-full max-w-3xl px-6 pb-16">
        <h2 className={heading}>Frequently asked questions</h2>
        <div className="mt-8 space-y-3">
          {faqs.map(([q, a]) => (
            <details key={q} className="group rounded-xl border-2 border-[#363a53] bg-white p-5 text-[#363a53]">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                {q}
                <Plus className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45" aria-hidden="true" />
              </summary>
              <p className="m-0 mt-3 text-sm leading-relaxed">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
