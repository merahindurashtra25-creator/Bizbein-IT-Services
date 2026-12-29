import Faq from "../../components/Faq";
import { Network } from "../../components/Fx";
import Link from "next/link";
import NewsGrid from "./NewsGrid";
import { company } from "../../lib/data";
import { events, newsItems } from "../../lib/more-data";

export const metadata = {
  title: "News",
  description: "Latest news and announcements from BizBein InfoTech, Zirakpur.",
};

const faqs = [
  ["What is posted here?", "News and announcements from BizBein InfoTech."],
  ["Who do I contact about an announcement?", "Email info@bizbein.com."],
  ["What kind of updates can I expect?", "Company news, partnerships, launches and recognition."],
  ["In what order is news shown?", "The newest item appears first."],
  ["Where can I read practical guides?", "Visit the Blog page."],
  ["Where can I learn about your partnerships?", "Visit the MoUs and partnerships page."],
  ["Are you hiring?", "See the Careers and Internships pages."],
  ["Where is BizBein based?", "On VIP Road, Zirakpur, Punjab."],
];

export default function NewsPage() {
  const items = [...newsItems].sort((a, b) => (a.date < b.date ? 1 : -1));
  return (
    <main className="styled">
      <section className="phero">
        <Network />
        <div className="wrap career-hero">
          <h1 className="h1 dh"><span>News</span></h1>
          <p className="lead">Company updates, launches and partnerships from BizBein InfoTech.</p>
        </div>
      </section>
      <section className="wrap sec">
        <NewsGrid items={items} />
      </section>
      <section className="wrap sec !pt-0">
        <h2 className="dh"><span>Events and workshops</span></h2>
        <ul className="m-0 grid list-none gap-6 p-0 md:grid-cols-3">
          {events.map((e) => (
            <li key={e.title} className="flex flex-col items-start rounded-2xl border-2 border-[#f8b50e] p-6">
              <span className="rounded-full bg-[#1e263d] px-3 py-1 text-xs font-bold text-white">{e.type}</span>
              <h3 className="!mb-1 !mt-4 !text-xl">{e.title}</h3>
              <p className="m-0 font-bold">{e.when}</p>
              <p className="mb-5 mt-2">{e.detail}</p>
              <Link className="btn mt-auto" href="/contact">Enquire now</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="wrap sec !pt-0">
        <div className="flex flex-col items-center justify-between gap-5 rounded-3xl bg-[#1e263d] p-8 text-center md:flex-row md:text-left">
          <div>
            <h2 className="!m-0 !text-2xl !text-white">Follow BizBein on LinkedIn</h2>
            <p className="m-0 mt-2 !text-white">See our updates between news posts.</p>
          </div>
          <a className="btn shrink-0" href={company.linkedin} target="_blank" rel="noopener noreferrer">Follow us</a>
        </div>
      </section>

      <Faq items={faqs} />

    </main>
  );
}
