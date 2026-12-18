import Link from "next/link";

export default function NotFound() {
  return (
    <main className="wrap sec" style={{ textAlign: "center", padding: "80px 20px" }}>
      <small style={{ color: "var(--r)", fontWeight: 700 }}>404 ERROR</small>
      <h1 className="h1" style={{ marginTop: 8 }}>
        Page not found
      </h1>
      <p className="lead" style={{ margin: "0 auto 24px" }}>
        The page you are looking for does not exist or may have moved.
      </p>
      <div className="cta" style={{ justifyContent: "center" }}>
        <Link href="/" className="btn">
          Back to Home
        </Link>
        <Link href="/contact" className="btn ghost">
          Contact Support
        </Link>
      </div>
    </main>
  );
}
