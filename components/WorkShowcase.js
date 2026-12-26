// Demo sites in public/demo. The picture is a full-page screenshot that scrolls inside the card.
const DEMOS = [
  ["school", "School website", "Admissions, academics, facilities, news and enquiries."],
  ["ecommerce", "Online store", "Product catalogue, offers, cart and best sellers."],
  ["restaurant", "Restaurant website", "Menu, story, gallery and table booking."],
  ["alder-and-vale", "Architecture and interiors website", "Services, projects, client words and enquiries."],
  ["tender-tots", "Photography studio website", "Session types, photo gallery and booking enquiry."],
];

export default function WorkShowcase() {
  return (
    <section className="wrap sec home-work-sec">
      <h2 className="dh"><span>Explore our demo websites</span></h2>
      <p>Scroll inside a card to see the whole page, or open the live demo.</p>
      <div className="demo-grid">
        {DEMOS.map(([slug, title, text]) => (
          <article key={slug}>
            <div className="demo-shot" tabIndex={0} role="region" aria-label={`${title} preview, scrollable`}>
              <img src={`/images/demos/${slug}.jpg`} alt={`${title} demo page`} loading="lazy" />
            </div>
            <div className="demo-info">
              <b>{title}</b>
              <p>{text}</p>
              <a href={`/demo/${slug}/index.html`} target="_blank" rel="noopener noreferrer">Open demo</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
