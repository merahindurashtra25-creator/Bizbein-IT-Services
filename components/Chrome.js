"use client";
import { ExternalLink, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { company, services } from "../lib/data";

const nav = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/about", "About"],
  ["/blog", "Blog"],
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="hdr">
      <div className="wrap row">
        <Link href="/" className="logo">
          <Image
            src="/images/bizbein-logo.svg"
            alt="BizBein Innovations logo"
            width={34}
            height={34}
            priority
          />
          <span>
            BizBein <small style={{ color: "var(--r)", fontWeight: 700 }}>Innovations</small>
          </span>
        </Link>
        <button
          className="burger"
          aria-label="Toggle navigation menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        <nav className={open ? "open" : ""} aria-label="Primary navigation">
          {nav.map(([href, label]) => {
            const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className={active ? "on" : ""}
                aria-current={active ? "page" : undefined}
              >
                {label}
              </Link>
            );
          })}
          <Link href="/contact" className="btn sm" onClick={() => setOpen(false)}>
            Contact us
          </Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap grid4">
        <div>
          <div className="logo" style={{ color: "#fff", marginBottom: 10 }}>
            <Image
              src="/images/bizbein-logo.svg"
              alt="BizBein Innovations logo"
              width={32}
              height={32}
            />
            <span>BizBein Innovations</span>
          </div>
          <p>
            An IT services company in Zirakpur, Punjab building websites and
            growing businesses online.
          </p>
          <a
            href={company.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 8 }}
          >
            <ExternalLink size={15} /> LinkedIn
          </a>
        </div>
        <div>
          <h4>Websites</h4>
          {services
            .filter((s) => s.category !== "marketing")
            .map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`}>
                {s.title}
              </Link>
            ))}
        </div>
        <div>
          <h4>Marketing</h4>
          {services
            .filter((s) => s.category === "marketing")
            .map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`}>
                {s.title}
              </Link>
            ))}
        </div>
        <div>
          <h4>Contact &amp; Legal</h4>
          <p style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <MapPin size={14} /> {company.city}
          </p>
          <p style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Mail size={14} /> {company.email}
          </p>
          <p style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Phone size={14} /> {company.phone}
          </p>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
          <Link href="/admin">Admin Portal</Link>
        </div>
      </div>
      <p className="copy">© 2026 {company.name} All rights reserved.</p>
    </footer>
  );
}
