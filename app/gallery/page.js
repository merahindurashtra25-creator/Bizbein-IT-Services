import Faq from "../../components/Faq";
import { Network } from "../../components/Fx";
import GalleryGrid from "./GalleryGrid";
import { galleryItems } from "../../lib/more-data";

export const metadata = {
  title: "Gallery",
  description: "Photos of BizBein InfoTech projects, team and events.",
};

const faqs = [
  ["What is in the gallery?", "Photos of our projects, our team and life at the Zirakpur office."],
  ["Can you build something similar for my business?", "Tell us what you liked through the contact form and we will reply within one working day."],
  ["Can I view only projects or team photos?", "Yes. The photos are grouped into Projects and Team."],
  ["Are there live website demos?", "Yes. Several service pages have a View live demo button."],
  ["Which kinds of websites do you build?", "Business, restaurant and hotel, real estate, e-commerce and school or university websites."],
  ["Can my website have its own photo gallery?", "Yes. Tell us you want one when we plan your pages."],
  ["What photos should I send for my website?", "Clear photos of your products, premises, work and team."],
  ["Where can I see more about your team?", "Visit the About and Life at BizBein pages."],
];

export default function GalleryPage() {
  return (
    <main className="styled">
      <section className="phero">
        <Network />
        <div className="wrap career-hero">
          <h1 className="h1 dh"><span>Gallery</span></h1>
          <p className="lead">A look at our projects, our team and life at the Zirakpur office.</p>
        </div>
      </section>
      <section className="wrap sec">
        <GalleryGrid items={galleryItems} />
      </section>
      <Faq items={faqs} />

    </main>
  );
}
