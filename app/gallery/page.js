import Faq from "../../components/Faq";
import { Network } from "../../components/Fx";
import GalleryGrid from "./GalleryGrid";
import { galleryItems } from "../../lib/more-data";

export const metadata = {
  title: "Gallery",
  description: "Photos of BizBein Technologies projects, team and events.",
};

const faqs = [
  ["What is in the gallery?", "Photos of our projects, our team and life at the Zirakpur office."],
  ["Can you build something similar for my business?", "Tell us what you liked through the contact form and we will reply within one working day."],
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
