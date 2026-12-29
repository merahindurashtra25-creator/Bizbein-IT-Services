// Page-specific content for each service. Edit freely.
const x = (tagline, steps, faqs) => ({ tagline, steps, faqs });

// Extra FAQs per service
const moreFaqs = {
  "single-page-websites": [
    ["What sections are included?", "Hero, about, services, gallery, testimonials and contact."],
    ["Can visitors call or WhatsApp me directly?", "Yes, with tap-to-call and WhatsApp buttons."],
    ["Is SEO included?", "Basic on-page SEO is included."],
  ],
  "multi-page-websites": [
    ["Which pages can I have?", "Home, About, Services, Gallery, Blog, Contact and others you need."],
    ["Can I publish a blog?", "Yes, a blog can be included."],
    ["Is the site ready for SEO?", "It includes page titles, meta tags, a sitemap and schema markup."],
  ],
  "restaurant-hotel-websites": [
    ["Can guests reserve a table online?", "They can send the date, time and party size as a reservation enquiry."],
    ["Can I show room types and tariffs?", "Yes, with amenities and photos."],
    ["Can you link my delivery listings?", "Yes, Swiggy and Zomato links can be added."],
  ],
  "real-estate-websites": [
    ["Can I add floor plans and brochures?", "Yes, on project pages."],
    ["Can buyers book a site visit?", "They can request a visit date."],
    ["Is there an EMI calculator?", "Yes, one can be included."],
  ],
  "ecommerce-websites": [
    ["Which payment gateways do you use?", "Razorpay or PayU."],
    ["Can I create GST invoices?", "Yes, GST invoicing can be included for each order."],
    ["Can I run discounts?", "Yes, using coupons from the admin panel."],
  ],
  "school-university-websites": [
    ["Which pages can the website have?", "Courses, departments, faculty, facilities, gallery and campus pages."],
    ["Can we link fees and results?", "Yes, links to fee details and results can be added."],
    ["Do you work with coaching institutes and play schools?", "Yes."],
  ],
  "instagram-handling": [
    ["What do you post?", "Designed posts, carousels, reels and stories."],
    ["Do you write captions and hashtags?", "Yes, both are included."],
    ["What is in the monthly report?", "Reach, engagement and follower growth."],
  ],
  "seo": [
    ["What does the SEO audit cover?", "Your website, keywords and competitors."],
    ["Do you set up Google Business Profile?", "Yes, as part of local SEO."],
    ["What is reported each month?", "Rankings, traffic, leads and next steps."],
  ],
  "digital-marketing": [
    ["Do you design the ad creatives?", "Yes, along with audience targeting."],
    ["Will you build landing pages?", "Yes, with conversion tracking."],
    ["How often are campaigns optimised?", "Weekly, with a clear monthly report."],
  ],
};

const websiteFaqs = [
  ["How do I get a quote?", "Use the form on this page. We start with a free call and send a written plan."],
  ["How long does it take?", "See the typical timeline in At a glance. Your written plan confirms the schedule."],
  ["Do you support the website after launch?", "Yes. We offer ongoing support after it goes live."],
];

const marketingFaqs = [
  ["How do I get a quote?", "Use the form on this page. We start with a free call and send a written plan."],
  ["Is this a monthly service?", "Yes. It runs monthly, as agreed in your Statement of Work."],
  ["Do you guarantee followers, rankings or sales?", "No. Results depend on many factors, so we do not guarantee figures."],
];

export const serviceExtras = {
  "single-page-websites": x("One page that gets you calls",
    ["Share your offer and photos", "We design the page sections", "Go live with call and WhatsApp buttons"],
    [["Can I add more pages later?", "Yes. A one-page site can be expanded into a multi-page website."], ["What should I send you?", "Your logo, photos, services and contact details."]]),
  "multi-page-websites": x("Show the full depth of your business",
    ["Plan your pages and content", "Design and build with an admin panel", "Launch and train your team"],
    [["How many pages do I get?", "Typically 5 to 15, depending on your business."], ["Can I edit content myself?", "Yes, through the admin panel or CMS."]]),
  "restaurant-hotel-websites": x("Fill more tables and rooms",
    ["Send your menu or room details", "We build the menu, gallery and booking enquiry", "Link Google, Swiggy and Zomato"],
    [["Can I have a QR menu?", "Yes, a digital QR menu can be included."], ["Do you handle bookings?", "The site collects table and room booking enquiries."]]),
  "real-estate-websites": x("Turn property browsers into site visits",
    ["Share your listings and projects", "We build search, filters and project pages", "Leads reach your sales team"],
    [["Can buyers filter properties?", "Yes, by location, price, type and BHK."], ["How will I receive leads?", "By instant email and WhatsApp notification."]]),
  "ecommerce-websites": x("Sell online, day and night",
    ["Share your catalogue", "We set up the store and payments", "Test orders, then launch"],
    [["Which payments are supported?", "UPI, cards, net banking and Cash on Delivery."], ["Can I manage stock?", "Yes, from the admin panel along with orders and coupons."]]),
  "school-university-websites": x("Make admissions and notices easy",
    ["Collect course and campus details", "We build academics, gallery and admission pages", "Train staff to post notices"],
    [["Can staff post notices?", "Yes, without needing a developer."], ["Can parents apply online?", "They can send an admission enquiry online."]]),
  "instagram-handling": x("A feed that stays active without you",
    ["Agree a monthly content plan", "We design, post and reply", "Review the monthly report"],
    [["Do you make reels?", "Yes, reels are part of the content plan."], ["Do you reply to messages?", "Yes, we handle comments and DMs."]]),
  "seo": x("Be found when customers search",
    ["Audit your site and competitors", "Fix pages and set up local SEO", "Track rankings and leads monthly"],
    [["How soon will I see results?", "Strong results usually take 3 to 6 months."], ["Do you guarantee a number one rank?", "No one can guarantee that. We report progress every month."]]),
  "digital-marketing": x("Ads that bring measurable enquiries",
    ["Set goals and audience", "Launch ads and landing pages", "Optimise weekly and report monthly"],
    [["Is the ad budget included?", "Please confirm this in your written plan before starting."], ["Which platforms do you use?", "Meta (Facebook and Instagram) and Google Ads."]]),
};

const marketing = ["instagram-handling", "seo", "digital-marketing"];
for (const [slug, extra] of Object.entries(serviceExtras)) {
  extra.faqs.push(...moreFaqs[slug], ...(marketing.includes(slug) ? marketingFaqs : websiteFaqs));
}

// Feature cards shown on each service page: [title, description]
export const serviceHighlights = {
  "single-page-websites": [
    [
      "Clear hero section",
      "Say what you do and where, in the first screen."
    ],
    [
      "Services at a glance",
      "Short cards for your main offers and prices."
    ],
    [
      "Photo gallery",
      "Show your work, shop or team."
    ],
    [
      "Customer reviews",
      "Let happy customers speak for you."
    ],
    [
      "One-tap contact",
      "Call and WhatsApp buttons always within reach."
    ],
    [
      "Map and hours",
      "Help visitors find you and visit at the right time."
    ]
  ],
  "multi-page-websites": [
    [
      "Home page",
      "A quick overview that guides visitors to the right page."
    ],
    [
      "About page",
      "Your story, team and experience."
    ],
    [
      "Service pages",
      "A separate page for each service, with its own enquiry button."
    ],
    [
      "Blog and news",
      "Publish updates and answer common questions."
    ],
    [
      "Gallery",
      "Projects, products and premises in one place."
    ],
    [
      "Contact page",
      "Form, map, phone and WhatsApp together."
    ]
  ],
  "restaurant-hotel-websites": [
    [
      "Digital menu",
      "Dishes, prices and categories that are easy to read on a phone."
    ],
    [
      "Table reservations",
      "Guests send the date, time and party size."
    ],
    [
      "Room showcase",
      "Room types, amenities and tariffs with photos."
    ],
    [
      "Food and space gallery",
      "Let guests see the plates and the ambience."
    ],
    [
      "Offers and events",
      "Promote festive menus, banquets and packages."
    ],
    [
      "Directions and reviews",
      "Google Maps and reviews to build trust."
    ]
  ],
  "real-estate-websites": [
    [
      "Property listings",
      "Photos, price, size and location for every property."
    ],
    [
      "Smart filters",
      "Buyers narrow results by location, budget and BHK."
    ],
    [
      "Project pages",
      "Floor plans, amenities and brochures."
    ],
    [
      "Site visit booking",
      "Interested buyers request a date to visit."
    ],
    [
      "EMI calculator",
      "Buyers estimate monthly payments."
    ],
    [
      "Virtual tours",
      "Embed walkthrough videos of your properties."
    ]
  ],
  "ecommerce-websites": [
    [
      "Product catalogue",
      "Categories, variants and clear photos."
    ],
    [
      "Search and filters",
      "Shoppers find the right item quickly."
    ],
    [
      "Easy checkout",
      "A simple cart with UPI, cards and Cash on Delivery."
    ],
    [
      "Order management",
      "See new, packed and delivered orders in one panel."
    ],
    [
      "Coupons and offers",
      "Run discounts for festivals and launches."
    ],
    [
      "GST invoices",
      "Invoices generated for each order."
    ]
  ],
  "school-university-websites": [
    [
      "Admissions",
      "Courses, eligibility and an online enquiry form."
    ],
    [
      "Notice board",
      "Staff post circulars and updates themselves."
    ],
    [
      "Faculty and departments",
      "Introduce your teachers and streams."
    ],
    [
      "Campus gallery",
      "Classrooms, labs, sports and events."
    ],
    [
      "Events calendar",
      "Keep parents and students informed."
    ],
    [
      "Fees and results",
      "Links to fee details and results."
    ]
  ],
  "instagram-handling": [
    [
      "Content calendar",
      "Know what goes live and when."
    ],
    [
      "Reels",
      "Short videos built around your products and people."
    ],
    [
      "Posts and carousels",
      "Designed in your brand colours."
    ],
    [
      "Stories",
      "Polls, offers and behind-the-scenes moments."
    ],
    [
      "Replies",
      "Comments and messages answered for you."
    ],
    [
      "Monthly report",
      "Reach, engagement and follower changes."
    ]
  ],
  "seo": [
    [
      "Website audit",
      "Find the technical issues holding pages back."
    ],
    [
      "Keyword research",
      "Learn what your customers actually search."
    ],
    [
      "On-page fixes",
      "Better titles, headings and descriptions."
    ],
    [
      "Local SEO",
      "A well set up Google Business Profile."
    ],
    [
      "Helpful content",
      "Pages that answer customer questions."
    ],
    [
      "Progress reports",
      "Rankings, traffic and leads each month."
    ]
  ],
  "digital-marketing": [
    [
      "Audience targeting",
      "Reach people by location, age and interest."
    ],
    [
      "Ad creatives",
      "Images, videos and copy made for each campaign."
    ],
    [
      "Landing pages",
      "A focused page that turns clicks into enquiries."
    ],
    [
      "Conversion tracking",
      "See which ads bring leads."
    ],
    [
      "Follow-up campaigns",
      "Stay in touch by email and WhatsApp."
    ],
    [
      "Clear reporting",
      "Leads and cost per lead, explained simply."
    ]
  ]
};
