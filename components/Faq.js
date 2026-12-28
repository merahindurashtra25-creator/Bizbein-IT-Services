import Link from "next/link";

// Same FAQ pattern as the home page
export default function Faq({ items, title = "Questions we hear first", ask = true }) {
  return (
    <section className="wrap sec faq">
      <div className="faq-center">
        <img className="faq-art" src="/images/faq-art.webp" alt="" width={900} height={900} loading="lazy" />
        <div className="faq-head">
          <h2 className="dh"><span>{title}</span></h2>
          {ask && (
            <p className="lead">
              Something missing?{" "}
              <Link href="/contact" className="textlink">
                Ask us directly
              </Link>
            </p>
          )}
        </div>
        <div>
          {items.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
