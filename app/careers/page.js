import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CountUp, InView } from "../../components/Anim";
import { company } from "../../lib/data";
import { careerRoles, hiringSteps, perks } from "../../lib/more-data";

export const metadata = {
  title: "Careers",
  description: "Open jobs at BizBein Innovations in Zirakpur, Punjab: developers, marketers and more.",
};

export default function CareersPage() {
  return (
    <main>
      <section className="phero">
        <div className="wrap">
          <h1 className="h1">Careers at BizBein</h1>
          <p className="lead">
            Join a small, friendly team in Zirakpur building websites and growing businesses online.
          </p>
          <div className="cta">
            <a className="btn" href="#openings">See open roles</a>
            <Link className="btn ghost" href="/life-at-bizbein">Life at BizBein</Link>
          </div>
        </div>
      </section>

      <section className="wrap sec" id="openings">
        <h2>
          Open positions <span className="count-pill"><CountUp value={String(careerRoles.length)} /></span>
        </h2>
        <div className="index-group" style={{ gridTemplateColumns: "1fr", padding: "8px 0 0" }}>
          <InView>
            {careerRoles.map((r) => (
              <div className="index-row" key={r.id}>
                <div>
                  <h4>{r.title}</h4>
                  <p>{r.summary}</p>
                  <ul className="tags" style={{ marginTop: 12 }}>
                    <li>{r.type}</li>
                    <li>{r.location}</li>
                    <li>{r.experience}</li>
                  </ul>
                </div>
                <a
                  className="btn sm"
                  href={`mailto:${company.email}?subject=${encodeURIComponent("Application: " + r.title)}`}
                >
                  Apply <ArrowRight size={16} aria-hidden="true" />
                </a>
              </div>
            ))}
          </InView>
        </div>
        <p style={{ marginTop: 24, color: "var(--mut)" }}>
          Do not see your role? Send your resume to <a className="textlink" href={`mailto:${company.email}`}>{company.email}</a> and we will keep it on file.
        </p>
      </section>

      <section className="wrap sec" style={{ paddingTop: 0 }}>
        <h2>Why work with us</h2>
        <InView as="ul" className="facts">
          {perks.map(([t, d]) => (
            <li key={t}><strong>{t}</strong><span>{d}</span></li>
          ))}
        </InView>
      </section>

      <section className="wrap sec" style={{ paddingTop: 0 }}>
        <h2>How we hire</h2>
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
