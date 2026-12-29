import CtaStrip from "../components/CtaStrip";
import {
  ArrowRight,
  BarChart3,
  Code2,
  Layers,
  PenTool,
  Rocket,
  MessageSquare,
} from "lucide-react";
import Link from "next/link";
import { InView } from "../components/Anim";
import { ShoppingCart, Megaphone, MapPin } from "lucide-react";
import TechBackdrop from "../components/TechBackdrop";
import { BuildShowcase } from "../components/Fx";
import RevealWords from "../components/RevealWords";
import Reveal from "../components/Reveal";
import { processSteps, services } from "../lib/data";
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
  ["Which areas do you serve?", "We are based in the Chandigarh Tricity and serve businesses across India."],
  ["What services do you offer?", "Single-page, multi-page, industry and e-commerce websites, plus Instagram handling, SEO and digital marketing."],
  ["Will my website work on mobile phones?", "Yes. We design mobile-first, with click-to-call, WhatsApp and enquiry forms."],
  ["What happens after I send an enquiry?", "We reply within one working day, discuss your needs and send a written plan."],
];

const heroServices = [
  [Code2, ["Web", "Development"], "/services"],
  [ShoppingCart, ["E-commerce", "Solutions"], "/services/ecommerce-websites"],
  [Megaphone, ["Digital", "Marketing"], "/services/digital-marketing"],
  [Layers, ["Custom", "Software"], "/contact"],
];

export default function Home() {
  return (
    <main className="home">
      <div className="home-fold">
      <section className="home-ai">
        <img className="home-hero-img" src="/images/home-hero-team.jpg" alt="Two colleagues reviewing a home store website on a desktop screen and phone" width={1536} height={1024} fetchPriority="high" />
        <div className="wrap">
          <div className="hero-copy">
            <p className="hero-tag">Your digital technology partner</p>
            <h1>
              Website Design &amp; <br />Development <br />Company in <br />
              <span>Chandigarh</span>
            </h1>
            <p className="lead">
              Build a stronger online presence with custom websites, e-commerce solutions, software and digital marketing.
            </p>
            <div className="cta">
              <Link className="btn" href="/contact">
                Get a Free Quote <ArrowRight size={18} aria-hidden="true" />
              </Link>
              <Link className="btn ghost-dark" href="/services">
                Explore Services
              </Link>
            </div>
            <p className="hero-place">
              <MapPin size={17} aria-hidden="true" /> Based in Chandigarh Tricity. Serving businesses across India.
            </p>
          </div>
        </div>
      </section>

      <section className="svc-strip" aria-label="What we do">
        <ul>
          {heroServices.map(([Icon, lines, href]) => (
            <li key={href}>
              <Link href={href}>
                <Icon size={34} strokeWidth={2} aria-hidden="true" />
                <span>{lines.join(" ")}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      </div>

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
              <img className="expect-ico" src="/images/expect/plan.png" alt="" width={64} height={64} loading="lazy" />
              <strong>Written plan first</strong>
              <span>Every project starts with a free call and a plan with timeline and pricing.</span>
            </li>
            <li>
              <img className="expect-ico" src="/images/expect/phone.png" alt="" width={64} height={64} loading="lazy" />
              <strong>Built for phones</strong>
              <span>Mobile-first design with click-to-call, WhatsApp and enquiry forms.</span>
            </li>
            <li>
              <img className="expect-ico" src="/images/expect/google.png" alt="" width={64} height={64} loading="lazy" />
              <strong>Found on Google</strong>
              <span>Page titles, meta tags, sitemap and schema markup come with multi-page sites.</span>
            </li>
            <li>
              <img className="expect-ico" src="/images/expect/support.png" alt="" width={64} height={64} loading="lazy" />
              <strong>Support after launch</strong>
              <span>Go-live, training for your team and ongoing support.</span>
            </li>
          </ul>
          </InView>
        </div>
      </section>

      <section className="wrap sec faq" style={{ paddingTop: 0 }}>
        <div className="faq-center">
          <img className="faq-art" src="/images/faq-art.webp" alt="" width={900} height={900} loading="lazy" />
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


      <CtaStrip
        title="Ready to Grow Your Business Online?"
        text="Let’s discuss your next digital project."
      />
    </main>
  );
}
