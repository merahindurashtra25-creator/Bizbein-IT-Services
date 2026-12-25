import Image from "next/image";
import Link from "next/link";
import Gif from "../../components/Gif";
import { awards, company, team } from "../../lib/data";

export const metadata = {
  title: "About Us",
  description:
    "Meet the BizBein Technologies team: web developers and digital marketers in Zirakpur, Punjab.",
};

export default function AboutPage() {
  return (
    <main>
      <section className="phero has-video">
        <div className="wrap grid items-center gap-8 lg:grid-cols-[2fr_3fr]">
          <div>
            <h1 className="h1">About BizBein Technologies</h1>
            <p className="lead">
              {company.name} is headquartered in {company.city} and builds websites and runs
              digital marketing for businesses across India.
            </p>
          </div>
          {/* starts muted so browsers allow autoplay; visitors can turn sound on */}
          <video
            className="aspect-video w-full rounded-xl"
            src="/videos/about-story.mp4"
            poster="/videos/about-story.jpg"
            aria-label="How digital marketing helps a clothing store grow"
            autoPlay
            muted
            loop
            playsInline
            controls
          />
        </div>
      </section>

      <section className="wrap sec">
        <div className="two">
          <div>
            <div className="gif-head">
              <Gif name="globe" />
              <h2>Where we work</h2>
            </div>
            <p className="lead">{company.address}</p>
            <ul className="tags" style={{ marginTop: 20 }}>
              {company.group.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Leadership and team</h2>
            {team.map((member) => (
              <div
                key={member.name}
                style={{ display: "grid", gridTemplateColumns: "104px 1fr", gap: 20, padding: "22px 0", borderTop: "1px solid var(--line)" }}
              >
                <Image
                  src={member.photo}
                  alt={`${member.name}, ${member.role}`}
                  width={104}
                  height={104}
                  className="avatar"
                />
                <div>
                  <h3 style={{ marginBottom: 2 }}>{member.name}</h3>
                  <p style={{ color: "var(--saffron-ink)", fontWeight: 700, margin: "0 0 6px" }}>{member.role}</p>
                  <p style={{ color: "var(--mut)", marginBottom: 8 }}>{member.bio}</p>
                  <a className="textlink" href={member.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn profile
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="wrap sec" style={{ paddingTop: 0 }}>
        <h2>Recognition</h2>
        <ul className="facts">
          {awards.map((a) => (
            <li key={a.title} style={{ gridTemplateColumns: "200px 1fr" }}>
              <strong>
                {a.issuer}, {a.year}
              </strong>
              <span>
                <b style={{ color: "var(--ink)" }}>{a.title}.</b> {a.detail}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="band">
        <div className="wrap">
          <div>
            <h2>Work with us</h2>
            <p>Tell us about your business and we will reply within one working day.</p>
          </div>
          <Link className="btn white" href="/contact">
            Contact us
          </Link>
        </div>
      </section>
    </main>
  );
}
