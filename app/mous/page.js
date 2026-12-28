import Faq from "../../components/Faq";
import { Network } from "../../components/Fx";
import Image from "next/image";
import Link from "next/link";
import { InView } from "../../components/Anim";
import { mous } from "../../lib/more-data";

export const metadata = {
  title: "MoUs & Partnerships",
  description: "Memorandums of understanding signed by BizBein Technologies with colleges, skill bodies and partners.",
};

const faqs = [
  ["Who do you sign MoUs with?", "Colleges, training bodies and studios."],
  ["What is an MoU with BizBein for?", "To create jobs, internships and shared projects."],
  ["How do we start one?", "Write to us through the contact page."],
];

export default function MousPage() {
  return (
    <main className="styled">
      <section className="phero">
        <Network />
        <div className="wrap career-hero">
          <h1 className="h1 dh"><span>MoUs &amp; partnerships</span></h1>
          <p className="lead">
            We sign MoUs with colleges, training bodies and studios to create jobs, internships and shared projects.
          </p>
        </div>
      </section>
      <section className="wrap sec">
        <InView className="grid2">
          {mous.map((m) => (
            <div className="card" key={m.partner}>
              <Image src={m.logo} alt={`${m.partner} logo`} width={180} height={48} />
              <p style={{ margin: "18px 0 4px" }}><small>{m.area}, signed {m.year}</small></p>
              <h3>{m.partner}</h3>
              <p>{m.detail}</p>
            </div>
          ))}
        </InView>
      </section>
      <Faq items={faqs} />

      <section className="band">
        <div className="wrap">
          <div>
            <h2>Partner with us</h2>
            <p>Colleges and training bodies can write to us to start an MoU.</p>
          </div>
          <Link className="btn white" href="/contact">Contact us</Link>
        </div>
      </section>
    </main>
  );
}
