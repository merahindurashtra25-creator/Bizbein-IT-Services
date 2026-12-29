import CourseShop from "../../components/CourseShop";

export const metadata = {
  title: "Shop: Online Courses",
  description: "Online courses from BizBein InfoTech in web development, digital marketing, SEO, design and social media.",
};

export default function ShopPage() {
  return (
    <main className="careers">
      <a href="#courses" aria-label="Explore our courses" className="block border-b border-[#d9ddea]">
        {/* Whole artwork at the Contact banner height; a blurred copy fills the sides on wide screens. */}
        <span className="relative block overflow-hidden">
          <img src="/images/banners/shop-banner.jpg" alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl" />
          <img src="/images/banners/shop-banner.jpg" alt="Our Shop: courses and training programs" width={2172} height={724} fetchPriority="high" className="relative mx-auto block h-auto w-full object-contain lg:h-[360px]" />
        </span>
      </a>
      <h1 className="sr-only">Our Shop: online courses at BizBein</h1>
      <CourseShop />
    </main>
  );
}
