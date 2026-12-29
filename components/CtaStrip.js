import Link from "next/link";

export default function CtaStrip({ title = "", text = "", href = "/contact", label = "Get a Free Consultation", href2 = "/services", label2 = "Explore Services" }) {
  return (
    <section className="cta-strip">
      <div className="cta-strip-box">
        <img src="/images/cta-strip.jpg" alt="" width={1800} height={600} loading="lazy" />
        <div className="cta-strip-copy">
          <h2>{title}</h2>
          <p>{text}</p>
          <div>
            <Link href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{label}</Link>
            <Link href={href2}>{label2}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
