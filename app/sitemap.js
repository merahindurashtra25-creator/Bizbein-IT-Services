import { blogPosts, services } from "../lib/data";
import { locations } from "../lib/locations";

export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://www.bizbein.com";
  const staticRoutes = [
    "",
    "/services",
    "/about",
    "/contact",
    "/blog",
    "/careers",
    "/shop",
    "/news",
    "/mous",
    "/internships",
    "/gallery",
    "/life-at-bizbein",
    // "/genz", // hidden for now
    "/privacy-policy",
    "/terms",
    ...locations.map((l) => `/locations/${l.slug}`),
  ].map((route) => ({
    url: `${base}${route}`,
    lastModified: new Date(),
  }));

  const serviceRoutes = services.map((s) => ({
    url: `${base}/services/${s.slug}`,
    lastModified: new Date(),
  }));

  const blogRoutes = blogPosts.map((b) => ({
    url: `${base}/blog/${b.slug}`,
    lastModified: new Date(b.date),
  }));

  return [...staticRoutes, ...serviceRoutes, ...blogRoutes];
}
