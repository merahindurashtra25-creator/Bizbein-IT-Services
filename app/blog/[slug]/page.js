import Faq from "../../../components/Faq";
import { Network } from "../../../components/Fx";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "../../../lib/data";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) return { title: "Article Not Found" };
  return { title: post.title, description: post.excerpt };
}

const faqs = [
  ["Can you do this for my business?", "Yes. Tell us about your business through the contact form and we reply within one working day."],
  ["Where can I read more?", "All our articles are listed on the Blog page."],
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
      <Faq items={faqs} />

    </main>
  );
}
