"use client";
import {
  BarChart3,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Code2,
  Layers,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { company, serviceCategories, services } from "../lib/data";
import { serviceIcons } from "../lib/icons";

const megaCategoryStyles = {
  websites: {
    Icon: Code2,
    iconColor: "#1e263d",
    barColor: "#f8b50e",
    rowBg: "#fff3d6",
    rowHover: "#ffe9b8",
    badgeBg: "#ffe9b8",
    badgeText: "#1e263d",
    arrowColor: "#1e263d",
  },
  industry: {
    Icon: Layers,
    iconColor: "#1e263d",
    barColor: "#f8b50e",
    rowBg: "#fff3d6",
    rowHover: "#ffe9b8",
    badgeBg: "#ffe9b8",
    badgeText: "#1e263d",
    arrowColor: "#1e263d",
  },
  marketing: {
    Icon: BarChart3,
    iconColor: "#1e263d",
    barColor: "#f8b50e",
    rowBg: "#fff3d6",
    rowHover: "#ffe9b8",
    badgeBg: "#ffe9b8",
    badgeText: "#1e263d",
    arrowColor: "#1e263d",
  },
};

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
  ["/genz", "Gen Z"],
];

function Logo({ size = 36 }) {
  return (
    <Link href="/" className="logo" aria-label="BizBein Technologies home">
      <Image src="/images/bizbein-tech-logo.png" alt="BizBein Technologies" width={138} height={56} priority />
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
                {serviceCategories.map((cat) => {
                  const style = megaCategoryStyles[cat.id] || megaCategoryStyles.websites;
                  const CatIcon = style.Icon;
                  const catServices = services.filter((s) => s.category === cat.id);
                  return (
                    <div className="mega-col" key={cat.id}>
                      <div className="mega-head">
                        <span className="mega-cat-title">
                          <CatIcon size={22} color={style.iconColor} aria-hidden="true" />
                          {cat.title}
                        </span>
                        <span className="mega-bar" style={{ background: style.barColor }} />
                      </div>
                      <p className="mega-blurb">{cat.blurb}</p>
                      <div className="mega-list">
                        {catServices.map((s) => {
                          const SvcIcon = serviceIcons[s.slug] || CatIcon;
                          return (
                            <Link
                              key={s.slug}
                              href={`/services/${s.slug}`}
                              className="mega-item"
                              style={{
                                "--row-bg": style.rowBg,
                                "--row-hover": style.rowHover,
                              }}
                              onClick={() => {
                                setMegaOpen(false);
                                setMobileOpen(false);
                              }}
                            >
                              <span className="mega-item-left">
                                <SvcIcon size={18} color={style.iconColor} aria-hidden="true" />
                                <span className="mega-item-title">{s.title}</span>
                              </span>
                              <span className="mega-item-right">
                                <span
                                  className="mega-pill"
                                  style={{
                                    background: style.badgeBg,
                                    color: style.badgeText,
                                  }}
                                >
                                  {s.timeline}
                                </span>
                                <ChevronRight size={15} color={style.arrowColor} aria-hidden="true" />
                              </span>
                            </Link>
                          );
                        })}
                      </div>
                      {cat.id === "websites" && (
                        <ul className="mega-highlights">
                          <li>
                            <CheckCircle2 size={15} color="#6776a9" aria-hidden="true" />
                            <span>Responsive &amp; Modern Design</span>
                          </li>
                          <li>
                            <CheckCircle2 size={15} color="#6776a9" aria-hidden="true" />
                            <span>Fast &amp; Secure Websites</span>
                          </li>
                          <li>
                            <CheckCircle2 size={15} color="#6776a9" aria-hidden="true" />
                            <span>Business Focused Solutions</span>
                          </li>
                        </ul>
                      )}
                    </div>
                  );
                })}
                <svg
                  className="mega-wave"
                  viewBox="0 0 960 64"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M0,42 C180,14 320,62 520,34 C720,6 840,46 960,22 L960,64 L0,64 Z"
                    fill="rgba(243,240,233, 0.55)"
                  />
                  <path
                    d="M0,52 C220,28 420,64 660,36 C810,18 900,48 960,36 L960,64 L0,64 Z"
                    fill="rgba(213,217,232, 0.45)"
                  />
                </svg>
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

export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="nf">
          <div className="nf-brand">
            <Link href="/" className="logo">
              <Image src="/images/bizbein-tech-logo-light.png" alt="BizBein Technologies" width={158} height={64} />
            </Link>
            <p>Websites &amp; digital marketing that grow your business.</p>
            <div className="foot-social">
            <a href={company.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
                <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.05c.53-.95 1.83-1.95 3.77-1.95 4.03 0 4.78 2.65 4.78 6.1V21h-4v-4.9c0-1.17-.02-2.68-1.63-2.68-1.64 0-1.89 1.28-1.89 2.6V21h-4z" />
              </svg>
            </a>
            <a href={`https://wa.me/${company.whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <MessageCircle size={18} aria-hidden="true" />
            </a>
            <a href={`mailto:${company.email}`} aria-label="Email">
              <Mail size={18} aria-hidden="true" />
            </a>
          </div>
          </div>
          <nav aria-label="Services">
            <h3>Services</h3>
            <ul className="nf-services">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`}>{s.title.replace(/ \(.*\)/, "")}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <h3>Company</h3>
            <ul>
              {[...links, ...moreLinks, ["/contact", "Contact"]].map(([href, label]) => (
                <li key={href}>
                  <Link href={href}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <h3>Get in touch</h3>
            <ul>
              <li><MapPin size={16} aria-hidden="true" /><span>{company.address}</span></li>
              <li><Phone size={16} aria-hidden="true" /><a href={`tel:${company.phone.replace(/[^+\d]/g, "")}`}>{company.phone}</a></li>
              <li><Mail size={16} aria-hidden="true" /><a href={`mailto:${company.email}`}>{company.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 {company.name} All rights reserved.</span>
          <span>
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/admin">Admin</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
