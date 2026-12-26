import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import "./fx.css";
import { Interactions } from "../components/Fx";
import Analytics from "../components/Analytics";
import { Footer, Header } from "../components/Chrome";
import { ScrollProgressBar } from "../components/MotionPrimitives";
import WhatsAppButton from "../components/WhatsAppButton";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.bizbein.com";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "BizBein Technologies | Website Design & Development Company in Chandigarh",
    template: "%s | BizBein Technologies",
  },
  description:
    "Website designing, web development, e-commerce development, digital marketing and SEO for businesses in Chandigarh, Mohali and Zirakpur.",
  keywords: [
    "BizBein Technologies",
    "website development Zirakpur",
    "web design Mohali Chandigarh",
    "restaurant website",
    "hotel website",
    "real estate website",
    "ecommerce website development",
    "website design and development company in Chandigarh",
    "website designing",
    "web development",
    "digital marketing and SEO",
    "school website design",
    "Instagram handling",
    "SEO services Punjab",
    "digital marketing agency Zirakpur",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteUrl,
    siteName: "BizBein Technologies",
    title: "BizBein Technologies | Websites & Digital Marketing",
    description:
      "Websites for restaurants, hotels, real estate, e-commerce and schools, plus Instagram, SEO and digital marketing.",
  },
  twitter: {
    card: "summary_large_image",
    title: "BizBein Technologies | Websites & Digital Marketing",
    description:
      "Single-page & multi-page websites, Instagram handling, SEO and digital marketing.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ScrollProgressBar />
        <Interactions />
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
