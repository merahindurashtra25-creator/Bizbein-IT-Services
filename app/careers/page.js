import Faq from "../../components/Faq";
import { Network } from "../../components/Fx";
import Link from "next/link";
import MascotWidget from "../../components/MascotWidget";
import { ArrowRight } from "lucide-react";
import { CountUp, InView } from "../../components/Anim";
import { company } from "../../lib/data";
import { careerRoles, hiringSteps, perks } from "../../lib/more-data";

export const metadata = {
  title: "Careers",
  description: "Open jobs at BizBein Technologies in Zirakpur, Punjab: developers, marketers and more.",
};

const faqs = [
  ["Where is the team based?", "Our team works from Zirakpur, Punjab."],
  ["I am a student or fresh graduate. Can I apply?", "Our internship programme is the best way in for those starting out. See the Internships page."],
  ["Where can I ask about a role?", "Email info@bizbein.com with your resume and the role you are interested in."],
];

export default function CareersPage() {
  return (
    <main className="careers">
      <section className="phero">
        <Network />
        <div className="wrap career-hero">
          <div>
          <h1 className="h1 dh"><span>Careers at BizBein</span></h1>
          <p className="lead">
            Join a small, friendly team in Zirakpur building websites and growing businesses online.
          </p>
          <div className="cta">
            <a className="btn" href="#openings">See open roles</a>
            <Link className="btn ghost" href="/life-at-bizbein">Life at BizBein</Link>
          </div>
          </div>
          <MascotWidget />
        </div>
      </section>

      <section className="wrap sec" id="openings">
        <h2 className="dh"><span>
          Open positions <span className="count-pill"><CountUp value={String(careerRoles.length)} /></span></span>
        </h2>
        <InView className="jobs">
          {careerRoles.map((r) => (
            <article className="job" key={r.id}>
              <h3>{r.title}</h3>
              <p>{r.summary}</p>
              <ul className="tags">
                <li>{r.type}</li>
                <li>{r.location}</li>
                <li>{r.experience}</li>
              </ul>
              <a
                className="btn sm"
                href={`mailto:${company.email}?subject=${encodeURIComponent("Application: " + r.title)}`}
              >
                Apply <ArrowRight size={16} aria-hidden="true" />
              </a>
            </article>
          ))}
        </InView>
        <p style={{ marginTop: 24, color: "var(--mut)", textAlign: "center" }}>
          Do not see your role? Send your resume to <a className="textlink" href={`mailto:${company.email}`}>{company.email}</a> and we will keep it on file.
        </p>
      </section>

      <section className="wrap sec" style={{ paddingTop: 0 }}>
        <h2 className="dh"><span>Why work with us</span></h2>
        <InView as="ul" className="facts">
          {perks.map(([t, d]) => (
            <li key={t}><strong>{t}</strong><span>{d}</span></li>
          ))}
        </InView>
      </section>

      <section className="wrap sec" style={{ paddingTop: 0 }}>
        <h2 className="dh"><span>How we hire</span></h2>
        <InView className="steps">
          {hiringSteps.map(([n, t, d]) => (
            <div className="step" key={n}>
              <b>{n}</b>
              <h3>{t}</h3>
              <p>{d}</p>
            </div>
          ))}
        </InView>
      </section>

      <Faq items={faqs} />

      <section className="band">
        <div className="wrap">
          <div>
            <h2>Starting out?</h2>
            <p>Our internship programme is the best way into the team.</p>
          </div>
          <Link className="btn white" href="/internships">View internships</Link>
        </div>
      </section>
    </main>
  );
}
