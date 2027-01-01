import { company } from "../../lib/data";
import CtaStrip from "../../components/CtaStrip";
import Faq from "../../components/Faq";
import PageBanner from "../../components/PageBanner";
import Image from "next/image";
import Link from "next/link";
import { InView } from "../../components/Anim";
import { mous } from "../../lib/more-data";

export const metadata = {
  title: "MoUs & Partnerships",
  description: "Memorandums of understanding signed by BizBein InfoTech with colleges, skill bodies and partners.",
};

const faqs = [
  ["Who do you sign MoUs with?", "Colleges, training bodies and studios."],
  ["What is an MoU with BizBein for?", "To create jobs, internships and shared projects."],
  ["How do we start one?", "Write to us through the contact page."],
  ["Which areas do the partnerships cover?", "Internships, campus hiring, skill development, training and shared web work."],
  ["Can our college arrange internships through an MoU?", "Yes, internships are one of the main aims. Write to us to discuss the details."],
  ["Do you run workshops or courses?", "Our partnerships include joint workshops and short industry-focused courses."],
  ["What should our proposal include?", "Your institution's name, what you want to achieve and a contact person."],
  ["Where can students read about internships?", "On the Internships page."],
];

const accents = ["#1e3a8a", "#d97706", "#4f46e5", "#f8b400"];

export default function MousPage() {
  return (
    <main className="styled">
      <PageBanner
        width={1983}
        height={793}
        button={{ href: "/contact", label: "Partner with us", area: { left: "80%", top: "77.3%", width: "18.3%", height: "10.7%" } }}
        src="/images/banners/mou-banner.jpg"
        title="MoU &amp; partnerships"
        text="Explore our official collaborations and strategic partnerships."
      />
      <section className="wrap sec">
        <InView className="grid2">
          {mous.map((m, i) => {
            const color = accents[i % accents.length];
            return (
              <article
                className="card group relative !flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
                key={m.partner}
              >
                <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: color }} />
                <div className="flex items-center justify-between gap-3">
                  <Image src={m.logo} alt={`${m.partner} logo`} width={180} height={48} />
                  <span className="shrink-0 rounded-full bg-[#1e263d] px-3 py-1 text-sm font-semibold text-white">
                    {m.year}
                  </span>
                </div>
                <span
                  className="mt-6 self-start rounded-full px-3 py-1 text-sm font-semibold text-[#1e263d]"
                  style={{ background: `${color}22`, border: `1px solid ${color}66` }}
                >
                  {m.area}
                </span>
                <h3 className="mt-3">{m.partner}</h3>
                <p>{m.detail}</p>
                <Link
                  href="/contact"
                  className="mt-auto flex items-center gap-2 border-t border-black/10 pt-4 font-semibold text-[#1e263d]"
                >
                  Partner with us
                  <span className="transition group-hover:translate-x-1.5" style={{ color }}>&rarr;</span>
                </Link>
              </article>
            );
          })}
        </InView>
      </section>
      <Faq items={faqs} />

      <CtaStrip
        title="Follow BizBein on LinkedIn"
        text="Updates on our partnerships and campus programmes."
        href={company.linkedin}
        label="Follow us"
        href2="/contact"
        label2="Partner with us"
      />
    </main>
  );
}
