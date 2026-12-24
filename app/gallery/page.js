import { Network } from "../../components/Fx";
import GalleryGrid from "./GalleryGrid";
import { galleryItems } from "../../lib/more-data";

export const metadata = {
  title: "Gallery",
  description: "Photos of BizBein Technologies projects, team and events.",
};

export default function GalleryPage() {
  return (
    <main>
      <section className="phero">
        <Network />
        <div className="wrap">
          <h1 className="h1">Gallery</h1>
          <p className="lead">A look at our projects, our team and life at the Zirakpur office.</p>
        </div>
      </section>
      <section className="wrap sec">
        <GalleryGrid items={galleryItems} />
      </section>
    </main>
  );
}
