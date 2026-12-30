"use client";
import {
  BarChart3,
  ChevronDown,
  ChevronRight,
  Code2,
  GraduationCap,
  Handshake,
  Images,
  Newspaper,
  PartyPopper,
  Layers,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Sparkles,
  X,
  Monitor,
  Megaphone,
  Building2,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { company, serviceCategories, services } from "../lib/data";
import { serviceIcons } from "../lib/icons";

// Services menu. Items without their own page yet go to /contact.
const megaColumns = [
  ["Web Development", Monitor, [
    ["Website Design & Development", "/services"],
    ["Single Page Websites", "/services/single-page-websites"],
    ["Multi-Page Websites", "/services/multi-page-websites"],
    ["WordPress Development", "/contact"],
    ["E-commerce Development", "/services/ecommerce-websites"],
    ["Shopify Development", "/contact"],
  ]],
  ["Software & Apps", Layers, [
    ["Custom Web Applications", "/contact"],
    ["CRM & ERP Development", "/contact"],
    ["Mobile App Development", "/contact"],
    ["Website Maintenance & Hosting", "/contact"],
  ]],
  ["Digital Marketing", Megaphone, [
    ["SEO Services", "/services/seo"],
    ["Google My Business", "/contact"],
    ["Social Media Marketing", "/services/instagram-handling"],
    ["Google Ads Management", "/services/digital-marketing"],
    ["Digital Marketing Services", "/services/digital-marketing"],
    ["Graphic Design & Branding", "/contact"],
  ]],
  ["Industry Websites", Building2, [
    ["Hotels & Restaurants", "/services/restaurant-hotel-websites"],
    ["Real Estate", "/services/real-estate-websites"],
    ["Schools & Universities", "/services/school-university-websites"],
    ["Retail & E-commerce", "/services/ecommerce-websites"],
    ["Industrial Businesses", "/contact"],
  ]],
];

import { locations } from "../lib/locations";

const footerColumns = [
  ["Services", [
    ["Website Development", "/services"],
    ["E-commerce", "/services/ecommerce-websites"],
    ["Custom Software", "/contact"],
    ["Digital Marketing", "/services/digital-marketing"],
    ["SEO", "/services/seo"],
  ]],
  ["Company", [
    ["About Us", "/about"],
    ["Portfolio", "/gallery"],
    ["Careers", "/careers"],
    ["Contact", "/contact"],
  ]],
];

// Replace the Instagram, Facebook and YouTube links with your own page URLs.
const footerSocial = [
  ["LinkedIn", company.linkedin, "M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.65 4.78 6.1V21h-4v-4.9c0-1.17-.02-2.68-1.63-2.68-1.64 0-1.89 1.28-1.89 2.6V21h-4z"],
  ["Instagram", "https://www.instagram.com/", "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.2 5.6a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4z"],
  ["Facebook", "https://www.facebook.com/", "M14 22v-8h3l.5-3.5H14V8.3c0-1 .4-1.8 1.9-1.8h1.8V3.3A22 22 0 0 0 15 3c-2.7 0-4.5 1.6-4.5 4.6v2.9h-3V14h3v8z"],
  ["YouTube", "https://www.youtube.com/", "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm6 3.5v7l6-3.5z"],
];

const links = [
  ["/about", "About"],
  ["/careers", "Careers"],
  ["/shop", "Shop"],
  ["/news", "News"],
];

// Items inside the "More" scroll-down menu
const moreLinks = [
  ["/mous", "MoUs", Handshake],
  ["/blog", "Blogs", Newspaper],
  ["/internships", "Internships", GraduationCap],
  ["/gallery", "Gallery", Images],
  ["/life-at-bizbein", "Life at BizBein", PartyPopper],
  // ["/genz", "Gen Z", Sparkles], // hidden for now
];

function Logo({ size = 36 }) {
  return (
    <Link href="/" className="logo" aria-label="BizBein InfoTech home">
      <Image src="/images/bizbein-infotech-logo.png" alt="BizBein InfoTech" width={186} height={56} priority />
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
              className={`navitem split${megaOpen ? " open" : ""}`}
              onMouseEnter={() => window.innerWidth > 980 && setMegaOpen(true)}
              onMouseLeave={() => window.innerWidth > 980 && setMegaOpen(false)}
            >
              <Link
                href="/services"
                className={`navlink${servicesActive ? " on" : ""}`}
                onClick={() => {
                  setMegaOpen(false);
                  setMobileOpen(false);
                }}
              >
                Services
              </Link>
              <button
                className="caret"
                aria-label="Show services menu"
                aria-expanded={megaOpen}
                aria-controls="services-menu"
                onClick={() => {
                  setMoreOpen(false);
                  setMegaOpen(!megaOpen);
                }}
              >
                <ChevronDown size={16} aria-hidden="true" />
              </button>
              <div className="mega" id="services-menu">
                {megaColumns.map(([title, ColIcon, items]) => (
                  <div className="mega-col" key={title}>
                    <p className="mega-heading">
                      <ColIcon size={28} strokeWidth={1.8} aria-hidden="true" /> {title}
                    </p>
                    <div className="mega-list">
                      {items.map(([label, href]) => (
                        <Link
                          key={label}
                          href={href}
                          className="mega-item"
                          onClick={() => { setMegaOpen(false); setMobileOpen(false); }}
                        >
                          {label}
                          <ChevronRight size={17} aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
                <div className="mega-foot">
                  <span className="flex flex-wrap items-center gap-x-5 gap-y-1">
                    Need help choosing a service?
                    <span>
                      Contact us:{" "}
                      <a className="!border-0 !p-0 !text-[length:inherit] !text-[#f8b50e] hover:underline" href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}>
                        {company.phone}
                      </a>
                    </span>
                  </span>
                  <span className="mega-foot-links">
                    {[["/services", "View All Services"], ["/contact", "Get a Free Quote"]].map(([href, label]) => (
                      <Link key={href} href={href} onClick={() => { setMegaOpen(false); setMobileOpen(false); }}>
                        {label}
                      </Link>
                    ))}
                  </span>
                </div>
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
                {moreLinks.map(([href, label, Icon]) => (
                  <Link
                    key={href}
                    href={href}
                    aria-current={pathname.startsWith(href) ? "page" : undefined}
                  >
                    <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#f8b50e] text-[#1e263d]">
                      <Icon className="!h-[18px] !w-[18px]" />
                    </span>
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

export function Footer() {
  return (
    <footer className="foot bf">
      <div className="wrap">
        <div className="bf-main">
          <div>
            <Link href="/" className="logo">
              <Image src="/images/bizbein-infotech-logo-light.png" alt="BizBein InfoTech" width={212} height={64} />
            </Link>
            <p>Web, software and digital marketing solutions.</p>
            <div className="bf-social">
              {footerSocial.map(([label, href, path]) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>
                  <svg viewBox="0 0 24 24" width="19" height="19" fill="currentColor" fillRule="evenodd" aria-hidden="true">
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
          {footerColumns.map(([title, items]) => (
            <nav aria-label={title} key={title}>
              <h3>{title}</h3>
              <ul>
                {items.map(([label, href]) => (
                  <li key={label}><Link href={href}>{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
          <div>
            <h3>Contact</h3>
            <ul className="bf-contact">
              <li><MapPin size={20} aria-hidden="true" /><span>Zirakpur, Chandigarh<br />Tricity, India</span></li>
              <li><Phone size={19} aria-hidden="true" /><a href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}>Call us</a></li>
              <li><Mail size={20} aria-hidden="true" /><a href={`mailto:${company.email}`}>Email us</a></li>
            </ul>
          </div>
        </div>
        <nav aria-label="Locations" style={{ display: "flex", flexWrap: "wrap", gap: "8px 24px", padding: "16px 0", borderTop: "1px solid rgba(250,248,243,.14)" }}>
          {locations.map((l) => (
            <Link key={l.slug} href={`/locations/${l.slug}`}>Website Design in {l.city}</Link>
          ))}
        </nav>
        <div className="foot-bottom">
          <span>© {company.name}. All rights reserved.</span>
          <span>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms &amp; Conditions</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
