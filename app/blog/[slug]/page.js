import CtaStrip from "../../../components/CtaStrip";
import Faq from "../../../components/Faq";
import { Network } from "../../../components/Fx";
import Link from "next/link";
import { notFound } from "next/navigation";
import { company, blogPosts } from "../../../lib/data";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return { title: "Article Not Found" };
  return { title: post.title, description: post.excerpt };
}

const postFaqs = {
  "single-page-vs-multi-page-website": [
    ["What is a single-page website?", "One scrollable page with your offer, proof of trust and contact details."],
    ["When is a multi-page website better?", "When you have many services, products, locations or articles."],
    ["Which is quicker to build?", "A single page, usually 3–7 days against 2–4 weeks for multi-page."],
    ["Which is better for Google rankings?", "Multi-page sites can target separate searches with separate pages."],
    ["Can I upgrade later?", "Yes. You can start with one page and grow into a full site."],
  ],
  "what-every-restaurant-and-hotel-website-needs": [
    ["What should a restaurant website show first?", "The menu, photos, location, hours, contact details and a reserve button."],
    ["What should a hotel website include?", "Room types, photos, amenities, tariff and an availability enquiry."],
    ["Why does mobile design matter?", "Most guests search on their phones and want answers quickly."],
    ["Should I show Google reviews?", "Yes. Recent reviews help new guests trust you."],
    ["Can I offer a QR menu?", "Yes, a digital QR menu can be included."],
  ],
  "local-seo-basics-for-tricity-businesses": [
    ["What is local SEO?", "Work that helps your business appear when people search for services nearby."],
    ["What should I set up first?", "A complete Google Business Profile."],
    ["Do reviews matter?", "Yes. Ask happy customers for reviews and reply to each one."],
    ["Should each service have its own page?", "Yes, each main service should have a separate page."],
    ["How long does local SEO take?", "It takes time, so track enquiries month by month."],
  ],
};

const faqs = [
  ["Can you do this for my business?", "Yes. Tell us about your business through the contact form and we reply within one working day."],
  ["Where can I read more?", "All our articles are listed on the Blog page."],
  ["Is the advice relevant outside the Tricity?", "The basics apply anywhere, and we serve businesses across India."],
];

export default function BlogPostPage({ params }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  return (
    <main>
      <section className="phero">
        <Network />
        <div className="wrap">
          <p className="crumb">
            <Link href="/blog">Blog</Link> / {post.category}
          </p>
          <h1 className="h1" style={{ maxWidth: "22ch" }}>{post.title}</h1>
          <p className="lead">
            {post.date}, {post.readTime}
          </p>
        </div>
      </section>
      <section className="wrap sec">
        <article className="article">
          {post.content.map((para, idx) => (
            <p key={idx}>{para}</p>
          ))}
          <p style={{ marginTop: 32 }}>
            <Link href="/contact" className="btn">
              Talk to our team
            </Link>
          </p>
        </article>
      </section>
      <Faq items={[...(postFaqs[post.slug] || []), ...faqs]} />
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
