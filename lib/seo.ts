import { HOUSE, SIGNATURE_PLATES } from "@/lib/content";
import { SITE_NAME, SITE_URL, abs, pages, thaiPath } from "./pages";
export * from "./pages";

export const GEO = { latitude: 7.8829412, longitude: 98.3950475 } as const;
export const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=Yan+Long+Phuket&query_place_id=ChIJedma9fgxUDARGO08O81ujaw";
export const socials = [
  "https://www.facebook.com/yanlongphuket/",
  "https://www.instagram.com/yanlongphuket/",
  "https://page.line.me/yanlong",
];

export const CONTACT = {
  telephone: "+66611729697",
  telephoneDisplay: HOUSE.phone,
  email: "yanlong@royalphuketcity.com",
  line: HOUSE.line,
  streetAddress:
    "154 Phang-Nga Road, Room 9, 1st Floor, Royal Phuket City Hotel",
  addressLocality: "Talat Yai, Mueang Phuket District",
  addressRegion: "Phuket",
  postalCode: "83000",
  addressCountry: "TH",
} as const;

export function restaurantSchema(thai = false) {
  const path = thai ? thaiPath : (p: string) => p;
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": SITE_URL + "/#restaurant",
    name: SITE_NAME,
    alternateName: [
      "Yan Long Phuket",
      "หยานหลง ภัตตาคารจีน",
      "Yan Long Phuket - An Authentic Chinese Restaurant",
    ],
    description: pages["/"][thai ? 3 : 1],
    url: abs(),
    telephone: CONTACT.telephone,
    email: CONTACT.email,
    image: [
      abs("/images/yan-long-phuket.jpg"),
      abs("/images/NEW/Peking Duck.jpg"),
      abs("/images/NEW/Private room1.jpg"),
    ],
    logo: abs("/yan-long-logo.png"),
    servesCuisine: ["Cantonese", "Chinese", "Dim Sum"],
    priceRange: "฿฿฿",
    currenciesAccepted: "THB",
    acceptsReservations: abs(path("/reserve")),
    sameAs: socials,
    address: {
      "@type": "PostalAddress",
      streetAddress: CONTACT.streetAddress,
      addressLocality: CONTACT.addressLocality,
      addressRegion: CONTACT.addressRegion,
      postalCode: CONTACT.postalCode,
      addressCountry: CONTACT.addressCountry,
    },
    geo: { "@type": "GeoCoordinates", ...GEO },
    hasMap: mapUrl,
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "11:00",
        closes: "22:00",
      },
    ],
    containedInPlace: {
      "@type": "Hotel",
      name: "Royal Phuket City Hotel",
      url: "https://royalphuketcity.com/",
    },
    hasMenu: abs(path("/menu")),
    potentialAction: {
      "@type": "ReserveAction",
      target: abs(path("/reserve")),
    },
  };
}

export const thaiPlates = [
  [
    "เป็ดปักกิ่ง",
    "หมักและผึ่งเป็ดให้แห้งสองวันก่อนนำไปย่างจนหนังกรอบ เนื้อนุ่ม เหมาะสำหรับสั่งมาแบ่งกัน",
  ],
  [
    "ฮะเก๋ากุ้ง",
    "แป้งบางใสห่อไส้กุ้ง นึ่งเสิร์ฟร้อน ๆ ในช่วงติ่มซำ 11.00–14.00 น.",
  ],
  [
    "หมูแดงอบน้ำผึ้ง",
    "หมูแดงแบบกวางตุ้งเคลือบน้ำผึ้ง ย่างจนขอบเกรียมเล็กน้อย รสหวานเค็ม",
  ],
  ["หมูหัน", "หมูหันหนังกรอบทั้งตัวสำหรับงานเลี้ยง กรุณาสั่งล่วงหน้า 1–3 วัน"],
  [
    "ปลาเก๋าทอดซอสเปรี้ยวหวาน",
    "ปลาเก๋าทอดทั้งตัวจนเหลืองกรอบ เสิร์ฟพร้อมซอสเปรี้ยวหวาน",
  ],
  ["หมูกรอบ", "หมูสามชั้นย่างสไตล์หยานหลง หนังกรอบตัดกับเนื้อนุ่ม"],
];
export const menuItems = (thai = false) =>
  SIGNATURE_PLATES.map((p, i) =>
    thai ? { ...p, title: thaiPlates[i][0], description: thaiPlates[i][1] } : p,
  );
export function menuSchema(thai = false) {
  const url = abs(thai ? "/th/menu" : "/menu");
  return {
    "@context": "https://schema.org",
    "@type": "Menu",
    "@id": url + "#menu",
    url,
    inLanguage: thai ? "th" : "en",
    name: thai ? "เมนูแนะนำของหยานหลง" : "Yan Long signature dishes",
    hasMenuSection: {
      "@type": "MenuSection",
      name: thai ? "อาหารแนะนำ" : "Signature plates",
      hasMenuItem: menuItems(thai).map((p) => ({
        "@type": "MenuItem",
        name: p.title,
        description: p.description,
        image: abs(p.image),
        offers: { "@type": "Offer", price: p.priceTHB, priceCurrency: "THB" },
      })),
    },
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: ["en", "th"],
    publisher: { "@id": `${SITE_URL}/#restaurant` },
  };
}

export function breadcrumbSchema(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: abs(t.path),
    })),
  };
}

export const FAQS: { q: string; a: string }[] = [
  {
    q: "Where can I get dim sum in Phuket Town after a morning walk?",
    a: "Yan Long serves Cantonese dim sum daily from 11:00 to 14:00 at Royal Phuket City Hotel. Ha gow, steamed shrimp dumplings with translucent wrappers, is ฿180. Come for lunch if you want dim sum.",
  },
  {
    q: "What should we order for a Chinese family dinner?",
    a: "Start with Peking duck for the table, then add a whole fried grouper with sweet and sour sauce. If you prefer a smaller selection of roast meats, choose honey BBQ pork or crispy pork belly. Tell us about allergies when booking.",
  },
  {
    q: "Where is Yan Long located?",
    a: "Yan Long is on the first floor of the Royal Phuket City Hotel, 154 Phang-Nga Road, Talat Yai, Mueang Phuket District, Phuket 83000, Thailand near Phuket Old Town.",
  },
  {
    q: "What are Yan Long's opening hours?",
    a: "Yan Long is open daily from 11:00 to 22:00, with last orders at 21:30. The restaurant serves both lunch and dinner seven days a week, with dim sum at lunch from 11:00 to 14:00.",
  },
  {
    q: "What type of cuisine does Yan Long serve?",
    a: "Yan Long serves authentic Cantonese Chinese cuisine, including hand-folded dim sum, barbecued meats and fresh seafood. Its signature dish is Peking Duck.",
  },
  {
    q: "How do I make a reservation at Yan Long?",
    a: "Reserve a table online at yanlongphuket.com/reserve, call 061-172-9697, or message the restaurant on LINE @yanlong. Please wait for the team to confirm your request.",
  },
  {
    q: "How much does Peking Duck cost at Yan Long?",
    a: "Peking Duck at Yan Long is 1,300 THB. It is brined and air-dried for two days, then roasted for crispy skin and tender meat.",
  },
  {
    q: "Does Yan Long have private dining rooms?",
    a: "Yes. Yan Long has three Boutique Rooms seating up to 10 guests each (minimum spend 7,500–9,000 THB) and one Grand Room seating up to 50 guests (minimum spend 30,000 THB).",
  },
  {
    q: "Is there parking at Yan Long?",
    a: "Yes. Yan Long offers direct floor parking access at the Royal Phuket City Hotel, with easy mobility support for elderly guests arriving by car.",
  },
  {
    q: "What is the dress code at Yan Long?",
    a: "The dress code at Yan Long is smart casual. Shorts are not permitted during dinner service. The setting suits both relaxed family meals and formal business hosting.",
  },
  {
    q: "Does Yan Long cater for events and celebrations?",
    a: "Yes. Yan Long's private rooms suit business hosting, family reunions and birthday celebrations. Barbecued suckling pig and whole roast dishes can be pre-ordered one to three days in advance.",
  },
];

export function faqSchema(questions = FAQS, path = "/") {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": abs(path) + "#faq",
    mainEntity: questions.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
