import Faq from "../../components/Faq";
import Image from "next/image";
import Link from "next/link";
import { Code2, HeartHandshake, Layers, Lightbulb, Rocket, Users } from "lucide-react";
import Gif from "../../components/Gif";
import BgVideo from "../../components/BgVideo";
import { awards, company, team } from "../../lib/data";

export const metadata = {
  title: "About Us",
  description:
    "Meet the BizBein Technologies team: web developers and digital marketers in Zirakpur, Punjab.",
};

const faqs = [
  ["Where is BizBein based?", "Our office is at SCO 42, Second Floor, VIP Road, Zirakpur, SAS Nagar (Mohali), Punjab."],
  ["What does BizBein do?", "We build websites and run digital marketing, including SEO and Instagram handling."],
  ["Do you work with clients outside Punjab?", "Yes. We work with businesses across India."],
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

function Cards({ items }) {
  return (
    <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
      {items.map(([title, text]) => (
        <li key={title} className="rounded-2xl border-2 border-[#1e263d] border-b-[6px] border-b-[#f8b50e] p-5 text-center">
          <h3 className="!mb-2 !mt-0 !text-xl">{title}</h3>
          <p className="m-0">{text}</p>
        </li>
      ))}
    </ul>
  );
}

export default function AboutPage() {
  return (
    <main>
      <section className="phero has-video" style={{ minHeight: "min(56.25vw, calc(100svh - 150px))" }}>
        <BgVideo name="about-story" />
        <div className="wrap">
          <h1 className="h1">About BizBein Technologies</h1>
          <p className="lead" style={{ maxWidth: 460 }}>
            {company.name} is headquartered in {company.city} and builds websites and runs
            digital marketing for businesses across India.
          </p>
        </div>
      </section>

      <section className="wrap sec !pb-0 text-center">
        <h2 className="dh"><span>Who we are</span></h2>
        <div className="mx-auto max-w-3xl">
          <p className="lead mx-auto">
            BizBein Technologies provides website and digital marketing services that help businesses
            get found, look credible and win more enquiries.
          </p>
          <p>
            We design and build single-page, multi-page, restaurant and hotel, real estate, e-commerce
            and school or university websites. Once you are online, we help you grow through Instagram
            handling, SEO and digital marketing. Whether you are starting out or already established, we
            plan the work around your goals and explain it in plain language.
          </p>
        </div>
      </section>

      <section className="wrap sec !pb-0">
        <h2 className="dh"><span>Our mission</span></h2>
        <p className="lead mx-auto text-center">
          To help businesses grow online with websites and marketing that are simple to understand and built to get enquiries.
        </p>
      </section>

      <section className="wrap sec !pb-0">
        <h2 className="dh"><span>How we work</span></h2>
        <Cards items={clientSteps} />
      </section>

      <section className="wrap sec !pb-0">
        <h2 className="dh"><span>What makes us different</span></h2>
        <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map(([Icon, title, text]) => (
            <li key={title} className="rounded-2xl border-2 border-[#1e263d] border-b-[6px] border-b-[#f8b50e] p-6">
              <span className="mb-3 grid h-11 w-11 place-items-center rounded-lg bg-[#f8b50e] text-[#1e263d]">
                <Icon size={22} aria-hidden="true" />
              </span>
              <h3 className="!mb-2 !mt-0 !text-xl">{title}</h3>
              <p className="m-0">{text}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap sec">
        <div className="two">
          <div>
            <div className="gif-head">
              <Gif name="globe" />
              <h2>Where we work</h2>
            </div>
            <p className="lead">{company.address}</p>
            <ul className="tags" style={{ marginTop: 20 }}>
              {company.group.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Leadership and team</h2>
            {team.map((member) => (
              <div
                key={member.name}
                style={{ display: "grid", gridTemplateColumns: "104px 1fr", gap: 20, padding: "22px 0", borderTop: "1px solid var(--line)" }}
              >
                {member.photo ? (
                  <Image
                    src={member.photo}
                    alt={`${member.name}, ${member.role}`}
                    width={104}
                    height={104}
                    className="avatar"
                  />
                ) : (
                  <div
                    className="avatar"
                    aria-hidden="true"
                    style={{ width: 104, height: 104, display: "grid", placeItems: "center", fontSize: 32, fontWeight: 700, color: "var(--saffron-ink)" }}
                  >
                    {member.name.split(" ").map((w) => w[0]).join("")}
                  </div>
                )}
                <div>
                  <h3 style={{ marginBottom: 2 }}>{member.name}</h3>
                  <p style={{ color: "var(--saffron-ink)", fontWeight: 700, margin: "0 0 6px" }}>{member.role}</p>
                  {member.bio && <p style={{ color: "var(--mut)", marginBottom: 8 }}>{member.bio}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap sec" style={{ paddingTop: 0 }}>
        <h2>Recognition</h2>
        <ul className="facts">
          {awards.map((a) => (
            <li key={a.title} style={{ gridTemplateColumns: "200px 1fr" }}>
              <strong>
                {a.issuer}, {a.year}
              </strong>
              <span>
                <b style={{ color: "var(--ink)" }}>{a.title}.</b> {a.detail}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <Faq items={faqs} />

      <section className="band">
        <div className="wrap">
          <div>
            <h2>Work with us</h2>
            <p>Tell us about your business and we will reply within one working day.</p>
          </div>
          <Link className="btn white" href="/contact">
            Contact us
          </Link>
        </div>
      </section>
    </main>
  );
}
