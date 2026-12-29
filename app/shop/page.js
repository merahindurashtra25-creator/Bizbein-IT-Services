import CourseShop from "../../components/CourseShop";

export const metadata = {
  title: "Shop: Online Courses",
  description: "Online courses from BizBein InfoTech in web development, digital marketing, SEO, design and social media.",
};

export default function ShopPage() {
  return (
    <main className="careers">
      <a href="#courses" aria-label="Explore our courses" className="block border-b border-[#d9ddea]">
        <img src="/images/banners/shop-banner.jpg" alt="Our Shop: courses, internship and training" width={2172} height={724} fetchPriority="high" className="block h-auto w-full" />
      </a>
      <h1 className="sr-only">Our Shop: online courses at BizBein</h1>
      <CourseShop />
    </main>
  );
}
