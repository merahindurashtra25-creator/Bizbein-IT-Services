import CtaStrip from "../../components/CtaStrip";
import Faq from "../../components/Faq";
import { Network } from "../../components/Fx";
import Link from "next/link";
import { InView } from "../../components/Anim";
import { Check } from "lucide-react";
import { company } from "../../lib/data";
import { internshipBenefits, internshipTracks } from "../../lib/more-data";

export const metadata = {
  title: "Internships",
  description: "Web development, digital marketing and design internships at BizBein InfoTech, Zirakpur.",
};

const faqs = [
  ["Who can apply?", "Final-year students and fresh graduates."],
  ["How do I apply?", "Email your resume, college name and a link to any work to info@bizbein.com, with the track you want in the subject line."],
  ["What happens after I apply?", "We will call you for a short interview and a small task."],
  ["Will I work on real projects?", "Yes. Interns work on live client projects with a mentor."],
  ["Which internship tracks are there?", "Web development, digital marketing and UI/UX design."],
  ["How long is an internship?", "3 or 6 months for web development, and 3 months for the other tracks."],
  ["Is the internship on-site?", "Web development and digital marketing are on-site in Zirakpur. UI/UX design is hybrid."],
  ["Is there a stipend?", "A stipend is based on your track and performance."],
  ["Will I get a certificate?", "Yes, on completion. Strong performers can also get a letter of recommendation."],
  ["Can an internship lead to a job?", "The best interns may receive a pre-placement offer."],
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
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="rounded-3xl border border-[#d9ddea] shadow-[0_14px_30px_-20px_rgba(21,26,42,.35)] p-6 sm:p-8">
            <h2 className="!mb-6 !mt-0">What you get</h2>
            <ul className="m-0 grid list-none gap-4 p-0">
              {internshipBenefits.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#f8b50e] text-[#1e263d]">
                    <Check size={16} strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-3xl bg-[#1e263d] p-6 sm:p-8">
            <h2 className="!mb-6 !mt-0 !text-white">How to apply</h2>
            <ol className="m-0 grid list-none gap-5 p-0">
              {[
                <>Email your resume, college name and a link to any work to <a className="font-bold !text-[#f8b50e] underline" href={`mailto:${company.email}`}>{company.email}</a>.</>,
                "Mention the track you want in the subject line.",
                "We will call you for a short interview and a small task.",
              ].map((step, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#f8b50e] font-bold text-[#1e263d]">{i + 1}</span>
                  <span className="!text-white">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <Faq items={faqs} />

      <CtaStrip
        title="Follow BizBein on LinkedIn"
        text="See what our team and interns are working on."
        href={company.linkedin}
        label="Follow us"
        href2="/careers"
        label2="View careers"
      />
    </main>
  );
}
