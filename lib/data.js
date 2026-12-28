export const company = {
  name: "BizBein Technologies",
  shortName: "BizBein",
  city: "Zirakpur, Punjab, India",
  address: "SCO 42, Second Floor, VIP Road, Zirakpur, SAS Nagar (Mohali), Punjab 140603",
  email: "info@bizbein.com",
  phone: "+91-98765-43210",
  whatsapp: "919876543210",
  site: "https://www.bizbein.com",
  linkedin: "https://www.linkedin.com/company/bizbein-innovations/",
  mapEmbedUrl:
    "https://www.google.com/maps?q=VIP+Road,+Zirakpur,+Punjab+140603&output=embed",
  group: [
    "BizBein Technologies (Zirakpur HQ)",
    "modivs.com",
  ],
};

// NOTE: placeholder figures carried over from the original site. Replace with your real numbers.
export const stats = [
  ["100+", "Projects delivered"],
  ["30+", "Business clients"],
  ["4+", "Industries served"],
  ["9+", "Services offered"],
];

// The three groups shown on the home and services pages
export const serviceCategories = [
  {
    id: "websites",
    title: "Website Development",
    blurb: "Choose a focused one-pager or a full multi-page business website.",
  },
  {
    id: "industry",
    title: "Websites for Your Industry",
    blurb: "Purpose-built websites with the features your type of business actually needs.",
  },
  {
    id: "marketing",
    title: "Grow Your Business Online",
    blurb: "Get found, get followed and get leads with ongoing marketing support.",
  },
];

export const services = [
  // ---------- Website Development ----------
  {
    slug: "single-page-websites",
    demoUrl: "/demo/fitness",
    category: "websites",
    title: "Single Page Websites",
    summary:
      "One clean, fast page that tells your story, shows your offer and gets visitors to call or message you.",
    timeline: "3–7 days",
    stack: ["Next.js / React", "Responsive design", "WhatsApp & call buttons", "Google Maps", "Google Analytics"],
    deliverables: [
      "Hero, about, services, gallery, testimonials and contact sections on one page",
      "Mobile-first design with click-to-call, WhatsApp and enquiry form",
      "Basic on-page SEO, fast loading and free SSL setup guidance",
    ],
    idealFor:
      "New businesses, freelancers, consultants, event or campaign launches and personal brands.",
  },
  {
    slug: "multi-page-websites",
    demoUrl: "/demo/alder-and-vale",
    category: "websites",
    title: "Multi-Page Websites",
    summary:
      "A complete business website with separate pages for services, about, blog, gallery and contact.",
    timeline: "2–4 weeks",
    stack: ["Next.js / React", "Admin or CMS panel", "Blog", "Contact & lead forms", "Google Search Console"],
    deliverables: [
      "Custom design for 5–15 pages (Home, About, Services, Gallery, Blog, Contact and more)",
      "Easy content updates through an admin panel or CMS",
      "SEO-ready structure: page titles, meta tags, sitemap and schema markup",
    ],
    idealFor:
      "Established businesses, clinics, manufacturers, agencies and service companies that need depth and credibility.",
  },

  // ---------- Industry websites ----------
  {
    slug: "restaurant-hotel-websites",
    demoUrl: "/demo/restaurant",
    category: "industry",
    title: "Restaurant & Hotel Websites",
    summary:
      "Appetising, mobile-friendly websites with menus, room details, galleries and direct booking enquiries.",
    timeline: "2–4 weeks",
    stack: ["Digital menu / QR menu", "Booking enquiry form", "Google Maps & reviews", "Swiggy / Zomato links", "Photo & video gallery"],
    deliverables: [
      "Restaurants: online menu, table reservation, offers, gallery and order links",
      "Hotels: room types, tariff, amenities, availability enquiry and nearby attractions",
      "Google Business Profile linking and review showcase",
    ],
    idealFor:
      "Restaurants, cafés, cloud kitchens, banquet halls, hotels, resorts, guest houses and homestays.",
  },
  {
    slug: "real-estate-websites",
    demoUrl: "https://www.westernrealestates.com/",
    category: "industry",
    title: "Real Estate Websites",
    summary:
      "Property showcase websites that turn browsing buyers into qualified leads.",
    timeline: "3–6 weeks",
    stack: ["Property listings & filters", "Lead capture forms", "Maps & location pages", "Virtual tour / video embeds", "EMI calculator"],
    deliverables: [
      "Searchable listings by location, price, type and BHK with detail pages",
      "Project pages with floor plans, brochures, amenities and site-visit booking",
      "Lead forms with instant email and WhatsApp notification to your sales team",
    ],
    idealFor:
      "Property dealers, builders, developers, real estate agents and rental or PG platforms.",
  },
  {
    slug: "ecommerce-websites",
    demoUrl: "/demo/ecommerce",
    category: "industry",
    title: "E-commerce Websites",
    summary:
      "Online stores with product catalogues, cart, secure payments and order management.",
    timeline: "4–8 weeks",
    stack: ["Product catalogue & variants", "Payment gateway (Razorpay / PayU)", "Shipping integration", "GST invoices", "Order dashboard"],
    deliverables: [
      "Product pages, categories, search, filters, cart and checkout",
      "UPI, card and net-banking payments plus Cash on Delivery",
      "Admin panel for products, stock, orders, coupons and customer details",
    ],
    idealFor:
      "Retailers, D2C brands, boutiques, wholesalers and local shops going online.",
  },
  {
    slug: "school-university-websites",
    demoUrl: "/demo/school",
    category: "industry",
    title: "School & University Websites",
    summary:
      "Professional institution websites for admissions, academics, notices and parent or student communication.",
    timeline: "3–6 weeks",
    stack: ["Admission enquiry / form", "Notice board & events", "Faculty & department pages", "Gallery", "Fee & result links"],
    deliverables: [
      "Courses, departments, faculty, facilities, gallery and campus pages",
      "Online admission enquiry with automatic email notification",
      "Notice, circular and event sections that staff can update without a developer",
    ],
    idealFor:
      "Schools, colleges, universities, coaching institutes and play schools.",
  },

  // ---------- Marketing ----------
  {
    slug: "instagram-handling",
    category: "marketing",
    title: "Instagram Handling",
    summary:
      "We run your Instagram for you: content, posting, engagement and growth, every month.",
    timeline: "Monthly",
    stack: ["Content calendar", "Reels, posts & stories", "Captions & hashtags", "Community management", "Insights reporting"],
    deliverables: [
      "Monthly content plan with designed posts, carousels, reels and stories",
      "Scheduled posting, caption writing, hashtag research and comment/DM replies",
      "Monthly performance report with reach, engagement and follower growth",
    ],
    idealFor:
      "Restaurants, hotels, boutiques, real estate brands, institutions and local businesses building an audience.",
  },
  {
    slug: "seo",
    category: "marketing",
    title: "SEO (Search Engine Optimization)",
    summary:
      "Get found on Google when customers search for what you sell, locally and nationally.",
    timeline: "Monthly (3–6 months to see strong results)",
    stack: ["Google Search Console", "GA4", "Keyword research", "Local SEO / Google Business Profile", "Technical audit"],
    deliverables: [
      "Full website SEO audit with keyword research and competitor analysis",
      "On-page, technical and content optimization, plus local SEO and Google Business Profile setup",
      "Monthly ranking, traffic and lead report with next-step recommendations",
    ],
    idealFor:
      "Any business that wants steady enquiries from Google without paying for every click.",
  },
  {
    slug: "digital-marketing",
    category: "marketing",
    title: "Digital Marketing",
    summary:
      "Paid ads, landing pages and lead campaigns that bring measurable enquiries and sales.",
    timeline: "Monthly",
    stack: ["Meta (Facebook & Instagram) Ads", "Google Ads", "Landing pages", "Email & WhatsApp campaigns", "GA4 tracking"],
    deliverables: [
      "Campaign strategy, ad creatives and audience targeting for Meta and Google",
      "High-converting landing pages with conversion tracking",
      "Weekly optimization and a clear monthly report on leads and cost per lead",
    ],
    idealFor:
      "Businesses that want fast lead generation, product launches, seasonal offers or admissions drives.",
  },
];

export const processSteps = [
  ["01", "Discuss", "A short call to understand your business, audience and goals."],
  ["02", "Design", "We share a layout or plan and refine it with your feedback."],
  ["03", "Build", "Development or campaign setup with regular progress updates."],
  ["04", "Launch & support", "Go-live, training for your team and ongoing support."],
];

export const team = [
  {
    name: "Divyansh Dhiman",
    photo: "/images/team/divyansh-dhiman.jpg",
    role: "Founder and CEO",
    bio: "Social entrepreneur based in Chandigarh and founder of Modiv's Education India. He established BizBein Innovations in 2019 and works to give young people hands-on, industry-ready skills. As Founder and CEO of BizBein Technologies, he leads a team that provides website development and digital marketing services, including SEO and Instagram handling, to help businesses grow online.",
  },
  {
    name: "Khushi Aggarwal",
    photo: "/images/team/khushi-aggarwal.jpg",
    role: "Frontend Developer",
    bio: "Designs and develops engaging, responsive and user-friendly website interfaces. Specialises in UI/UX design, frontend development and page integration, creating seamless digital experiences that combine functionality with modern design.",
  },
  {
    name: "Luxman Kumar",
    photo: "/images/team/luxman-kumar.jpg",
    role: "Backend Developer",
    bio: "Manages backend functionality, database integration and website performance. Builds reliable data management systems, keeps website components communicating smoothly and tests to maintain quality.",
  },
];

// NOTE: carried over from the original site. Please confirm these are accurate before publishing.
export const awards = [
  {
    title: "ISO 9001:2015 Certified Organization",
    issuer: "Quality Management Systems",
    year: "2024",
    detail: "Certified processes for software and website delivery.",
  },
  {
    title: "MSME & Startup Recognized IT Partner",
    issuer: "Ministry of MSME, Govt. of India",
    year: "2023",
    detail: "Registered technology services enterprise in Punjab.",
  },
];

export const blogPosts = [
  {
    slug: "single-page-vs-multi-page-website",
    title: "Single-Page or Multi-Page Website: Which One Does Your Business Need?",
    date: "2026-12-10",
    category: "Websites",
    readTime: "4 min read",
    excerpt:
      "A simple way to choose between a one-page site and a full website based on your goals, budget and how customers find you.",
    content: [
      "A single-page website puts everything on one scrollable page: who you are, what you offer, proof that you are trusted and a way to contact you. It is quick to build, easy for visitors to read on a phone and works well when you offer one or two things.",
      "A multi-page website gives each topic its own page. That matters when you have many services, products, locations or articles, and when you want Google to rank separate pages for separate searches.",
      "As a rule of thumb: choose a single page to launch fast and test your idea, and choose a multi-page site when you want to rank on Google for several services or need space to build trust with detailed content. You can always start with one page and grow into a full site later.",
    ],
  },
  {
    slug: "what-every-restaurant-and-hotel-website-needs",
    title: "What Every Restaurant & Hotel Website Needs to Get More Bookings",
    date: "2026-12-03",
    category: "Hospitality",
    readTime: "4 min read",
    excerpt:
      "Menus, photos, maps and a one-tap booking button: the essentials that turn visitors into guests.",
    content: [
      "Guests decide quickly. Most people looking for a place to eat or stay are on their phone, standing or sitting somewhere else, and they want answers in seconds.",
      "Your website should show an up-to-date menu or room list with real photos, your address with a map, opening hours, contact numbers and a clear call-to-action such as Reserve a Table or Check Availability.",
      "Add recent Google reviews, links to your Instagram and a fast mobile experience. Then make sure your Google Business Profile matches your website so people find consistent information everywhere.",
    ],
  },
  {
    slug: "local-seo-basics-for-tricity-businesses",
    title: "Local SEO Basics for Businesses in Zirakpur, Mohali & Chandigarh",
    date: "2026-11-24",
    category: "SEO",
    readTime: "5 min read",
    excerpt:
      "Five practical steps to appear when nearby customers search for your services on Google.",
    content: [
      "Local SEO helps your business show up when someone searches for a service near them. For many businesses it is the quickest and most affordable source of new enquiries.",
      "Start with a complete Google Business Profile: correct name, address, phone, categories, photos and opening hours. Ask happy customers for reviews and reply to every one.",
      "Next, make sure your website mentions the areas you serve, loads quickly on mobile and has a separate page for each main service. Keep your business details identical everywhere online. Results take time, so track enquiries month by month.",
    ],
  },
];
