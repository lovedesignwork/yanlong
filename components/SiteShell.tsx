import WebsiteChat from "@/components/WebsiteChat";
import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "@/app/globals.css";
import "@/app/dining.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { GoogleAnalytics } from "@/components/GoogleAnalytics";
import {
  SITE_URL,
  SITE_NAME,
  restaurantSchema,
  websiteSchema,
} from "@/lib/seo";

// Self-hosted via next/font — no render-blocking external <link>, no layout shift.
const serif = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const siteMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  verification: {
    other: { "msvalidate.01": "FA3F31AAD5E1B69139816E257C6654E0" },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  category: "restaurant",
};

export function SiteShell({
  children,
  thai = false,
}: {
  children: React.ReactNode;
  thai?: boolean;
}) {
  return (
    <html
      lang={thai ? "th" : "en"}
      className={`${serif.variable} ${sans.variable}`}
    >
      <head>
        <JsonLd data={[restaurantSchema(thai), websiteSchema()]} />
      </head>
      <body>
        <Nav thai={thai} />
        <main>{children}</main>
        <Footer thai={thai} />
        <WebsiteChat thai={thai} />
        <GoogleAnalytics />
      </body>
    </html>
  );
}
