import type { Metadata } from "next";

export const SITE_URL = "https://yanlongphuket.com";
export const SITE_NAME = "Yan Long Chinese Restaurant Phuket";
export const abs = (path = "/") => new URL(path, SITE_URL).href;
export const thaiPath = (path: string) => (path === "/" ? "/th" : "/th" + path);
export const alternates = (path: string) => ({
  en: abs(path),
  th: abs(thaiPath(path)),
  "x-default": abs(path),
});

export const pages: Record<string, [string, string, string, string]> = {
  "/": [
    "Yan Long | Cantonese Chinese Restaurant in Phuket Town",
    "Visit Yan Long at Royal Phuket City Hotel for dim sum from 11 am to 2 pm, Peking duck and family dinners. View prices, choose a private room or request a table.",
    "หยานหลง ภัตตาคารจีนในตัวเมืองภูเก็ต | โรงแรมรอยัล ภูเก็ต ซิตี้",
    "ชวนครอบครัวมากินอาหารจีนกวางตุ้งที่หยานหลง ชั้น 1 โรงแรมรอยัล ภูเก็ต ซิตี้ มีติ่มซำมื้อกลางวัน เป็ดปักกิ่ง และห้องส่วนตัว ดูราคาและจองโต๊ะได้ที่นี่",
  ],
  "/menu": [
    "Yan Long Phuket Menu | Peking Duck, Dim Sum & Prices",
    "Explore six dishes at Yan Long in Phuket Town, from shrimp dumplings at ฿180 to Peking duck at ฿1,300. Check dim sum hours and advance orders for suckling pig.",
    "เมนูและราคาอาหารจีน หยานหลง ภูเก็ต | เป็ดปักกิ่งและติ่มซำ",
    "เลือกเมนูสำหรับมื้อครอบครัวที่หยานหลง ดูราคาฮะเก๋ากุ้ง เป็ดปักกิ่ง หมูแดง หมูกรอบ และปลาเก๋า พร้อมวิธีสั่งหมูหันล่วงหน้า",
  ],
  "/rooms": [
    "Private Dining & Chinese Banquets in Phuket Town | Yan Long",
    "Plan a family dinner or Chinese banquet in Phuket Town. Compare three private rooms for up to 10 each and a Grand Room for up to 50, with minimum spends.",
    "ห้องอาหารส่วนตัวและโต๊ะจีน ภูเก็ต | หยานหลง",
    "มื้อวันเกิด งานเลี้ยงบริษัท หรือรวมญาติในตัวเมืองภูเก็ต เลือกห้องส่วนตัวสำหรับ 10 หรือ 50 ท่าน ดูยอดใช้จ่ายขั้นต่ำและสอบถามเมนูโต๊ะจีน",
  ],
  "/dim-sum": [
    "Dim Sum in Phuket Town | Lunch at Yan Long, 11 am–2 pm",
    "Plan a Cantonese dim sum lunch at Royal Phuket City Hotel. See daily hours, ha gow prices and what to order alongside steamed shrimp dumplings.",
    "ติ่มซำมื้อกลางวันในเมืองภูเก็ต | หยานหลง 11.00–14.00 น.",
    "มองหาร้านติ่มซำในภูเก็ตช่วงสายถึงบ่าย ลองฮะเก๋ากุ้งที่หยานหลง ชั้น 1 โรงแรมรอยัล ภูเก็ต ซิตี้ ดูเวลา ราคา และเมนูที่สั่งมาแบ่งกันได้",
  ],
  "/reserve": [
    "Request a Table at Yan Long | Phuket Town Reservations",
    "Request lunch, dinner or a private dining room at Yan Long. Choose a Phuket time and party size, or contact the team on LINE @yanlong or +66 61 172 9697.",
    "จองโต๊ะร้านอาหารจีน หยานหลง ภูเก็ต",
    "แจ้งวัน เวลา จำนวนคน และห้องที่ต้องการผ่านแบบฟอร์ม โทร 061-172-9697 หรือ LINE @yanlong รอการยืนยันโต๊ะจากทางร้าน",
  ],
  "/contact": [
    "Yan Long Phuket | Directions, Hours & Group Enquiries",
    "Find Yan Long on the first floor of Royal Phuket City Hotel, 154 Phang-Nga Road, Phuket Town. Call 061-172-9697 or ask about group dining and celebrations.",
    "แผนที่ เวลาเปิด และเบอร์ติดต่อ | หยานหลง ภูเก็ต",
    "ดูเส้นทางไปภัตตาคารจีนหยานหลง ถนนพังงา ตำบลตลาดใหญ่ โทร 061-172-9697 หรือติดต่อผ่านไลน์เพื่อสอบถามเรื่องจัดเลี้ยง",
  ],
  "/atelier": [
    "Cantonese Cooking at Yan Long Phuket | Food Well Told",
    "Discover how the Yan Long kitchen prepares Cantonese roast meats, hand-folded dumplings and wok dishes for the table in Phuket Town.",
    "ครัวกวางตุ้งของหยานหลง | อาหารจีน ภูเก็ต",
    "รู้จักอาหารจีนกวางตุ้งผ่านฮะเก๋า หมูแดงอบน้ำผึ้ง และเป็ดปักกิ่งของหยานหลง พร้อมแนวทางเลือกจานนึ่งและจานย่างสำหรับโต๊ะเดียวกัน",
  ],
};

export function pageMeta(path: string, thai = false): Metadata {
  const data = pages[path];
  const [title, description] = data.slice(thai ? 2 : 0);
  const languages = alternates(path);
  const url = thai ? languages.th : languages.en;
  const images = [
    {
      url: abs("/images/yan-long-phuket.jpg"),
      width: 1200,
      height: 630,
      alt: SITE_NAME,
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: url, languages },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      locale: thai ? "th_TH" : "en_US",
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
