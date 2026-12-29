import CtaStrip from "../../components/CtaStrip";
import Faq from "../../components/Faq";
import { Network } from "../../components/Fx";
import Image from "next/image";
import Link from "next/link";
import { InView } from "../../components/Anim";
import { lifeDay, lifeMoments, lifeValues } from "../../lib/more-data";

export const metadata = {
  title: "Life at BizBein",
  description: "What it is like to work at BizBein InfoTech in Zirakpur: culture, values and a typical day.",
};

const faqs = [
  ["Where is the office?", "On VIP Road, Zirakpur, Punjab."],
  ["How can I join the team?", "Check the Careers page for jobs and the Internships page for internships."],
  ["What are the working hours?", "Core hours are 11 to 4, and you organise the rest."],
  ["What does a typical day look like?", "A short stand-up, focus time, lunch together, afternoon reviews and a wrap-up."],
  ["How does the team learn?", "A short Friday session with a demo, a tool or a talk."],
  ["Which festivals do you celebrate?", "Diwali, Lohri and Baisakhi are celebrated together at the office."],
  ["Are there team outings?", "Yes, a day out every quarter."],
  ["Is there a learning budget?", "Courses and certifications that help your role are reimbursed."],
];

export default function LifePage() {
  return (
    <main>
      <section className="phero">
        <Network />
        <div className="wrap">
          <h1 className="h1">Life at BizBein</h1>
          <p className="lead">
            A small team that learns together, ships real work and enjoys the day. Here is what that looks like.
          </p>
          <div className="cta">
            <Link className="btn" href="/careers">See open roles</Link>
            <Link className="btn ghost" href="/gallery">Photo gallery</Link>
          </div>
        </div>
      </section>

      <section className="wrap sec">
        <div className="two">
          <div>
            <h2>What we value</h2>
            <InView as="ul" className="facts">
              {lifeValues.map(([t, d]) => (
                <li key={t} style={{ gridTemplateColumns: "1fr" }}>
                  <strong>{t}</strong>
                  <span>{d}</span>
                </li>
              ))}
            </InView>
          </div>
          <div className="float-img">
            <Image
              src="/images/hero-dev.jpg"
              alt="A BizBein developer working at their desk"
              width={640}
              height={480}
              className="avatar"
              style={{ width: "100%", height: "auto" }}
            />
          </div>
        </div>
      </section>

      <section className="wrap sec" style={{ paddingTop: 0 }}>
        <h2>A typical day</h2>
        <InView as="ul" className="facts">
          {lifeDay.map(([time, t, d]) => (
            <li key={time} style={{ gridTemplateColumns: "100px 1fr" }}>
              <strong>{time}</strong>
              <span><b style={{ color: "var(--ink)" }}>{t}.</b> {d}</span>
            </li>
          ))}
        </InView>
      </section>

      <section className="wrap sec" style={{ paddingTop: 0 }}>
        <h2>Beyond the work</h2>
        <InView className="grid2">
          {lifeMoments.map(([t, d]) => (
            <div className="card" key={t}>
              <h3>{t}</h3>
              <p style={{ margin: 0 }}>{d}</p>
            </div>
          ))}
        </InView>
      </section>

      <Faq items={faqs} />

      <CtaStrip
        title="Come Build With Us"
        text="Jobs and internships are open now."
        href="/careers"
        label="View Careers"
        href2="/internships"
        label2="View Internships"
      />
    </main>
  );
}
