"use client";
import { useEffect, useRef, useState } from "react";

// Demo sites in public/demo show a full-page screenshot. Entries with a fourth value are sites
// hosted elsewhere, previewed live in a frame.
// A fifth value is the page on this site that opens such a demo full screen.
const DEMOS = [
  ["school", "School website", "Admissions, academics, facilities, news and enquiries."],
  ["cartvora", "Online store", "Product catalogue, offers, cart and checkout.", "https://cartvora.vercel.app/", "/demo/cartvora"],
  ["hotel", "Hotel website", "Rooms, dining, events, spa and booking enquiry."],
  ["restaurant", "Restaurant website", "Menu, story, gallery and table booking."],
  ["alder-and-vale", "Architecture and interiors website", "Services, projects, client words and enquiries."],
  ["luxman", "Luxman Kumar portfolio", "Single-page CV: skills, projects and contact.", "https://mr-luxman-kumar-portfolio.vercel.app/"],
  ["khushi", "Khushi Aggarwal portfolio", "Single-page portfolio: projects, experience and research.", "https://khushi-portfolio-weld-six.vercel.app/"],
];

export default function WorkShowcase({ portfoliosOnly = false }) {
  const demos = portfoliosOnly ? DEMOS.filter((d) => d[3] && !d[4]) : DEMOS;
  const dialog = useRef(null);
  const [open, setOpen] = useState(null);
  const [[index, dir], setSlide] = useState([0, 1]);
  const touch = useRef(0);
  const go = (to, d) => setSlide([(to + demos.length) % demos.length, d]);
  const [paused, setPaused] = useState(false);
  // Advance every 5s, but not while the visitor is using the demo
  useEffect(() => {
    if (paused || open || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setTimeout(() => setSlide([(index + 1) % demos.length, 1]), 5000);
    return () => clearTimeout(timer);
  }, [index, paused, open, demos.length]);
  const preview = (demo) => {
    setOpen(demo);
    dialog.current.showModal();
  };
  return (
    <section className="wrap sec home-work-sec">
      <h2 className="dh"><span>{portfoliosOnly ? "Single-page portfolio demos" : "Explore our demo websites"}</span></h2>
      <p>Scroll inside the preview to see the whole page. Use the side arrows to change demos.</p>
      <div className="demo-carousel" role="region" aria-roledescription="carousel" aria-label="Demo websites"
        onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)} onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPaused(false)}
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") go(index - 1, -1);
          if (e.key === "ArrowRight") go(index + 1, 1);
        }}>
        {demos.slice(index, index + 1).map(([slug, title, text, url, page]) => (
          <article key={slug} className={dir > 0 ? "from-right" : "from-left"}>
            <div className="demo-shot" tabIndex={0} role="region" aria-label={`${title} preview, scrollable`}>
              {url ? (
                <div className="demo-frame">
                  <iframe src={url} title={`${title} live preview`} sandbox="allow-scripts allow-same-origin" />
                </div>
              ) : (
                <img src={`/images/demos/${slug}.jpg`} alt={`${title} demo page`} />
              )}
            </div>
            {/* swipe here: touches inside the preview scroll the demo itself */}
            <div className="demo-info"
              onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                const x = e.changedTouches[0].clientX - touch.current;
                if (Math.abs(x) > 50) go(index + (x < 0 ? 1 : -1), x < 0 ? 1 : -1);
              }}>
              <b>{title}</b>
              <p>{text}</p>
              <div className="demo-actions">
                <button type="button" onClick={() => preview([slug, title, url, page])}>Enlarge preview</button>
                {(!url || page) && <a href={page || `/demo/${slug}/index.html`} target="_blank" rel="noopener noreferrer">Open demo</a>}
              </div>
            </div>
          </article>
        ))}
          <button type="button" className="demo-arrow prev" onClick={() => go(index - 1, -1)} aria-label="Previous demo">‹</button>
          <button type="button" className="demo-arrow next" onClick={() => go(index + 1, 1)} aria-label="Next demo">›</button>
        <div className="demo-nav">
          {demos.map(([slug, title], n) => (
            <button type="button" key={slug} className="demo-dot" aria-label={title} aria-current={n === index}
              onClick={() => go(n, n > index ? 1 : -1)} />
          ))}
        </div>
      </div>
      <dialog ref={dialog} className="demo-popup" aria-label="Demo preview" onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}>
        {open && (
          <>
            <div className="demo-popup-bar">
              <b>{open[1]}</b>
              {(!open[2] || open[3]) && <a href={open[3] || `/demo/${open[0]}/index.html`} target="_blank" rel="noopener noreferrer">Open demo</a>}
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
