const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  webpack(config) {
    config.resolve.alias["@"] = path.resolve(__dirname);
    return config;
  },
  // Static demo sites live in public/demo; Next.js does not serve index.html for a folder.
  async redirects() {
    return [
      // Gen Z page hidden for now: delete this line to bring it back.
      { source: "/genz", destination: "/", permanent: false },
      { source: "/demo/restaurant", destination: "/demo/restaurant/index.html", permanent: false },
      { source: "/demo/hotel", destination: "/demo/hotel/index.html", permanent: false },
      { source: "/demo/school", destination: "/demo/school/index.html", permanent: false },
      { source: "/demo/fitness", destination: "/demo/fitness/index.html", permanent: false },
      { source: "/demo/alder-and-vale", destination: "/demo/alder-and-vale/index.html", permanent: false },
      { source: "/demo/ecommerce", destination: "/demo/ecommerce/index.html", permanent: false },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "firebasestorage.googleapis.com" },
      { protocol: "https", hostname: "storage.googleapis.com" },
    ],
  },
};

module.exports = nextConfig;
