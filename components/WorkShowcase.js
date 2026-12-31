"use client";
import { useRef, useState } from "react";

// Demo sites in public/demo show a full-page screenshot. Entries with a fourth value are sites
// hosted elsewhere, previewed live in a frame.
const DEMOS = [
  ["school", "School website", "Admissions, academics, facilities, news and enquiries."],
  ["ecommerce", "Online store", "Product catalogue, offers, cart and best sellers."],
  ["restaurant", "Restaurant website", "Menu, story, gallery and table booking."],
  ["alder-and-vale", "Architecture and interiors website", "Services, projects, client words and enquiries."],
  ["luxman", "Luxman Kumar portfolio", "Single-page CV: skills, projects and contact.", "https://luxman-kumar-portfolio.vercel.app/"],
  ["khushi", "Khushi Aggarwal portfolio", "Single-page portfolio: projects, experience and research.", "https://khushi-portfolio-weld-six.vercel.app/"],
];
const link = (slug, url) => url || `/demo/${slug}/index.html`;

export default function WorkShowcase({ portfoliosOnly = false }) {
  const demos = portfoliosOnly ? DEMOS.filter((d) => d[3]) : DEMOS;
  const dialog = useRef(null);
  const [open, setOpen] = useState(null);
  const preview = (demo) => {
    setOpen(demo);
    dialog.current.showModal();
  };
  return (
    <section className="wrap sec home-work-sec">
      <h2 className="dh"><span>{portfoliosOnly ? "Single-page portfolio demos" : "Explore our demo websites"}</span></h2>
      <p>Scroll inside a card to see the whole page, or open the live demo.</p>
      <div className="demo-grid">
        {demos.map(([slug, title, text, url]) => (
          <article key={slug}>
            <div className="demo-shot" tabIndex={0} role="region" aria-label={`${title} preview, scrollable`}>
              {url ? (
                <div className="demo-frame">
                  <iframe src={url} title={`${title} live preview`} loading="lazy" sandbox="allow-scripts allow-same-origin" />
                </div>
              ) : (
                <button type="button" onClick={() => preview([slug, title])} aria-label={`Enlarge ${title} preview`}>
                  <img src={`/images/demos/${slug}.jpg`} alt={`${title} demo page`} loading="lazy" />
                </button>
              )}
            </div>
            <div className="demo-info">
              <b>{title}</b>
              <p>{text}</p>
              <a href={link(slug, url)} target="_blank" rel="noopener noreferrer">Open demo</a>
              {url && <button type="button" className="demo-more" onClick={() => preview([slug, title, url])}>Enlarge preview</button>}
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
              <a href={link(open[0], open[2])} target="_blank" rel="noopener noreferrer">Open demo</a>
              <button type="button" onClick={() => dialog.current.close()}>Close</button>
            </div>
            <div className="demo-popup-page" key={open[0]}>
              {open[2]
                ? <iframe src={open[2]} title={`${open[1]} live preview`} sandbox="allow-scripts allow-same-origin" />
                : <img src={`/images/demos/${open[0]}.jpg`} alt={`${open[1]} demo page`} />}
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
