import CtaStrip from "../../components/CtaStrip";
import { GraduationCap } from "lucide-react";
import CareerForm from "../../components/CareerForm";
import Faq from "../../components/Faq";
import Link from "next/link";
import { ArrowRight, Award, CalendarCheck, Check, Clock, Rocket } from "lucide-react";
import { CountUp } from "../../components/Anim";
import { company } from "../../lib/data";
import { careerRoles, hiringSteps, perks } from "../../lib/more-data";

export const metadata = {
  title: "Careers",
  description: "Open jobs at BizBein InfoTech in Zirakpur, Punjab: developers, marketers and more.",
};

const faqs = [
  ["Where is the team based?", "Our team works from Zirakpur, Punjab."],
  ["I am a student or fresh graduate. Can I apply?", "Our internship programme is the best way in for those starting out. See the Internships page."],
  ["Where can I ask about a role?", "Email info@bizbein.com with your resume and the role you are interested in."],
  ["What roles are open?", "The current roles are listed under Open positions on this page."],
  ["Can I apply if my role is not listed?", "Yes. Choose Other role in the form, or email your resume so we can keep it on file."],
  ["What should my application include?", "Your experience, main skills and a link to your work, such as a portfolio or GitHub."],
  ["How does the hiring process work?", "You apply, have a 20-minute screening call, complete a practical task and then have a final conversation."],
  ["What are the working hours?", "Core hours are 11 to 4, and you organise the rest."],
];

const perkIcons = [Rocket, Clock, CalendarCheck, Award];

export default function CareersPage() {
  return (
    <main className="careers">
      <section className="phero has-video" style={{ minHeight: "min(56.25vw, calc(100svh - 150px))" }}>
        <img className="bgvid" src="/images/careers-banner.jpg" alt="" width={1672} height={941} fetchPriority="high" style={{ objectPosition: "center 20%" }} />
        <div className="wrap">
          <h1 className="h1">Careers at BizBein</h1>
          <p className="lead" style={{ maxWidth: 460 }}>
            Join a small, friendly team in Zirakpur building websites and growing businesses online.
          </p>
          <div className="cta">
            <a className="btn" href="#openings">See open roles</a>
            <a className="btn ghost-dark" href="#enquiry">Send an enquiry</a>
            <Link className="btn ghost-dark" href="/life-at-bizbein">Life at BizBein</Link>
          </div>
        </div>
      </section>

      <section className="wrap sec" id="openings">
        <h2 className="dh"><span>
          Open positions <span className="count-pill"><CountUp value={String(careerRoles.length)} /></span></span>
        </h2>
        <ul className="m-0 grid list-none gap-4 p-0">
          {careerRoles.map((r) => (
            <li key={r.id} className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#d9ddea] p-6 shadow-[0_14px_30px_-20px_rgba(21,26,42,.35)] md:flex-row md:items-center">
              <div>
                <h3 className="!mb-1 !mt-0 !text-xl">{r.title}</h3>
                <p className="mb-3 mt-0">{r.summary}</p>
                <ul className="tags !m-0">
                  <li>{r.type}</li>
                  <li>{r.location}</li>
                  <li>{r.experience}</li>
                </ul>
              </div>
              <a
                className="btn shrink-0"
                href={`mailto:${company.email}?subject=${encodeURIComponent("Application: " + r.title)}`}
              >
                Apply <ArrowRight size={16} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
        <p style={{ marginTop: 24, color: "var(--mut)", textAlign: "center" }}>
          Do not see your role? Send your resume to <a className="textlink" href={`mailto:${company.email}`}>{company.email}</a> and we will keep it on file.
        </p>
      </section>

      <section className="wrap sec" id="enquiry" style={{ paddingTop: 0 }}>
        <h2 className="dh"><span>Career enquiry</span></h2>
        <div className="grid items-start gap-10 lg:grid-cols-[1fr_1.35fr]">
          <div>
            <h3 className="!mb-3 !mt-0 !text-3xl">Build your career with us</h3>
            <p className="lead !mt-0">
              Send us a few details about yourself. You can apply for an open role or choose
              &ldquo;Other role&rdquo; if yours is not listed.
            </p>

            <h4 className="mb-3 mt-8 text-lg font-bold">Open roles</h4>
            <ul className="m-0 flex list-none flex-col gap-2 p-0">
              {careerRoles.map((r) => (
                <li key={r.id} className="flex items-center gap-3 font-semibold text-[#1e263d]">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#f8b50e]">
                    <Check size={14} aria-hidden="true" />
                  </span>
                  {r.title}
                </li>
              ))}
            </ul>

            <h4 className="mb-2 mt-8 text-lg font-bold">What to include</h4>
            <p className="m-0">
              Your experience, the skills you use most and a link to your work, such as a portfolio or GitHub.
            </p>
            <p className="mb-0 mt-6">
              Prefer email? Write to{" "}
              <a className="textlink" href={`mailto:${company.email}`}>{company.email}</a>
            </p>
          </div>
          <CareerForm />
        </div>
      </section>

      <section className="wrap sec" style={{ paddingTop: 0 }}>
        <h2 className="dh"><span>Why work with us</span></h2>
        <ul className="m-0 grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map(([t, d], i) => {
            const Icon = perkIcons[i % perkIcons.length];
            return (
              <li key={t} className="rounded-2xl border border-[#d9ddea] shadow-[0_14px_30px_-20px_rgba(21,26,42,.35)] p-6 text-center">
                <span className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-[#f8b50e] text-[#1e263d]">
                  <Icon size={22} aria-hidden="true" />
                </span>
                <h3 className="!mb-2 !mt-0 !text-lg">{t}</h3>
                <p className="m-0">{d}</p>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="wrap sec" style={{ paddingTop: 0 }}>
        <div className="rounded-3xl bg-[#1e263d] p-6 sm:p-10">
          <h2 className="!mb-8 !mt-0 text-center !text-white">How we hire</h2>
          <ol className="m-0 grid list-none gap-8 p-0 sm:grid-cols-2 lg:grid-cols-4">
            {hiringSteps.map(([n, t, d]) => (
              <li key={n} className="border-t-4 border-[#f8b50e] pt-4">
                <b className="text-2xl text-[#f8b50e]">{n}</b>
                <h3 className="!mb-2 !mt-1 !text-lg !text-white">{t}</h3>
                <p className="m-0 !text-white">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Faq items={faqs} />

      <CtaStrip
        title="Starting Out in Your Career?"
        text="Our internship programme is the best way into the team."
        href="/internships"
        label="View Internships"
        href2="/about"
        label2="About Us"
      />
    </main>
  );
}
