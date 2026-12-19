import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap sec" style={{ padding: "96px 24px" }}>
      <h1 className="h1">This page doesn&apos;t exist</h1>
      <p className="lead">The link may be broken or the page may have moved.</p>
      <div className="cta">
        <Link href="/" className="btn">
          Go to the home page
        </Link>
        <Link href="/contact" className="btn ghost">
          Contact us
        </Link>
      </div>
    </main>
  );
}
