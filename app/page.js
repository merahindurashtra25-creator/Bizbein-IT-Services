import {
  FileCheck2,
  HeartHandshake,
  Search,
  Smartphone,
  ArrowRight,
  BarChart3,
  Code2,
  Layers,
  PenTool,
  Rocket,
  MessageSquare,
} from "lucide-react";
import Link from "next/link";
import { CountUp, InView } from "../components/Anim";
import { Handshake, Building2, LayoutGrid } from "lucide-react";
import TechBackdrop from "../components/TechBackdrop";
import { BuildShowcase } from "../components/Fx";
import RevealWords from "../components/RevealWords";
import Reveal from "../components/Reveal";
import { processSteps, services, stats } from "../lib/data";
import { serviceIcons } from "../lib/icons";
import WorkShowcase from "../components/WorkShowcase";

const offerVisuals = {
  websites: {
    image: "/images/services/single-page-websites.jpg",
    Icon: Code2,
    accent: "#6776a9",
    softBg: "#f3f0e9",
    pillBg: "#f3f0e9",
    pillText: "#58689d",
  },
  industry: {
    image: "/images/services/real-estate-websites.jpg",
    Icon: Layers,
    accent: "#7583b2",
    softBg: "#faf8f3",
    pillBg: "#f3f0e9",
    pillText: "#5d6ea4",
  },
  marketing: {
    image: "/images/services/digital-marketing.jpg",
    Icon: BarChart3,
    accent: "#222a45",
    softBg: "#f0fdfa",
    pillBg: "#ccfbf1",
    pillText: "#1d243c",
  },
};

const stepIcons = [MessageSquare, PenTool, Code2, Rocket];

const tools = [...new Set(services.flatMap((s) => s.stack))];
const industries = services.filter((s) => s.category === "industry");

const faqs = [
  [
    "How long does a website take?",
    "A single-page website takes about 3–7 days. A multi-page business website takes 2–4 weeks, and e-commerce stores take 4–8 weeks. Real estate and school or university sites usually take 3–6 weeks.",
  ],
  [
    "Should I choose a single-page or a multi-page website?",
    "Choose a single page to launch fast when you offer one or two things. Choose a multi-page site when you want to rank on Google for several services or need space for detailed content. You can start with one page and grow into a full site later.",
  ],
  [
    "Can my team update the website without a developer?",
    "Yes. Multi-page websites include an admin panel or CMS, and school and university sites include notice, circular and event sections that staff can update themselves.",
  ],
  [
    "Do you also handle marketing after the website is live?",
    "Yes. Instagram handling, SEO and digital marketing run monthly. You get a report each month covering reach, rankings or leads, depending on the service.",
  ],
  [
    "How do I get a price?",
    "Tell us what you need through the contact form. Every project starts with a free call and a written plan with timeline and pricing. We reply within one working day.",
  ],
];

// Same order as `stats` in lib/data.js
const statIcons = [Rocket, Handshake, Building2, LayoutGrid];

export default function Home() {
  return (
    <main className="home">
      <section className="home-ai">
        <img className="home-hero-img" src="/images/home-hero-banner.jpg" alt="Two colleagues reviewing a home store website on a desktop screen and phone" width={1671} height={672} fetchPriority="high" />
        <div className="wrap">
          <div className="hero-copy">
            <h1>{"Website design & development company in Chandigarh.".split(" ").map((w, i) => (
                <span key={i}><span className="fx-word" style={{ "--i": i }}>{w}</span>{" "}</span>
              ))}</h1>
            <p className="lead">
              Website designing, web development and e-commerce development for hospitality, real estate,
              retail and schools, plus digital marketing, SEO and Instagram handling.
              Based in Chandigarh, serving clients across India.
            </p>
            <div className="cta">
              <Link className="btn" href="/contact">
                Get a free quote <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link className="btn ghost-dark" href="/services">
                See all services
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="proof" aria-label="Company statistics">
        <div className="wrap">
          {stats.map(([num, label], i) => {
            const Icon = statIcons[i % statIcons.length];
            return (
              <div key={label}>
                <Icon className="proof-ico" size={24} strokeWidth={1.8} aria-hidden="true" />
                <b>
                  <CountUp value={num} />
                </b>
                <span>{label}</span>
              </div>
            );
          })}
        </div>
      </section>

      <section className="wrap sec home-about">
        <div>
          <h2>Modern, user-friendly website designs that bring enquiries</h2>
          <p className="lead">BizBein InfoTech is a Chandigarh team for custom website design, web development and digital marketing, serving businesses across India. You get one team from the first call to launch and support.</p>
          <Link className="btn" href="/about">About us</Link>
        </div>
        <div className="dev-slider story-slider">
          <div className="dev-track">
            {[
              [1, "A shop owner worried that sales are limited to local customers"],
              [2, "The shop owner searching online for an e-commerce website for his shop"],
              [3, "A BizBein team member showing the shop owner his custom e-commerce website"],
              [4, "The shop owner celebrating online sales from customers across India"],
              [1, ""],
            ].map(([n, alt], i) => (
              <div className="dev-slide" key={i} aria-hidden={alt ? undefined : true}>
                <img src={`/images/story-${n}.jpg`} alt={alt} width="1200" height="800" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="svc-section" id="services">
        <TechBackdrop variant="light" />
        <div className="wrap sec" style={{ position: "relative", zIndex: 1 }}>
          <div className="shead">
            <h2 className="dh"><span><RevealWords text="The digital solutions we provide" /></span></h2>
            <Reveal direction="right" delay={0.5}>
              <p className="lead">
              One team for your website and the marketing that fills it with visitors. Pick a custom website, add e-commerce development or an industry-specific build, or hand us your Instagram, SEO
              and ads. Each service page lists what is included.
            </p>
            </Reveal>
          </div>
        </div>
        <div className="wrap svc-rows">
            {services.map((s) => {
                const vis = offerVisuals[s.category] || offerVisuals.websites;
                const SvcIcon = serviceIcons[s.slug] || vis.Icon;
                const demo = s.demoUrl === "/demo/fitness" ? null : s.demoUrl;
                return (
                  <div key={s.slug} className="svc-card">
                    <div className="svc-thumb">
                      <img src={`/images/services/${s.slug}.jpg`} alt={s.title} />
                      <span className="svc-thumb-badge"><SvcIcon size={18} aria-hidden="true" /></span>
                    </div>
                    <div className="svc-card-body">
                      <h4>{s.title}</h4>
                      <p>{s.summary}</p>
                      <div className="svc-card-foot">
                        {demo && (
                          <a className="svc-demo" href={demo} target="_blank" rel="noopener noreferrer">Demo</a>
                        )}
                        <Link className="svc-more" href={`/services/${s.slug}`} aria-label={`View ${s.title}`}>
                          <ArrowRight size={18} aria-hidden="true" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
            })}
        </div>
      </section>


      <WorkShowcase />

      <BuildShowcase />


      <section className="wrap sec">
        <div className="proc-head">
          <h2 className="dh"><span>How our team works</span></h2>
          <p className="lead">Four steps, with updates along the way.</p>
        </div>
        <InView as="ol" className="proc">
          {processSteps.map(([num, title, desc], idx) => {
            const StepIcon = stepIcons[idx] || Code2;
            return (
              <li className="proc-step" key={num} style={{ "--i": idx }}>
                <span className="proc-icon">
                  <StepIcon size={28} aria-hidden="true" />
                </span>
                <div className="proc-card">
                  <b>Step {Number(num)}</b>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                </div>
              </li>
            );
          })}
        </InView>
      </section>

      <section className="wrap sec" style={{ paddingTop: 0 }}>
        <div className="expect-center">
          <div>
            <h2 className="dh"><span>What you can expect from us</span></h2>
            <p className="lead">Clear plans, plain language and a team you can call.</p>
          </div>
          <InView className="facts-wrap"><ul className="facts with-gifs">
            <li>
              <span className="emo" aria-hidden="true"><FileCheck2 size={30} /></span>
              <strong>Written plan first</strong>
              <span>Every project starts with a free call and a plan with timeline and pricing.</span>
            </li>
            <li>
              <span className="emo" aria-hidden="true"><Smartphone size={30} /></span>
              <strong>Built for phones</strong>
              <span>Mobile-first design with click-to-call, WhatsApp and enquiry forms.</span>
            </li>
            <li>
              <span className="emo" aria-hidden="true"><Search size={30} /></span>
              <strong>Found on Google</strong>
              <span>Page titles, meta tags, sitemap and schema markup come with multi-page sites.</span>
            </li>
            <li>
              <span className="emo" aria-hidden="true"><HeartHandshake size={30} /></span>
              <strong>Support after launch</strong>
              <span>Go-live, training for your team and ongoing support.</span>
            </li>
          </ul>
          </InView>
        </div>
      </section>

      <section className="wrap sec faq" style={{ paddingTop: 0 }}>
        <div className="faq-center">
          <div className="faq-head">
            <h2 className="dh"><span>Questions we hear first</span></h2>
            <p className="lead">
              Something missing?{" "}
              <Link href="/contact" className="textlink">
                Ask us directly
              </Link>
            </p>
          </div>
          <div>
            {faqs.map(([q, a]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>


      <section className="wrap hidden !pt-8 !pb-16 md:block">
        <Link href="/contact" className="mx-auto block max-w-[900px] transition-transform hover:-translate-y-1 motion-reduce:transform-none">
          <img
            src="/images/cta-banner.webp"
            alt="Ready to grow your business online? Website development, digital marketing and business growth. Tell us what you need and we will send a clear plan and quote. Get a free consultation."
            width="1771"
            height="367"
            loading="lazy"
            className="block h-auto w-full rounded-[24px]"
          />
        </Link>
      </section>

      <section className="band md:!hidden">
        <div className="wrap">
          <div>
            <h2 className="dh"><span>Ready to grow your business online?</span></h2>
            <p>Tell us what you need and we will send a clear plan and quote.</p>
          </div>
          <Link className="btn white" href="/contact">
            Get a free consultation <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </main>
  );
}
