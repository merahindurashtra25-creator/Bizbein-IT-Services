import CtaStrip from "../../components/CtaStrip";
import { Handshake } from "lucide-react";
import Faq from "../../components/Faq";
import Image from "next/image";
import Link from "next/link";
import { Award, Building2, MapPin, Code2, HeartHandshake, Layers, Lightbulb, Rocket, Users } from "lucide-react";
import { awards, company, team } from "../../lib/data";
import { serviceIcons } from "../../lib/icons";

export const metadata = {
  title: "About Us",
  description:
    "Meet the BizBein InfoTech team: web developers and digital marketers in Zirakpur, Punjab.",
};

const faqs = [
  ["Where is BizBein based?", "Our office is at SCO 42, Second Floor, VIP Road, Zirakpur, SAS Nagar (Mohali), Punjab."],
  ["What does BizBein do?", "We build websites and run digital marketing, including SEO and Instagram handling."],
  ["Do you work with clients outside Punjab?", "Yes. We work with businesses across India."],
  ["How do I start a project?", "Send an enquiry through the website, or reach us by phone, email or WhatsApp."],
  ["Is the first consultation free?", "Yes. We talk about your business, customers, needs and budget."],
  ["Will I get a written quote?", "Yes. The plan sets out the scope, timeline and price for your approval."],
  ["Who is on the team?", "Our founder and our developers are introduced in the Leadership and team section on this page."],
  ["Do you help after launch?", "Yes. We show your team how to use the website and stay available for help."],
];

const clientSteps = [
  ["1. You get in touch", "Send an enquiry through our website, or reach us by phone, email or WhatsApp."],
  ["2. Free consultation", "We talk about your business, your customers, what you need and your budget."],
  ["3. Plan and quote", "We send a clear written plan with the scope, timeline and price."],
  ["4. Confirm the project", "Once you approve, we collect your logo, photos and content and get started."],
  ["5. Design and build", "You see progress, share feedback and we refine the work with you."],
  ["6. Launch and support", "We go live, show your team how to use it and stay available for help."],
];

const reasons = [
  [Lightbulb, "Creative thinking", "Designs and content shaped around your brand, not copied from a template."],
  [Code2, "Modern technology", "Fast, mobile-friendly websites built with Next.js and React."],
  [Users, "One team", "Websites, SEO, Instagram and ads in one place."],
  [Layers, "Built for your industry", "Options for restaurants, hotels, real estate, schools and online stores."],
  [Rocket, "Growth mindset", "Monthly reports on marketing work, so you can see what is improving."],
  [HeartHandshake, "Long-term support", "Help after launch, including training for your team."],
];

const offerings = [
  ["Websites we build", [
    ["Single-page", "single-page-websites"],
    ["Multi-page", "multi-page-websites"],
    ["Restaurant and hotel", "restaurant-hotel-websites"],
    ["Real estate", "real-estate-websites"],
    ["E-commerce", "ecommerce-websites"],
    ["School and university", "school-university-websites"],
  ]],
  ["Growth after launch", [
    ["Instagram handling", "instagram-handling"],
    ["SEO", "seo"],
    ["Digital marketing", "digital-marketing"],
  ]],
];

function Cards({ items }) {
  return (
    <ol className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(([title, text], i) => (
        <li key={title} className="group relative overflow-hidden rounded-2xl border border-[#d9ddea] bg-[#fff] p-6 shadow-[0_16px_32px_-22px_rgba(21,26,42,.45)] transition duration-300 hover:-translate-y-1 hover:bg-[#1e263d] motion-reduce:transform-none">
          <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-[#f8b50e]" />
          <span aria-hidden="true" className="absolute -top-3 right-4 text-[96px] font-extrabold leading-none text-[#1e263d]/[.07] transition-colors group-hover:text-white/10">
            {i + 1}
          </span>
          <span aria-hidden="true" className="mb-4 grid h-12 w-12 place-items-center rounded-full bg-[#f8b50e] text-lg font-extrabold text-[#1e263d]">
            {i + 1}
          </span>
          <h3 className="!mb-2 !mt-0 !text-xl transition-colors group-hover:!text-white">{title.replace(/^\d+\.\s*/, "")}</h3>
          <p className="relative m-0 transition-colors group-hover:!text-white">{text}</p>
        </li>
      ))}
    </ol>
  );
}

export default function AboutPage() {
  const [founder, ...members] = team;

  return (
    <main>
      <section className="phero has-video" style={{ minHeight: "min(56.25vw, calc(100svh - 150px))" }}>
        <img className="bgvid" src="/images/about-banner.jpg" alt="" width={1536} height={1024} style={{ objectPosition: "center 25%" }} />
        <div className="wrap">
          <h1 className="h1">About BizBein InfoTech</h1>
          <p className="lead" style={{ maxWidth: 460 }}>
            {company.name} is headquartered in {company.city} and builds websites and runs
            digital marketing for businesses across India.
          </p>
        </div>
      </section>

      <section className="wrap sec !pb-0">
        <h2 className="dh"><span>Who we are</span></h2>
        <div className="grid items-stretch gap-10 lg:grid-cols-2">
          <div className="flex flex-col justify-center">
            <p className="lead !mt-0 border-l-[6px] border-[#f8b50e] pl-5 !font-semibold !text-[#1e263d]">
              BizBein InfoTech provides website and digital marketing services that help businesses
              get found, look credible and win more enquiries.
            </p>
            <p>
              Whether you are starting out or already established, we plan the work around your goals
              and explain it in plain language.
            </p>
          </div>
          <img
            src="/images/about-team.jpg"
            alt="A team working together at a laptop beside the Bizbein Infotech sign"
            width={1536}
            height={1024}
            loading="lazy"
            className="h-auto w-full self-center rounded-2xl shadow-[0_24px_48px_-28px_rgba(21,26,42,.5)]"
          />
        </div>
        <div className="mt-10 grid items-stretch gap-6 lg:grid-cols-3">
            {offerings.map(([label, items]) => (
              <div key={label} className={`${items.length > 3 ? "lg:col-span-2" : ""} overflow-hidden rounded-2xl border-2 border-[#f8b50e] shadow-[0_14px_30px_-20px_rgba(21,26,42,.35)]`}>
                <h3 className="!m-0 bg-[#1e263d] px-5 py-3 !text-lg !text-white">{label}</h3>
                <ul className={`m-0 grid list-none gap-2 p-3 ${items.length > 3 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-3 lg:grid-cols-1"}`}>
                  {items.map(([name, slug]) => {
                    const Icon = serviceIcons[slug] ?? Layers;
                    return (
                      <li key={slug}>
                        <Link
                          href={`/services/${slug}`}
                          className="group flex items-center gap-3 rounded-xl p-2 text-[15px] font-semibold text-[#1e263d] transition-colors hover:bg-[#1e263d] hover:text-white"
                        >
                          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#f8b50e] text-[#1e263d]">
                            <Icon size={18} aria-hidden="true" />
                          </span>
                          {name}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
        </div>
      </section>

      <section className="wrap sec !pb-0">
        <div className="rounded-3xl border-2 border-[#f8b50e] bg-[#1e263d] px-6 py-12 text-center sm:px-12">
          <h2 className="!m-0 !text-[#f8b50e]">Our mission</h2>
          <p className="mx-auto mb-0 mt-4 max-w-3xl text-2xl font-semibold leading-snug !text-white sm:text-3xl">
            To help businesses grow online with websites and marketing that are simple to understand and built to get enquiries.
          </p>
        </div>
      </section>

      <section className="wrap sec !pb-0">
        <h2 className="dh"><span>How we work</span></h2>
        <Cards items={clientSteps} />
      </section>

      <section className="wrap sec !pb-0">
        <h2 className="dh"><span>What makes us different</span></h2>
        <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(([Icon, title, text]) => (
            <li key={title} className="group relative overflow-hidden rounded-2xl border border-[#d9ddea] bg-[#fff] p-6 shadow-[0_16px_32px_-22px_rgba(21,26,42,.45)] transition duration-300 hover:-translate-y-1 hover:bg-[#1e263d] motion-reduce:transform-none">
              <span aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-[#f8b50e]" />
              <span className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-[#f8b50e] text-[#1e263d]">
                <Icon size={24} aria-hidden="true" />
              </span>
              <h3 className="!mb-2 !mt-0 !text-xl transition-colors group-hover:!text-white">{title}</h3>
              <p className="relative m-0 transition-colors group-hover:!text-white">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap sec !pb-0">
        <h2 className="dh"><span>Leadership and team</span></h2>

        <article className="grid items-center gap-8 rounded-3xl bg-[#1e263d] p-6 text-center sm:p-10 md:grid-cols-[260px_1fr] md:text-left">
          <Image
            src={founder.photo}
            alt={`${founder.name}, ${founder.role}`}
            width={260}
            height={260}
            className="mx-auto aspect-square w-full max-w-[260px] rounded-2xl border-4 border-[#f8b50e] object-cover"
          />
          <div>
            <h3 className="!m-0 !text-3xl !text-white">{founder.name}</h3>
            <p className="mb-4 mt-1 font-bold !text-[#f8b50e]">{founder.role}</p>
            <p className="m-0 !text-white">{founder.bio}</p>
          </div>
        </article>

        <ul className="m-0 mt-8 grid list-none gap-6 p-0 md:grid-cols-2">
          {members.map((member) => (
            <li key={member.name} className="rounded-2xl border-2 border-[#f8b50e] shadow-[0_14px_30px_-20px_rgba(21,26,42,.35)] p-6 text-center">
              <Image
                src={member.photo}
                alt={`${member.name}, ${member.role}`}
                width={144}
                height={144}
                className="mx-auto h-36 w-36 rounded-full border-4 border-[#f8b50e] object-cover"
              />
              <h3 className="!mb-0 !mt-4 !text-2xl">{member.name}</h3>
              <p className="mb-3 mt-1 font-bold text-[#1e263d]">{member.role}</p>
              <p className="m-0">{member.bio}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap sec">
        <h2 className="dh"><span>Where we work</span></h2>
        <div className="grid overflow-hidden rounded-2xl border border-[#d9ddea] shadow-[0_14px_30px_-20px_rgba(21,26,42,.35)] md:grid-cols-[1fr_1.3fr]">
          <div className="flex flex-col justify-center gap-6 p-6 sm:p-8">
            <div className="flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#f8b50e] text-[#1e263d]">
                <MapPin size={22} aria-hidden="true" />
              </span>
              <div>
                <h3 className="!mb-1 !mt-0 !text-xl">Our office</h3>
                <p className="m-0">{company.address}</p>
              </div>
            </div>
            <div className="flex gap-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-[#f8b50e] text-[#1e263d]">
                <Building2 size={22} aria-hidden="true" />
              </span>
              <div>
                <h3 className="!mb-1 !mt-0 !text-xl">Our group</h3>
                {company.group.map((g) => (
                  <p key={g} className="m-0">{g}</p>
                ))}
              </div>
            </div>
            <a
              className="btn justify-center"
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(company.address)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get directions
            </a>
          </div>
          <iframe
            title="Map showing the BizBein InfoTech office"
            src={`https://maps.google.com/maps?q=${encodeURIComponent(company.address)}&z=15&output=embed`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full min-h-[340px] w-full border-0 border-t border-[#d9ddea] md:border-l md:border-t-0"
          />
        </div>
      </section>

      <section className="wrap sec" style={{ paddingTop: 0 }}>
        <h2 className="dh"><span>Recognition</span></h2>
        <ul className="m-0 grid list-none gap-6 p-0 md:grid-cols-2">
          {awards.map((a) => (
            <li key={a.title} className="overflow-hidden rounded-2xl border border-[#d9ddea] shadow-[0_14px_30px_-20px_rgba(21,26,42,.35)]">
              <div className="flex items-center gap-4 bg-[#1e263d] px-6 py-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#f8b50e] text-[#1e263d]">
                  <Award size={24} aria-hidden="true" />
                </span>
                <p className="m-0 font-bold !text-white">
                  {a.issuer}, {a.year}
                </p>
              </div>
              <div className="p-6">
                <h3 className="!mb-2 !mt-0 !text-xl">{a.title}</h3>
                <p className="m-0">{a.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Faq items={faqs} />

      <CtaStrip
        title="Let’s Build Something Together"
        text="Tell us about your business and we will reply within one working day."
      />
    </main>
  );
}
