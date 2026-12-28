import Faq from "../../components/Faq";
import { Network } from "../../components/Fx";
import Link from "next/link";
import { blogPosts } from "../../lib/data";

export const metadata = {
  title: "Blog & Insights",
  description: "Practical advice on websites, SEO and social media for growing businesses.",
};

const faqs = [
  ["What do you write about?", "Practical advice on websites, search visibility and digital marketing for businesses."],
  ["Can you help me apply what I read?", "Yes. Send us your requirement through the contact form and we reply within one working day."],
];

export default function BlogPage() {
  return (
    <main className="styled">
      <section className="phero">
        <Network />
        <div className="wrap career-hero">
          <h1 className="h1 dh"><span>Blog &amp; insights</span></h1>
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
      <Faq items={faqs} />

    </main>
  );
}
