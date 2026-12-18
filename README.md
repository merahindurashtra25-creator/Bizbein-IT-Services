# BizBein Innovations Pvt. Ltd. Website

Next.js 14 (App Router, JavaScript) website for **BizBein Innovations Pvt. Ltd.** (Zirakpur, Punjab). The site presents only the IT services the company offers.

## Services shown
- **Website Development**: Single Page Websites, Multi-Page Websites
- **Websites for Your Industry**: Restaurant & Hotel, Real Estate, E-commerce, School & University
- **Grow Online**: Instagram Handling, SEO, Digital Marketing

## Pages
Home, Services (`/services`, `/services/[slug]`), About, Blog (`/blog`, `/blog/[slug]`), Contact, Privacy Policy, Terms, 404 and a Firebase-protected Admin page (`/admin`) that lists contact enquiries.

## Backend
- `POST /api/contact`: saves the enquiry to Firestore and sends a Resend email notification (rate-limited, reCAPTCHA-protected)
- `GET /api/admin/overview`: admin-only list of enquiries

## Editing content
Almost all text lives in **`lib/data.js`**: services, stats, team, awards, blog posts and company details. Add or edit a service there and its pages, navigation, footer links, contact dropdown and sitemap update automatically. Icons are mapped per service in `lib/icons.js`.

## Local setup
1. Copy `.env.example` to `.env.local` and fill in keys (the site runs without them; enquiries are then held in memory only).
2. Run:
   ```bash
   npm install
   npm run dev
   ```

## Deployment
Push to GitHub, import the repo in Vercel, add the environment variables from `.env.example`, and attach your domain.
