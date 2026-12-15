import Link from "next/link";

export function Rooms({ thai = false }: { thai?: boolean }) {
  const prefix = thai ? "/th" : "";
  return (
    <section className="dining container-maison">
      <p className="kicker">
        {thai ? "ห้องส่วนตัวและงานเลี้ยง" : "Private dining & banquets"}
      </p>
      <h2>{thai ? "เลือกห้องให้พอดีกับจำนวนแขก" : "A table for the family"}</h2>
      <div className="room-list">
        <div>
          <h3>{thai ? "ห้องบูติก 3 ห้อง" : "Three Boutique Rooms"}</h3>
          <p>
            {thai
              ? "ห้องละไม่เกิน 10 ท่าน ยอดใช้จ่ายขั้นต่ำ 7,500–9,000 บาทต่อห้อง เหมาะกับมื้อวันเกิดหรือรับรองลูกค้า"
              : "Up to 10 guests per room, with a minimum spend of ฿7,500–9,000. A private table for a birthday dinner or a business lunch."}
          </p>
        </div>
        <div>
          <h3>{thai ? "ห้องแกรนด์" : "Grand Room"}</h3>
          <p>
            {thai
              ? "รองรับได้สูงสุด 50 ท่าน ยอดใช้จ่ายขั้นต่ำ 30,000 บาท สำหรับงานรวมญาติหรืองานเลี้ยงบริษัท สอบถามเมนูโต๊ะจีนตามจำนวนแขกได้ที่ร้าน"
              : "Up to 50 guests, with a ฿30,000 minimum spend. For a reunion or company dinner, ask about a Chinese banquet menu for your group."}
          </p>
        </div>
      </div>
      <p>
        {thai
          ? "แจ้งวันที่ เวลา จำนวนผู้ใหญ่และเด็ก รวมถึงอาหารที่แพ้ ให้ทางร้านเช็กห้องว่างและยืนยันยอดขั้นต่ำก่อนจอง หากต้องการหมูหัน กรุณาสั่งล่วงหน้า 1–3 วัน"
          : "Send your date, time, adult and child counts, and any dietary needs. Ask the team to confirm availability and the applicable minimum. Order whole suckling pig one to three days ahead."}
      </p>
      <div className="paths">
        <Link href={prefix + "/reserve"} className="btn btn-p">
          {thai ? "ขอจองห้อง" : "Request a room"}
        </Link>
        <Link href={prefix + "/contact"}>
          {thai ? "สอบถามเรื่องจัดเลี้ยง" : "Group enquiries"}
        </Link>
        <Link href={prefix + "/menu"}>
          {thai ? "ดูเมนูและราคา" : "Menu and prices"}
        </Link>
        {!thai && (
          <Link href="/blog/family-dining-phuket-old-town">
            Family dining guide
          </Link>
        )}
      </div>
    </section>
  );
}
