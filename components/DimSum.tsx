import Image from "next/image";
import Link from "next/link";
import { SIGNATURE_PLATES } from "@/lib/content";
export function DimSum({ thai = false }: { thai?: boolean }) {
  const prefix = thai ? "/th" : "";
  const dish = SIGNATURE_PLATES[1];
  return (
    <section className="dining container-maison">
      <p className="kicker">
        {thai
          ? "หยานหลง · ชั้น 1 โรงแรมรอยัล ภูเก็ต ซิตี้"
          : "Yan Long · Royal Phuket City Hotel"}
      </p>
      <h1>
        {thai ? "ติ่มซำมื้อกลางวันในตัวเมืองภูเก็ต" : "Dim sum in Phuket Town"}
      </h1>
      <div className="room-list">
        <div>
          <h2>{thai ? "ทุกวัน 11.00–14.00 น." : "Daily from 11 am to 2 pm"}</h2>
          <p>
            {thai
              ? "เดินเที่ยวเมืองเก่าช่วงเช้าแล้วค่อยมานั่งกินติ่มซำกันที่ถนนพังงา หยานหลงเริ่มเสิร์ฟตอน 11 โมง เหมาะกับคนที่อยากกินติ่มซำเป็นมื้อเที่ยง หากจะมาช่วงบ่ายแนะนำให้โทรเช็กเมนูก่อน"
              : "After a morning in Phuket Old Town, head to the first floor of Royal Phuket City Hotel on Phang-Nga Road. Dim sum starts at 11 am. For a late lunch, call before setting out to check which baskets are still available."}
          </p>
          <h3>
            {thai ? "ฮะเก๋ากุ้ง" : "Ha gow · Steamed shrimp dumplings"} · ฿
            {dish.priceTHB}
          </h3>
          <p>
            {thai
              ? "เริ่มด้วยฮะเก๋าแป้งบางไส้กุ้ง กินตอนร้อน ๆ แล้วสั่งหมูแดงอบน้ำผึ้งมาแบ่งกัน ถ้ามาหลายคนลองเพิ่มปลาเก๋าทอดซอสเปรี้ยวหวานอีกจาน"
              : "Try the translucent shrimp dumplings while they are hot. Add honey BBQ pork for a contrast of textures. For a larger family table, follow with sweet and sour grouper."}
          </p>
        </div>
        <Image
          priority
          width={750}
          height={600}
          className="dish-photo"
          sizes="(max-width:800px) 100vw, 50vw"
          alt={
            thai
              ? "ฮะเก๋ากุ้งของหยานหลง"
              : "Ha gow shrimp dumplings at Yan Long"
          }
          src={dish.image}
        />
      </div>
      <h3>{thai ? "ตอนเย็นมีติ่มซำไหม" : "Can I order dim sum at dinner?"}</h3>
      <p>
        {thai
          ? "ช่วงติ่มซำสิ้นสุดเวลา 14.00 น. สำหรับมื้อเย็นแนะนำเป็ดปักกิ่งหรือหมูกรอบ ร้านเปิดถึง 22.00 น. รับออเดอร์สุดท้าย 21.30 น."
          : "Dim sum finishes at 2 pm. For dinner, try the Peking duck or crispy pork belly. The restaurant closes at 10 pm, with last orders at 9:30 pm."}
      </p>
      <div className="paths">
        <Link className="btn btn-p" href={prefix + "/reserve"}>
          {thai ? "จองโต๊ะมื้อเที่ยง" : "Request a lunch table"}
        </Link>
        <Link href={prefix + "/menu"}>
          {thai ? "ดูราคาอาหาร" : "View menu prices"}
        </Link>
        <a href="tel:+66611729697">061-172-9697</a>
        {!thai && (
          <Link href="/blog/dim-sum-lunch-phuket-old-town">
            How to order for a group
          </Link>
        )}
      </div>
    </section>
  );
}
