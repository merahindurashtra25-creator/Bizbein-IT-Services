import Link from "next/link";
import Reveal from "../../components/Reveal";
import { blogPosts } from "../../lib/data";

export const metadata = {
  title: "Blog & Insights",
  description:
    "Practical advice on websites, SEO and social media for growing businesses.",
};

export default function BlogPage() {
  return (
    <main className="wrap sec">
      <h1 className="h1">Blog &amp; Insights</h1>
      <p className="lead">
        Practical guides on websites, SEO and social media from our Zirakpur team.
      </p>
      <div className="grid3" style={{ marginTop: 24 }}>
        {blogPosts.map((post, i) => (
          <Reveal key={post.slug} delay={i * 0.05}>
            <Link href={`/blog/${post.slug}`} className="card">
              <small>
                {post.category} · {post.readTime}
              </small>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
              <span style={{ color: "var(--r)", fontWeight: 600, fontSize: 14 }}>
                Read article →
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </main>
  );
}
