import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DimSum } from "@/components/DimSum";
import { JsonLd } from "@/components/JsonLd";
import { Rooms } from "@/components/Rooms";
import { Directions } from "@/components/ThaiDirections";
import {
  breadcrumbSchema,
  faqSchema,
  menuItems,
  menuSchema,
  pageMeta,
  pages,
  thaiPath,
} from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(pages)
    .filter((p) => p !== "/reserve" && p !== "/contact")
    .map((path) => ({ path: path.split("/").filter(Boolean) }));
}
type Props = { params: Promise<{ path?: string[] }> };
async function route({ params }: Props) {
  const key = "/" + ((await params).path || []).join("/");
  if (!pages[key]) notFound();
  return key;
}
export async function generateMetadata(props: Props) {
  return pageMeta(await route(props), true);
}

const questions = [
  {
    q: "มาภูเก็ตครั้งแรก อยากกินอาหารจีนกวางตุ้ง สั่งอะไรดี",
    a: "ถ้ามากันหลายคน ลองเป็ดปักกิ่ง 1,300 บาทคู่กับปลาเก๋าทอดซอสเปรี้ยวหวาน 680 บาท ถ้าชอบหมูย่าง เลือกหมูแดงอบน้ำผึ้งหรือหมูกรอบ จานละ 600 บาท",
  },
  {
    q: "อยากกินติ่มซำในเมืองภูเก็ตตอนเที่ยง ไปทันไหม",
    a: "ทันค่ะ หยานหลงเสิร์ฟติ่มซำทุกวัน เวลา 11.00–14.00 น. เมนูแนะนำคือฮะเก๋ากุ้ง 180 บาท หากจะมาช่วงใกล้บ่ายสอง โทรสอบถามเมนูที่ยังมีได้ที่ 061-172-9697",
  },
  {
    q: "พาครอบครัวมากินมื้อเย็น มีห้องส่วนตัวไหม",
    a: "มีห้องบูติก 3 ห้อง ห้องละไม่เกิน 10 ท่าน และห้องแกรนด์สำหรับกลุ่มไม่เกิน 50 ท่าน แจ้งจำนวนผู้ใหญ่และเด็กกับทางร้านเพื่อเช็กห้องว่างและยอดใช้จ่ายขั้นต่ำ",
  },
  {
    q: "จะจัดเลี้ยงโต๊ะจีนที่ภูเก็ต ต้องแจ้งอะไรบ้าง",
    a: "แจ้งวัน เวลา จำนวนแขก งบประมาณ และอาหารที่ต้องการหลีกเลี่ยงทาง LINE @yanlong หากต้องการหมูหันให้สั่งล่วงหน้า 1–3 วัน กรุณารอทางร้านยืนยันการจองอีกครั้ง",
  },
];
function Actions() {
  return (
    <div className="paths">
      <Link className="btn btn-p" href="/th/reserve">
        จองโต๊ะ
      </Link>
      <Link href="/th/menu">เมนูและราคา</Link>
      <Link href="/th/dim-sum">ติ่มซำมื้อกลางวัน</Link>
      <Link href="/th/rooms">ห้องส่วนตัวและโต๊ะจีน</Link>
    </div>
  );
}
const headings: Record<string, string> = {
  "/rooms": "ห้องส่วนตัวและโต๊ะจีนในภูเก็ต",
  "/menu": "เมนูแนะนำและราคา",
  "/atelier": "ครัวจีนกวางตุ้งของหยานหลง",
  "/contact": "ติดต่อและจัดเลี้ยง",
  "/reserve": "จองโต๊ะที่หยานหลง",
  "/dim-sum": "ติ่มซำ",
};
export default async function Thai(props: Props) {
  const key = await route(props);
  if (key === "/")
    return (
      <>
        <section className="thai-hero">
          <Image
            priority
            fill
            src="/images/main-image.jpg"
            alt=""
            sizes="100vw"
          />
          <div className="container-maison">
            <div>
              <p className="kicker">โรงแรมรอยัล ภูเก็ต ซิตี้</p>
              <h1>
                หยานหลง
                <br />
                <em>ร้านอาหารจีนในตัวเมืองภูเก็ต</em>
              </h1>
              <p>
                มื้อเที่ยงชวนกันมากินฮะเก๋านึ่งร้อน ๆ
                มื้อเย็นสั่งเป็ดปักกิ่งมาแบ่งกันทั้งโต๊ะ
                มีห้องส่วนตัวสำหรับวันพิเศษของครอบครัว
              </p>
              <Actions />
            </div>
          </div>
        </section>
        <section className="container-maison dining">
          <h2>มาที่ร้านอย่างไร</h2>
          <Directions />
        </section>
        <Rooms thai />
        <section className="container-maison dining" id="faq">
          <h2>ก่อนมาที่หยานหลง</h2>
          <JsonLd data={faqSchema(questions, "/th")} />
          {questions.map(({ q, a }) => (
            <div className="answer" key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
          <Actions />
        </section>
      </>
    );
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "หน้าแรก", path: "/th" },
          { name: headings[key], path: thaiPath(key) },
        ])}
      />
      {key === "/dim-sum" ? (
        <DimSum thai />
      ) : (
        <section className="container-maison dining">
          <p className="kicker">หยานหลง · ภัตตาคารจีน ภูเก็ต</p>
          <h1>{headings[key]}</h1>
          {key === "/menu" && (
            <>
              <JsonLd data={menuSchema(true)} />
              <p>
                อาหารแนะนำ 6 จานสำหรับมื้อกลางวันและมื้อเย็น
                มีเมนูฉบับเต็มที่ร้าน
                สอบถามราคาและรายการที่มีในวันที่จองได้โดยตรง
              </p>
              <div className="thai-menu">
                {menuItems(true).map((p) => (
                  <article key={p.no}>
                    <Image
                      src={p.image}
                      alt={p.title}
                      sizes="(max-width:700px) 100vw, 33vw"
                      width={620}
                      height={420}
                    />
                    <h2>{p.title}</h2>
                    <p>{p.description}</p>
                    <p className="price">
                      {p.priceTHB.toLocaleString("en-US")} บาท
                    </p>
                  </article>
                ))}
              </div>
              <Actions />
            </>
          )}
          {key === "/rooms" && (
            <>
              <p>
                เลือกโต๊ะในห้องอาหารหลักสำหรับมื้อสบาย ๆ
                หรือจองห้องแยกเมื่อต้องการความเป็นส่วนตัว
              </p>
              <div className="room-list">
                {[1, 2].map((n) => (
                  <Image
                    key={n}
                    width={640}
                    height={480}
                    src={"/images/NEW/Private room" + n + ".jpg"}
                    alt={
                      n === 1
                        ? "ห้องบูติกสำหรับครอบครัว"
                        : "ห้องแกรนด์สำหรับงานเลี้ยง"
                    }
                  />
                ))}
              </div>
            </>
          )}
          {key === "/atelier" && (
            <>
              <div className="room-list">
                <div>
                  <h2>จากเข่งนึ่งถึงเตาย่าง</h2>
                  <p>
                    ความอร่อยของฮะเก๋าอยู่ที่แป้งบางใสซึ่งห่อไส้กุ้งไว้ได้พอดี
                    กินตอนยกลงจากเตานึ่งใหม่ ๆ
                    จะได้สัมผัสทั้งความนุ่มของแป้งและความเด้งของกุ้ง
                  </p>
                  <h3>จับคู่จานนึ่งกับจานย่าง</h3>
                  <p>
                    ลองสั่งหมูแดงอบน้ำผึ้งมาคู่กับฮะเก๋า
                    กลิ่นหอมของน้ำผึ้งและขอบหมูที่เกรียมนิด ๆ
                    ช่วยเพิ่มรสให้มื้อนี้ สำหรับมื้อพิเศษ
                    ทางครัวหมักและผึ่งเป็ดปักกิ่งสองวันก่อนย่างให้หนังกรอบ
                  </p>
                </div>
                <Image
                  src="/images/NEW/Peking Duck.jpg"
                  width={720}
                  height={540}
                  alt="เป็ดปักกิ่งย่างหนังกรอบ"
                />
              </div>
              <Actions />
            </>
          )}
        </section>
      )}
      {key === "/rooms" && <Rooms thai />}
    </>
  );
}
