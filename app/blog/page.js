import { Network } from "../../components/Fx";
import Link from "next/link";
import { blogPosts } from "../../lib/data";

export const metadata = {
  title: "Blog & Insights",
  description: "Practical advice on websites, SEO and social media for growing businesses.",
};

export default function BlogPage() {
  return (
    <main>
      <section className="phero">
        <Network />
        <div className="wrap">
          <h1 className="h1">Blog &amp; insights</h1>
          <p className="lead">
            Practical guides on websites, SEO and social media from our Zirakpur team.
          </p>
        </div>
      </section>
      <section className="wrap sec">
        <div className="posts">
          {blogPosts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="post">
              <small>
                {post.category}, {post.readTime}
              </small>
              <h3>{post.title}</h3>
              <p>{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
