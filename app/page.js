import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { CountUp, InView } from "../components/Anim";
import BgVideo from "../components/BgVideo";
import { blogPosts, processSteps, serviceCategories, services, stats } from "../lib/data";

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
            <h1>Websites &amp; digital marketing that grow your business.</h1>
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

      <section className="wrap sec offer" aria-labelledby="offer-title">
        <h2 id="offer-title">What we build, and how fast</h2>
        <p className="sub">Typical delivery time for each service.</p>
        <div className="offer-grid">
          {serviceCategories.map((cat) => (
            <div className="offer-card" key={cat.id}>
              <h3>{cat.title}</h3>
              <ul>
                {services
                  .filter((s) => s.category === cat.id)
                  .map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`}>
                        <span>{s.title.replace(/ \(.*\)/, "")}</span>
                        <b>{s.timeline.replace(/ \(.*\)/, "")}</b>
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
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

      <section className="wrap sec" id="services">
        <div className="shead">
          <h2>One team for your website and the marketing that fills it with visitors.</h2>
          <p className="lead">
            Pick a website, add an industry-specific build, or hand us your Instagram, SEO
            and ads. Each service page lists what is included.
          </p>
        </div>
        {serviceCategories.map((cat) => {
          const list = services.filter((s) => s.category === cat.id);
          return (
            <div className="svc-group" key={cat.id}>
              <div className="svc-head">
                <h3>{cat.title}</h3>
                <p>{cat.blurb}</p>
              </div>
              <InView className={`svc-grid cols-${list.length === 3 ? 3 : 2}`}>
                {list.map((s) => (
                  <Link key={s.slug} href={`/services/${s.slug}`} className="svc-card">
                    <h4>{s.title}</h4>
                    <p>{s.summary}</p>
                    <div>
                      <span className="time">{s.timeline.replace(/ \(.*\)/, "")}</span>
                      <ArrowRight size={18} aria-hidden="true" />
                    </div>
                  </Link>
                ))}
              </InView>
            </div>
          );
        })}
      </section>

      <section className="dark sec">
        <div className="wrap">
          <div className="shead">
            <h2>Websites with the features your industry actually uses.</h2>
            <p className="lead">
              A restaurant needs a menu and bookings. A school needs admissions and notices.
              We build each site around those jobs.
            </p>
          </div>
          <InView className="ind-list">
            {industries.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`}>
                <div>
                  {s.title.replace(" Websites", "")}
                  <span>{s.stack.slice(0, 2).join(", ")}</span>
                </div>
                <ArrowRight size={18} aria-hidden="true" />
              </Link>
            ))}
          </InView>
        </div>
      </section>

      <section className="wrap sec">
        <div className="shead">
          <h2>How a project runs</h2>
          <p className="lead">Four steps, with updates along the way.</p>
        </div>
        <InView className="steps">
          {processSteps.map(([num, title, desc]) => (
            <div className="step" key={num}>
              <b>Step {Number(num)}</b>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </InView>
      </section>

      <section className="wrap sec" style={{ paddingTop: 0 }}>
        <div className="two">
          <div>
            <h2>What you can expect from us</h2>
            <p className="lead">Clear plans, plain language and a team you can call.</p>
          </div>
          <InView className="facts-wrap"><ul className="facts">
            <li>
              <strong>Written plan first</strong>
              <span>Every project starts with a free call and a plan with timeline and pricing.</span>
            </li>
            <li>
              <strong>Built for phones</strong>
              <span>Mobile-first design with click-to-call, WhatsApp and enquiry forms.</span>
            </li>
            <li>
              <strong>Found on Google</strong>
              <span>Page titles, meta tags, sitemap and schema markup come with multi-page sites.</span>
            </li>
            <li>
              <strong>Support after launch</strong>
              <span>Go-live, training for your team and ongoing support.</span>
            </li>
          </ul>
          </InView>
        </div>
      </section>

      <section className="wrap sec faq" style={{ paddingTop: 0 }}>
        <div className="two">
          <div>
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
          {blogPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="post">
              <small>
                {post.category}, {post.readTime}
              </small>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </Link>
          ))}
        </InView>
      </section>

      <section className="band">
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
