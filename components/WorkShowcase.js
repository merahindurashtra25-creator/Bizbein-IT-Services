"use client";
import { useRef, useState } from "react";

// Demo sites in public/demo. The picture is a full-page screenshot that scrolls inside the card.
const DEMOS = [
  ["school", "School website", "Admissions, academics, facilities, news and enquiries."],
  ["ecommerce", "Online store", "Product catalogue, offers, cart and best sellers."],
  ["restaurant", "Restaurant website", "Menu, story, gallery and table booking."],
  ["alder-and-vale", "Architecture and interiors website", "Services, projects, client words and enquiries."],
];

export default function WorkShowcase() {
  const dialog = useRef(null);
  const [open, setOpen] = useState(null);
  const preview = (demo) => {
    setOpen(demo);
    dialog.current.showModal();
  };
  return (
    <section className="wrap sec home-work-sec">
      <h2 className="dh"><span>Explore our demo websites</span></h2>
      <p>Scroll inside a card to see the whole page, or open the live demo.</p>
      <div className="demo-grid">
        {DEMOS.map(([slug, title, text]) => (
          <article key={slug}>
            <div className="demo-shot" tabIndex={0} role="region" aria-label={`${title} preview, scrollable`}>
              <button type="button" onClick={() => preview([slug, title])} aria-label={`Enlarge ${title} preview`}>
                <img src={`/images/demos/${slug}.jpg`} alt={`${title} demo page`} loading="lazy" />
              </button>
            </div>
            <div className="demo-info">
              <b>{title}</b>
              <p>{text}</p>
              <a href={`/demo/${slug}/index.html`} target="_blank" rel="noopener noreferrer">Open demo</a>
            </div>
          </article>
        ))}
      </div>
      <dialog ref={dialog} className="demo-popup" aria-label="Demo preview" onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        {open && (
          <>
            <div className="demo-popup-bar">
              <b>{open[1]}</b>
              <a href={`/demo/${open[0]}/index.html`} target="_blank" rel="noopener noreferrer">Open demo</a>
              <button type="button" onClick={() => dialog.current.close()}>Close</button>
            </div>
            <div className="demo-popup-page" key={open[0]}>
              <img src={`/images/demos/${open[0]}.jpg`} alt={`${open[1]} demo page`} />
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
