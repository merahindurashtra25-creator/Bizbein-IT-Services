import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/figtree";
import "./globals.css";
import Analytics from "../components/Analytics";
import { Footer, Header } from "../components/Chrome";
import { ScrollProgressBar } from "../components/MotionPrimitives";
import WhatsAppButton from "../components/WhatsAppButton";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.bizbein.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "BizBein Innovations | Website Development & Digital Marketing in Zirakpur",
    template: "%s | BizBein Innovations",
  },
  description:
    "Single-page and multi-page websites for restaurants, hotels, real estate, e-commerce and schools, plus Instagram handling, SEO and digital marketing from Zirakpur, Punjab.",
  keywords: [
    "BizBein Innovations",
    "website development Zirakpur",
    "web design Mohali Chandigarh",
    "restaurant website",
    "hotel website",
    "real estate website",
    "ecommerce website development",
    "school website design",
    "Instagram handling",
    "SEO services Punjab",
    "digital marketing agency Zirakpur",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "BizBein Innovations Pvt. Ltd.",
    title: "BizBein Innovations | Websites & Digital Marketing",
    description:
      "Websites for restaurants, hotels, real estate, e-commerce and schools, plus Instagram, SEO and digital marketing.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BizBein Innovations | Websites & Digital Marketing",
    description:
      "Single-page & multi-page websites, Instagram handling, SEO and digital marketing.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ScrollProgressBar />
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <Header />
        <div id="main-content">{children}</div>
        <Footer />
        <WhatsAppButton />
        <Analytics />
      </body>
    </html>
  );
}
