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

export default function BlogPostPage({ params }) {
  const post = blogPosts.find((p) => p.slug === params.slug);
  if (!post) notFound();

  return (
    <main className="wrap sec" style={{ maxWidth: 820 }}>
      <Link href="/blog" style={{ color: "var(--r)", fontWeight: 600 }}>
        ← All Articles
      </Link>
      <div style={{ marginTop: 14 }}>
        <small style={{ color: "var(--r)", fontWeight: 700 }}>
          {post.category} · {post.date} · {post.readTime}
        </small>
        <h1 className="h1" style={{ marginTop: 8 }}>
          {post.title}
        </h1>
        <p className="lead">{post.excerpt}</p>
      </div>
      <article className="card" style={{ marginTop: 24 }}>
        {post.content.map((para, idx) => (
          <p key={idx} style={{ color: "var(--ink)", marginBottom: 16 }}>
            {para}
          </p>
        ))}
      </article>
    </main>
  );
}
