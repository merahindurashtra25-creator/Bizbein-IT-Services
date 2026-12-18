import { Award, ExternalLink } from "lucide-react";
import Image from "next/image";
import Reveal from "../../components/Reveal";
import { awards, company, team } from "../../lib/data";

export const metadata = {
  title: "About Us",
  description:
    "Meet the BizBein Innovations team: web developers and digital marketers in Zirakpur, Punjab.",
};

export default function AboutPage() {
  return (
    <main className="wrap sec">
      <h1 className="h1">About BizBein Innovations</h1>
      <p className="lead">
        {company.name} is headquartered in {company.city} ({company.address}) and
        builds websites and runs digital marketing for businesses across India.
      </p>
      <ul className="tags">
        {company.group.map((g) => (
          <li key={g}>{g}</li>
        ))}
      </ul>

      <h2>Leadership &amp; Team</h2>
      <div className="grid2">
        {team.map((member, i) => (
          <Reveal key={member.name} delay={i * 0.05}>
            <div className="card">
              <Image
                src={member.photo}
                alt={`${member.name} — ${member.role}`}
                width={104}
                height={104}
                className="avatar"
              />
              <small style={{ display: "block", marginTop: 12 }}>{member.role}</small>
              <h3>{member.name}</h3>
              <p>{member.bio}</p>
              <a
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "var(--r)",
                  fontWeight: 600,
                  fontSize: 14,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <ExternalLink size={15} /> LinkedIn Profile →
              </a>
            </div>
          </Reveal>
        ))}
      </div>

      <h2>Recognition</h2>
      <div className="grid2">
        {awards.map((a) => (
          <div className="card" key={a.title}>
            <div className="row" style={{ marginBottom: 6 }}>
              <Award size={20} color="var(--r)" />
              <small>
                {a.issuer} · {a.year}
              </small>
            </div>
            <h3>{a.title}</h3>
            <p>{a.detail}</p>
          </div>
        ))}
      </div>

    </main>
  );
}
