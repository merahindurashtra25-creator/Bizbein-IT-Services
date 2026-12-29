import CourseShop from "../../components/CourseShop";

export const metadata = {
  title: "Shop: Online Courses",
  description: "Online courses from BizBein InfoTech in web development, digital marketing, SEO, design and social media.",
};

export default function ShopPage() {
  return (
    <main className="careers">
      <section className="phero has-video" style={{ minHeight: "min(56.25vw, calc(100svh - 150px))" }}>
        <img className="bgvid" src="/images/life/team-room.jpg" alt="" width={1400} height={788} fetchPriority="high" />
        <div className="wrap">
          <h1 className="h1">Online Courses at BizBein</h1>
          <p className="lead" style={{ maxWidth: 460 }}>
            Learn web development, digital marketing and design online with our Zirakpur team.
          </p>
          <div className="cta">
            <a className="btn" href="#courses">See courses</a>
            <a className="btn ghost-dark" href="#enquiry">Send an enquiry</a>
          </div>
        </div>
      </section>
      <CourseShop />
    </main>
  );
}
