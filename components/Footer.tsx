import Image from "next/image";
import Link from "next/link";
import { mapUrl, socials } from "@/lib/seo";

export function Footer({ thai = false }: { thai?: boolean }) {
  const p = thai ? "/th" : "";
  const t = (en: string, th: string) => (thai ? th : en);
  return (
    <footer className="site-end">
      <div className="container-maison">
        <div className="closing">
          <h2>{t("What shall we share?", "มื้อนี้ สั่งอะไรมาแบ่งกันดี")}</h2>
          <Link href={p + "/reserve"} className="btn btn-g">
            {t("Request a table", "จองโต๊ะ")}
          </Link>
          <Link href={p + "/contact"}>{t("Contact us", "ติดต่อเรา")}</Link>
        </div>
        <div className="end-grid">
          <div>
            <Link href={p || "/"}>
              <Image
                src="/yan-long-logo.png"
                alt="Yan Long"
                width={150}
                height={38}
              />
            </Link>
            <p>
              {t(
                "Cantonese cooking and Peking duck in Phuket Town.",
                "อาหารจีนกวางตุ้งและเป็ดปักกิ่งในตัวเมืองภูเก็ต",
              )}
            </p>
            <a href={socials[0]}>Facebook</a> <a href={socials[1]}>Instagram</a>
          </div>
          <div>
            <h3>{t("Dining", "มื้ออาหาร")}</h3>
            <Link href={p + "/menu"}>{t("Menu & prices", "เมนูและราคา")}</Link>
            <Link href={p + "/dim-sum"}>{t("Dim sum lunch", "ติ่มซำ")}</Link>
            <Link href={p + "/rooms"}>{t("Private rooms", "ห้องส่วนตัว")}</Link>
          </div>
          <div>
            <h3>{t("Explore", "รู้จักเรา")}</h3>
            <Link href={p + "/atelier"}>{t("The kitchen", "ครัวหยานหลง")}</Link>
            <Link href="/blog">{t("Dining guides", "บทความภาษาอังกฤษ")}</Link>
            <Link href={thai ? "/" : "/th"}>
              {thai ? "English" : "ภาษาไทย"}
            </Link>
          </div>
          <div>
            <h3>{t("Visit", "มาที่ร้าน")}</h3>
            <a href={mapUrl}>
              {t(
                "1st floor, Royal Phuket City Hotel, 154 Phang-Nga Road, Phuket Town 83000",
                "ชั้น 1 โรงแรมรอยัล ภูเก็ต ซิตี้ 154 ถนนพังงา ตลาดใหญ่ ภูเก็ต 83000",
              )}
            </a>
            <p>{t("Daily", "ทุกวัน")} 11:00–22:00</p>
            <a href="tel:+66611729697">061-172-9697</a>
          </div>
          <div>
            <h3>{t("Plan your meal", "ก่อนมา")}</h3>
            <Link href={p + "/reserve"}>{t("Reservations", "จองโต๊ะ")}</Link>
            <Link href={p + "/contact"}>
              {t("Group enquiries", "งานเลี้ยง")}
            </Link>
            <Link href={(p || "/") + "#faq"}>
              {t("FAQs", "คำถามที่พบบ่อย")}
            </Link>
            <a href="https://line.me/R/ti/p/@yanlong">LINE @yanlong</a>
            <a href="mailto:yanlong@royalphuketcity.com">
              yanlong@royalphuketcity.com
            </a>
          </div>
        </div>
        <div className="utility">
          <span>© {new Date().getFullYear()} Yan Long Phuket</span>
          <span>Royal Phuket City Hotel · Phuket Town</span>
        </div>
      </div>
    </footer>
  );
}
