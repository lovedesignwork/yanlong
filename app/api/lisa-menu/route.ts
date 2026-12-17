import {
  HOUSE,
  ROOMS,
  SIGNATURE_PLATES,
  RESERVATION_ROWS,
} from "@/lib/content";
import { slots } from "@/lib/booking";
async function catalogue() {
  return {
    ...HOUSE,
    brand: "Yan Long Phuket เยี่ยนหลง",
    cuisine: "Cantonese and Peking cuisine",
    details: RESERVATION_ROWS,
    currency: "THB",
    dimSum:
      "Dim sum lunch daily 11:00–14:00. Ha Gow is a steamed shrimp dumpling.",
    dishNamesThai: [
      "เป็ดปักกิ่ง",
      "ฮะเก๋ากุ้ง",
      "หมูแดงน้ำผึ้ง",
      "หมูหัน",
      "ปลาเก๋าทอด",
      "หมูกรอบ",
    ],
    menu: SIGNATURE_PLATES.map(({ title, priceTHB, description }) => ({
      title,
      priceTHB,
      description,
    })),
    menuScope:
      "Six published signature dishes. Full menu at restaurant. No verified discount in this catalogue. Never invent tax, portion, buffet, promotion or menu items.",
    privateDining: ROOMS.map(({ name, capacity, description }) => ({
      name,
      capacity,
      description,
    })),
    booking: "https://yanlongphuket.com/reserve",
    tableRequestTimes: slots,
    groupDining:
      "Ask about group menus and advance orders. A request does not guarantee a table or food stock.",
  };
}
export const dynamic = "force-dynamic";
export async function GET(request: Request) {
  const secret = process.env.LISA_YANLONG_SERVICE;
  if (
    !secret ||
    request.headers.get("authorization") !== "Bearer " + secret.trim()
  )
    return new Response(null, { status: 404 });
  return Response.json(await catalogue(), {
    headers: { "Cache-Control": "private, no-store" },
  });
}
