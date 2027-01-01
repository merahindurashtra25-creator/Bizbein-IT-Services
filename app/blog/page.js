import PageBanner from "../../components/PageBanner";
import CtaStrip from "../../components/CtaStrip";
import Faq from "../../components/Faq";
import Link from "next/link";
import { company, blogPosts } from "../../lib/data";

export const metadata = {
  title: "Blog & Insights",
  description: "Practical advice on websites, SEO and social media for growing businesses.",
};

const faqs = [
  ["What do you write about?", "Practical advice on websites, search visibility and digital marketing for businesses."],
  ["Can you help me apply what I read?", "Yes. Send us your requirement through the contact form and we reply within one working day."],
  ["Which topics are covered?", "Websites, hospitality and local SEO, with practical tips for business owners."],
  ["Are the articles free to read?", "Yes. All articles on this page are free."],
  ["How long does an article take to read?", "Each article shows its reading time, usually a few minutes."],
  ["Who are the guides for?", "Business owners planning a website or trying to get more enquiries online."],
  ["Can I suggest a topic?", "Yes. Send your idea through the contact page."],
  ["Do you offer SEO as a service?", "Yes. We offer monthly SEO, including local SEO and Google Business Profile setup."],
];

const accents = ["#1e3a8a", "#d97706", "#4f46e5", "#f8b400"];

export default function BlogPage() {
  return (
    <main className="styled">
      <PageBanner
        width={2048}
        height={768}
        button={{ href: "#posts", label: "Read our blogs", area: { left: "79.3%", top: "82.3%", width: "18.7%", height: "11.5%" } }}
        src="/images/banners/blog-banner.jpg"
        title="Our Blogs"
        text="Ideas, insights and updates on tech, business, design and more."
      />
      <section id="posts" className="wrap sec scroll-mt-24">
        <div className="posts">
          {blogPosts.map((post, i) => {
            const color = accents[i % accents.length];
            return (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="post group relative !flex flex-col overflow-hidden transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
              >
                <span className="absolute inset-x-0 top-0 h-1.5" style={{ background: color }} />
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="rounded-full px-3 py-1 text-sm font-semibold text-[#1e263d]"
                    style={{ background: `${color}22`, border: `1px solid ${color}66` }}
                  >
                    {post.category}
                  </span>
                  <span className="shrink-0 rounded-full bg-[#1e263d] px-3 py-1 text-sm font-semibold text-white">
                    {post.readTime}
                  </span>
                </div>
                <h3 className="mt-5">{post.title}</h3>
                <p>{post.excerpt}</p>
                <span className="mt-auto flex items-center gap-2 border-t border-black/10 pt-4 font-semibold text-[#1e263d]">
                  Read article
                  <span className="transition group-hover:translate-x-1.5" style={{ color }}>&rarr;</span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>
      <Faq items={faqs} />
      <CtaStrip
        title="Follow BizBein on LinkedIn"
        text="Tips on websites, SEO and social media from our team."
        href={company.linkedin}
        label="Follow us"
        href2="/contact"
        label2="Contact us"
      />

    </main>
  );
}
