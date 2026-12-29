import Faq from "../../components/Faq";
import { Network } from "../../components/Fx";
import { InView } from "../../components/Anim";
import { newsItems } from "../../lib/more-data";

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

function fmt(d) {
  return new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
}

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
        <InView className="posts">
          {items.map((n) => (
            <article key={n.title} className="post">
              <small>
                {n.tag}, <time dateTime={n.date}>{fmt(n.date)}</time>
              </small>
              <h3>{n.title}</h3>
              <p>{n.summary}</p>
            </article>
          ))}
        </InView>
      </section>
      <Faq items={faqs} />

    </main>
  );
}
