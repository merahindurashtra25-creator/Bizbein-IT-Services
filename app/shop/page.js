import CourseShop from "../../components/CourseShop";

export const metadata = {
  title: "Shop: Online Courses",
  description: "Online courses from BizBein InfoTech in web development, digital marketing, SEO, design and social media.",
};

export default function ShopPage() {
  return (
    <main className="careers">
      {/* Same height as before. The blurred copy fills any gap so the artwork is never cut. */}
      <a href="#courses" aria-label="Explore our courses" className="relative block overflow-hidden border-b border-[#d9ddea]">
        <img src="/images/banners/shop-banner.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl" />
        <img src="/images/banners/shop-banner.jpg" alt="Our Shop: courses, internship and training" width={1920} height={640} fetchPriority="high" className="relative block h-auto w-full object-contain sm:h-[min(56.25vw,calc(100svh-150px))] sm:min-h-[420px]" />
      </a>
      <h1 className="sr-only">Our Shop: online courses at BizBein</h1>
      <CourseShop />
    </main>
  );
}
