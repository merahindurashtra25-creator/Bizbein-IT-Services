import Faq from "../../components/Faq";
import { Network } from "../../components/Fx";
import Link from "next/link";
import { InView } from "../../components/Anim";
import { company } from "../../lib/data";
import { internshipBenefits, internshipTracks } from "../../lib/more-data";

export const metadata = {
  title: "Internships",
  description: "Web development, digital marketing and design internships at BizBein Technologies, Zirakpur.",
};

const faqs = [
  ["Who can apply?", "Final-year students and fresh graduates."],
  ["How do I apply?", "Email your resume, college name and a link to any work to info@bizbein.com, with the track you want in the subject line."],
  ["What happens after I apply?", "We will call you for a short interview and a small task."],
  ["Will I work on real projects?", "Yes. Interns work on live client projects with a mentor."],
];

export default function InternshipsPage() {
  return (
    <main className="styled">
      <section className="phero">
        <Network />
        <div className="wrap career-hero">
          <h1 className="h1 dh"><span>Internships</span></h1>
          <p className="lead">
            Work on live client projects with a mentor. Open to final-year students and fresh graduates.
          </p>
          <div className="cta">
            <a
              className="btn"
              href={`mailto:${company.email}?subject=${encodeURIComponent("Internship application")}`}
            >
              Apply by email
            </a>
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <h2 className="dh"><span>Internship tracks</span></h2>
        <InView className="grid3">
          {internshipTracks.map((t) => (
            <div className="card" key={t.title}>
              <small>{t.duration}, {t.mode}</small>
              <h3 style={{ marginTop: 6 }}>{t.title}</h3>
              <p>{t.detail}</p>
              <ul className="tags">
                {t.skills.map((s) => <li key={s}>{s}</li>)}
              </ul>
            </div>
          ))}
        </InView>
      </section>

      <section className="wrap sec" style={{ paddingTop: 0 }}>
        <div className="two">
          <div>
            <h2 className="dh"><span>What you get</span></h2>
            <InView as="ul" className="list-clean">
              {internshipBenefits.map((b) => <li key={b}>{b}</li>)}
            </InView>
          </div>
          <div>
            <h2 className="dh"><span>How to apply</span></h2>
            <ol className="list-clean">
              <li>Email your resume, college name and a link to any work to {company.email}.</li>
              <li>Mention the track you want in the subject line.</li>
              <li>We will call you for a short interview and a small task.</li>
            </ol>
          </div>
        </div>
      </section>

      <Faq items={faqs} />

      <section className="band">
        <div className="wrap">
          <div>
            <h2>Want a full-time role?</h2>
            <p>Many of our team started as interns.</p>
          </div>
          <Link className="btn white" href="/careers">View careers</Link>
        </div>
      </section>
    </main>
  );
}
