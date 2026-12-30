import Link from "next/link";
import FaqList from "./FaqList";

// Same FAQ pattern as the home page
export default function Faq({ items, title = "Questions we hear first", ask = true, style = undefined }) {
  return (
    <section className="wrap sec faq" style={style}>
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
        <FaqList items={items} />
      </div>
    </section>
  );
}
