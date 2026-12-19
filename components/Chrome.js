"use client";
import { ChevronDown, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { company, serviceCategories, services } from "../lib/data";
import { InView } from "./Anim";

const links = [
  ["/about", "About"],
  ["/careers", "Careers"],
  ["/news", "News"],
];

// Items inside the "More" scroll-down menu
const moreLinks = [
  ["/mous", "MoUs"],
  ["/blog", "Blogs"],
  ["/internships", "Internships"],
  ["/gallery", "Gallery"],
  ["/life-at-bizbein", "Life at BizBein"],
];

function Logo({ size = 36 }) {
  return (
    <Link href="/" className="logo" aria-label="BizBein Innovations home">
      <Image src="/images/bizbein-logo.svg" alt="" width={size} height={size} priority />
      <span>
        BizBein <small>Innovations</small>
      </span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
    setMoreOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") {
        setMegaOpen(false);
        setMoreOpen(false);
      }
    }
    function onClick(e) {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setMegaOpen(false);
        setMoreOpen(false);
      }
    }
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const servicesActive = pathname.startsWith("/services");
  const moreActive = moreLinks.some(([href]) => pathname.startsWith(href));

  return (
    <>
      <div className="util">
        <div className="wrap">
          <div className="grp">
            <a href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}>
              <Phone size={14} aria-hidden="true" /> {company.phone}
            </a>
            <a href={`mailto:${company.email}`}>
              <Mail size={14} aria-hidden="true" /> {company.email}
            </a>
          </div>
          <div className="grp">
            <span style={{ display: "inline-flex", gap: 6, alignItems: "center" }}>
              <MapPin size={14} aria-hidden="true" /> {company.city}
            </span>
          </div>
        </div>
      </div>
      <header className={`hdr${scrolled ? " scrolled" : ""}`}>
        <div className="wrap row">
          <Logo />
          <button
            className="burger"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
          <nav
            ref={navRef}
            className={`main${mobileOpen ? " open" : ""}`}
            aria-label="Primary navigation"
          >
            <div
              className={`navitem${megaOpen ? " open" : ""}`}
              onMouseEnter={() => window.innerWidth > 980 && setMegaOpen(true)}
              onMouseLeave={() => window.innerWidth > 980 && setMegaOpen(false)}
            >
              <button
                className={`navlink${servicesActive ? " on" : ""}`}
                aria-expanded={megaOpen}
                aria-controls="services-menu"
                onClick={() => {
                  setMoreOpen(false);
                  setMegaOpen(!megaOpen);
                }}
              >
                Services <ChevronDown size={16} aria-hidden="true" />
              </button>
              <div className="mega" id="services-menu">
                {serviceCategories.map((cat) => (
                  <div key={cat.id}>
                    <h4>{cat.title}</h4>
                    <p>{cat.blurb}</p>
                    {services
                      .filter((s) => s.category === cat.id)
                      .map((s) => (
                        <Link key={s.slug} href={`/services/${s.slug}`}>
                          {s.title}
                          <span>{s.timeline}</span>
                        </Link>
                      ))}
                  </div>
                ))}
              </div>
            </div>
            {links.map(([href, label]) => {
              const active = pathname.startsWith(href);
              return (
                <div className="navitem" key={href}>
                  <Link
                    href={href}
                    className={`navlink${active ? " on" : ""}`}
                    aria-current={active ? "page" : undefined}
                  >
                    {label}
                  </Link>
                </div>
              );
            })}
            <div
              className={`navitem${moreOpen ? " open" : ""}`}
              onMouseEnter={() => window.innerWidth > 980 && setMoreOpen(true)}
              onMouseLeave={() => window.innerWidth > 980 && setMoreOpen(false)}
            >
              <button
                className={`navlink${moreActive ? " on" : ""}`}
                aria-expanded={moreOpen}
                aria-controls="more-menu"
                onClick={() => {
                  setMegaOpen(false);
                  setMoreOpen(!moreOpen);
                }}
              >
                More <ChevronDown size={16} aria-hidden="true" />
              </button>
              <div className="dropmenu" id="more-menu">
                {moreLinks.map(([href, label]) => (
                  <Link
                    key={href}
                    href={href}
                    aria-current={pathname.startsWith(href) ? "page" : undefined}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/contact" className="btn sm" style={{ marginLeft: 12 }}>
              Get a quote
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}

const footerCompany = [
  ["/about", "About us"],
  ["/careers", "Careers"],
  ["/life-at-bizbein", "Life at BizBein"],
  ["/news", "News"],
  ["/contact", "Contact"],
];

const footerExplore = [
  ["/blog", "Blogs"],
  ["/internships", "Internships"],
  ["/mous", "MoUs"],
  ["/gallery", "Gallery"],
];

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <InView className="ftr-cta">
          <div>
            <h3>Have a project in mind?</h3>
            <p>Tell us about your business and we will reply within one working day.</p>
          </div>
          <div className="ftr-cta-btns">
            <Link href="/contact" className="btn">Get a quote</Link>
            <a href={`tel:${company.phone.replace(/[^+\d]/g, "")}`} className="btn ghost-dark">
              <Phone size={16} aria-hidden="true" /> Call us
            </a>
          </div>
        </InView>

        <InView className="ftr-grid">
          <div className="ftr-brand">
            <div className="logo">
              <Image src="/images/bizbein-logo.svg" alt="" width={34} height={34} />
              <span>
                BizBein <small>Innovations</small>
              </span>
            </div>
            <p>
              An IT services company in Zirakpur, Punjab building websites and growing
              businesses online.
            </p>
            <a className="ftr-social" href={company.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </div>

          {serviceCategories.map((cat) => (
            <nav key={cat.id} aria-label={cat.title}>
              <h4>{cat.title}</h4>
              <ul>
                {services
                  .filter((s) => s.category === cat.id)
                  .map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`}>{s.title}</Link>
                    </li>
                  ))}
              </ul>
            </nav>
          ))}

          <nav aria-label="Company">
            <h4>Company</h4>
            <ul>
              {footerCompany.map(([href, label]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Explore">
            <h4>Explore</h4>
            <ul>
              {footerExplore.map(([href, label]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </InView>

        <InView className="ftr-contact">
          <p className="ico">
            <MapPin size={16} aria-hidden="true" /> {company.address}
          </p>
          <a className="ico" href={`mailto:${company.email}`}>
            <Mail size={16} aria-hidden="true" /> {company.email}
          </a>
          <a className="ico" href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}>
            <Phone size={16} aria-hidden="true" /> {company.phone}
          </a>
        </InView>
      </div>

      <div className="ftr-bottom">
        <div className="wrap copy">
          <span>© 2026 {company.name} All rights reserved.</span>
          <span>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
            <Link href="/admin">Admin Portal</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
