import {
  ArrowRight,
  BarChart3,
  ChevronRight,
  Code2,
  Layers,
  MessageSquare,
  PenTool,
  Rocket,
} from "lucide-react";
import Link from "next/link";
import { CountUp, InView } from "../components/Anim";
import BgVideo from "../components/BgVideo";
import TechBackdrop from "../components/TechBackdrop";
import { BuildShowcase, Network } from "../components/Fx";
import QuickQuote from "../components/QuickQuote";
import RevealWords from "../components/RevealWords";
import Reveal from "../components/Reveal";
import Gif from "../components/Gif";
import { blogPosts, processSteps, serviceCategories, services, stats } from "../lib/data";
import { serviceIcons } from "../lib/icons";

const offerVisuals = {
  websites: {
    image: "/images/services/single-page-websites.jpg",
    Icon: Code2,
    accent: "#2563eb",
    softBg: "#eff6ff",
    pillBg: "#dbeafe",
    pillText: "#1d4ed8",
  },
  industry: {
    image: "/images/services/real-estate-websites.jpg",
    Icon: Layers,
    accent: "#7c3aed",
    softBg: "#f5f3ff",
    pillBg: "#ede9fe",
    pillText: "#6d28d9",
  },
  marketing: {
    image: "/images/services/digital-marketing.jpg",
    Icon: BarChart3,
    accent: "#0d9488",
    softBg: "#f0fdfa",
    pillBg: "#ccfbf1",
    pillText: "#0f766e",
  },
};

const stepIcons = [MessageSquare, PenTool, Code2, Rocket];
const blogImages = [
  "/images/projects/ecommerce.jpg",
  "/images/projects/booking.jpg",
  "/images/projects/ai-analytics.jpg",
];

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

export default function Home() {
  return (
    <main className="home">
      <section className="hero has-video">
        <BgVideo name="home-developer" hd />
        <div className="wrap">
          <div className="hero-copy">
            <h1>
              {"Websites & digital marketing that grow your business.".split(" ").map((w, i) => (
                <span key={i}><span className="fx-word" style={{ "--i": i }}>{w}</span>{" "}</span>
              ))}
            </h1>
            <p className="lead">
              Single-page and multi-page websites for restaurants, hotels, real estate,
              e-commerce and schools, plus Instagram handling, SEO and digital marketing.
              Based in Zirakpur, serving clients across India.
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
          {stats.map(([num, label]) => (
            <div key={label}>
              <b>
                <CountUp value={num} />
              </b>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <BuildShowcase />

      <QuickQuote />

      <section className="offer-band" aria-labelledby="offer-title">
        <TechBackdrop variant="light" />
        <div className="wrap sec offer">
          <div className="offer-intro">
            <span className="eyebrow">Transparent timelines</span>
            <h2 id="offer-title">What we build, and how fast</h2>
            <p className="sub">Typical delivery time for each service, with a clear plan before we start.</p>
          </div>
          <div className="offer-grid">
            {serviceCategories.map((cat) => {
              const vis = offerVisuals[cat.id] || offerVisuals.websites;
              const CatIcon = vis.Icon;
              return (
                <div
                  className="offer-card"
                  key={cat.id}
                  style={{
                    "--offer-accent": vis.accent,
                    "--offer-soft": vis.softBg,
                    "--offer-pill-bg": vis.pillBg,
                    "--offer-pill-text": vis.pillText,
                  }}
                >
                  <div className="offer-media">
                    <img src={vis.image} alt={cat.title} loading="lazy" />
                    <div className="offer-media-scrim" />
                    <span className="offer-icon-badge">
                      <CatIcon size={20} aria-hidden="true" />
                    </span>
                  </div>
                  <div className="offer-body">
                    <h3>{cat.title}</h3>
                    <p className="offer-blurb">{cat.blurb}</p>
                    <ul>
                      {services
                        .filter((s) => s.category === cat.id)
                        .map((s) => {
                          const SvcIcon = serviceIcons[s.slug] || CatIcon;
                          return (
                            <li key={s.slug}>
                              <Link href={`/services/${s.slug}`}>
                                <span className="offer-row-left">
                                  <SvcIcon size={16} aria-hidden="true" />
                                  <span>{s.title.replace(/ \(.*\)/, "")}</span>
                                </span>
                                <span className="offer-row-right">
                                  <b>{s.timeline.replace(/ \(.*\)/, "")}</b>
                                  <ChevronRight size={14} aria-hidden="true" />
                                </span>
                              </Link>
                            </li>
                          );
                        })}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <div className="marquee" aria-label="Tools and features we work with">
        <div className="track">
          {[0, 1].map((k) => (
            <ul key={k} aria-hidden={k === 1 ? "true" : undefined}>
              {tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          ))}
        </div>
      </div>

      <section className="svc-section" id="services">
        <TechBackdrop variant="light" />
        <div className="wrap sec" style={{ position: "relative", zIndex: 1 }}>
          <div className="shead">
            <h2><RevealWords text="One team for your website and the marketing that fills it with visitors." /></h2>
            <Reveal direction="right" delay={0.5}>
              <p className="lead">
              Pick a website, add an industry-specific build, or hand us your Instagram, SEO
              and ads. Each service page lists what is included.
            </p>
            </Reveal>
          </div>
          {serviceCategories.map((cat) => {
            const list = services.filter((s) => s.category === cat.id);
            const vis = offerVisuals[cat.id] || offerVisuals.websites;
            return (
              <div className="svc-group" key={cat.id}>
                <div className="svc-head">
                  <div className="gif-head">
                    {cat.id === "websites" && <Gif name="desktop" size={48} />}
                    <h3>{cat.title}</h3>
                  </div>
                  <p>{cat.blurb}</p>
                </div>
                <InView className={`svc-grid cols-${list.length === 3 ? 3 : 2}`}>
                  {list.map((s) => {
                    const SvcIcon = serviceIcons[s.slug] || vis.Icon;
                    return (
                      <Link key={s.slug} href={`/services/${s.slug}`} className="svc-card">
                        <div className="svc-thumb">
                          <img src={`/images/services/${s.slug}.jpg`} alt={s.title} loading="lazy" />
                          <span className="svc-thumb-badge" style={{ color: vis.accent }}>
                            <SvcIcon size={18} aria-hidden="true" />
                          </span>
                        </div>
                        <div className="svc-card-body">
                          <h4>{s.title}</h4>
                          <p>{s.summary}</p>
                          <div className="svc-card-foot">
                            <span className="time">{s.timeline.replace(/ \(.*\)/, "")}</span>
                            <ArrowRight size={18} aria-hidden="true" />
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </InView>
              </div>
            );
          })}
        </div>
      </section>

      <section className="dark sec" style={{ position: "relative", overflow: "hidden" }}>
        <TechBackdrop variant="dark" />
        <div className="wrap" style={{ position: "relative", zIndex: 1 }}>
          <div className="shead">
            <div className="gif-head">
              <Gif name="api" size={72} />
              <h2>Websites with the features your industry actually uses.</h2>
            </div>
            <p className="lead">
              A restaurant needs a menu and bookings. A school needs admissions and notices.
              We build each site around those jobs.
            </p>
          </div>
          <InView className="ind-list">
            {industries.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="ind-card">
                <div className="ind-card-media">
                  <img src={`/images/services/${s.slug}.jpg`} alt={s.title} loading="lazy" />
                </div>
                <div className="ind-card-body">
                  <div>
                    <strong>{s.title.replace(" Websites", "")}</strong>
                    <span>{s.stack.slice(0, 2).join(" • ")}</span>
                  </div>
                  <ArrowRight size={18} aria-hidden="true" />
                </div>
              </Link>
            ))}
          </InView>
        </div>
      </section>

      <section className="wrap sec">
        <div className="proc-head">
          <h2>How a project runs</h2>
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
        <div className="two">
          <div>
            <h2>What you can expect from us</h2>
            <p className="lead">Clear plans, plain language and a team you can call.</p>
            <div className="expect-visual">
              <img
                src="/images/projects/ai-analytics.jpg"
                alt="BizTech web engineering and analytics studio"
                loading="lazy"
              />
              <div className="expect-visual-badge">
                <b>Built in Zirakpur</b>
                <span>Serving businesses across India</span>
              </div>
            </div>
          </div>
          <InView className="facts-wrap"><ul className="facts with-gifs">
            <li>
              <Gif name="policy" />
              <strong>Written plan first</strong>
              <span>Every project starts with a free call and a plan with timeline and pricing.</span>
            </li>
            <li>
              <Gif name="wifi" />
              <strong>Built for phones</strong>
              <span>Mobile-first design with click-to-call, WhatsApp and enquiry forms.</span>
            </li>
            <li>
              <Gif name="spider" />
              <strong>Found on Google</strong>
              <span>Page titles, meta tags, sitemap and schema markup come with multi-page sites.</span>
            </li>
            <li>
              <Gif name="heart" />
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
            <h2>Questions we hear first</h2>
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

      <section className="wrap sec" style={{ paddingTop: 0 }}>
        <div className="row" style={{ alignItems: "end", marginBottom: 32, flexWrap: "wrap" }}>
          <h2 style={{ margin: 0 }}>From the blog</h2>
          <Link href="/blog" className="textlink">
            All articles <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <InView className="posts">
          {blogPosts.map((post, i) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="post">
              <div className="post-media">
                <img
                  src={blogImages[i % blogImages.length]}
                  alt={post.title}
                  loading="lazy"
                />
              </div>
              <div className="post-body">
                <small>
                  {post.category}, {post.readTime}
                </small>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </InView>
      </section>

      <section className="band">
        <Network />
        <div className="wrap">
          <div>
            <h2>Ready to get your business online?</h2>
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
