import PageBanner from "../../components/PageBanner";
import Faq from "../../components/Faq";
import GalleryGrid from "./GalleryGrid";
import { galleryItems } from "../../lib/more-data";

export const metadata = {
  title: "Gallery",
  description: "Photos from inside the BizBein InfoTech office in Zirakpur.",
};

const faqs = [
  ["What is in the gallery?", "Photos from inside our Zirakpur office: where we meet, call, build and learn."],
  ["Can you build something similar for my business?", "Tell us what you liked through the contact form and we will reply within one working day."],
  ["Can I see the photos full size?", "Yes. Select any photo to open it, then use the arrows to move through the set."],
  ["Are there live website demos?", "Yes. Several service pages have a View live demo button."],
  ["Which kinds of websites do you build?", "Business, restaurant and hotel, real estate, e-commerce and school or university websites."],
  ["Can my website have its own photo gallery?", "Yes. Tell us you want one when we plan your pages."],
  ["What photos should I send for my website?", "Clear photos of your products, premises, work and team."],
  ["Where can I see more about your team?", "Visit the About and Life at BizBein pages."],
];

export default function GalleryPage() {
  return (
    <main className="styled">
      <PageBanner
        width={2048}
        height={768}
        src="/images/banners/gallery-banner.jpg"
        title="Photo gallery"
        text="A visual journey of our best moments, projects and creative captures."
      />
      <section className="wrap sec">
        <h2 className="dh"><span>Inside our office</span></h2>
        <GalleryGrid items={galleryItems} />
      </section>
      <Faq items={faqs} />

    </main>
  );
}
