import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep article metadata in the initial head for crawlers and social previews.
  htmlLimitedBots: /.*/,
  async redirects() {
    // Legacy WordPress paths reported in Search Console, grouped by replacement.
    const replacements = {
      "/menu": [
        "experience-the-ultimate-pork-dishes-at-yan-long",
        "chinese-bbq-in-phuket-at-yan-long-phuket",
        "category/barbecue",
        "category/char-siu",
        "enjoy-crispy-pork-at-yan-long-phuket",
        "category/crispy-pork",
        "category/must-try-dishes",
      ],
      "/atelier": [
        "food-well-told",
        "about",
        "best-cantonese-food-in-phuket-yan-long-restauant",
        "category/cantonese-food",
      ],
      "/rooms": [
        "elegant-and-instagram-worthy-atmosphere",
        "private-function",
        "best-private-event-venue-in-phuket-yan-long",
        "category/special-days",
        "category/business-dinner",
      ],
      "/": [
        "authentic-chinese-restaurant-in-phuket-yan-long",
        "chinese-restaurant-in-phuket-old-town-experience",
        "best-chinese-fine-dining-restaurant-in-phuket",
      ],
      "/blog/what-to-order-at-yan-long-phuket": [
        "ultimate-night-feast-what-to-order-at-yan-long",
        "top-5-dishes-to-try-at-yan-long-phuket",
        "category/night-feast",
      ],
      "/dim-sum": [
        "top-spot-for-chinese-lunch-in-old-phuket-town",
        "category/lunch",
      ],
      "/blog": ["blog/page/2", "category/phuket-old-town"],
      "/blog/family-dining-phuket-old-town": [
        "memorable-family-dinner-at-yan-long-phuket",
      ],
      "/blog/choosing-chinese-seafood-phuket": [
        "chinese-seafood-restaurant-in-phuket-old-town",
      ],
      "/blog/peking-duck-phuket": [
        "peking-duck-in-phuket-authentic-chinese-flavors",
      ],
      "/sitemap.xml": ["sitemap_index.xml"],
    };
    return Object.entries(replacements).flatMap(([destination, paths]) =>
      paths.map((path) => ({
        source: "/" + path,
        destination,
        permanent: true,
      })),
    );
  },
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
};

export default nextConfig;
