import { mapUrl } from "@/lib/seo";
export function Directions() {
  return (
    <>
      <p>
        ชั้น 1 ห้องที่ 9 โรงแรมรอยัล ภูเก็ต ซิตี้ เลขที่ 154 ถนนพังงา
        ตำบลตลาดใหญ่ อำเภอเมืองภูเก็ต ภูเก็ต 83000
      </p>
      <p>
        เปิดทุกวัน 11.00–22.00 น. รับออเดอร์สุดท้าย 21.30 น. ติ่มซำ 11.00–14.00
        น.
      </p>
      <div className="paths">
        <a href={mapUrl}>ดูแผนที่</a>
        <a href="tel:+66611729697">โทร 061-172-9697</a>
        <a href="https://line.me/R/ti/p/@yanlong">LINE @yanlong</a>
      </div>
    </>
  );
}
