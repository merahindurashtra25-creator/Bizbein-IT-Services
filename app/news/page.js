import CtaStrip from "../../components/CtaStrip";
import Faq from "../../components/Faq";
import PageBanner from "../../components/PageBanner";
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
      <PageBanner
        width={2048}
        height={768}
        button={{ href: "#updates", label: "Explore updates", area: { left: "79.1%", top: "77.9%", width: "19.1%", height: "11.3%" } }}
        src="/images/banners/news-banner.jpg"
        title="News &amp; updates"
        text="Explore our latest stories, announcements, events and achievements."
      />
      <section id="updates" className="wrap sec scroll-mt-24">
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

      <CtaStrip
        title="Follow BizBein on LinkedIn"
        text="News, launches and partnerships from our team."
        href={company.linkedin}
        label="Follow us"
        href2="/contact"
        label2="Contact us"
      />

      <Faq items={faqs} />

    </main>
  );
}
