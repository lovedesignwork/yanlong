"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { submitReservation } from "@/app/actions/reserve";
import { submitContact } from "@/app/actions/contact";
import { phuketNow } from "@/lib/booking";
import CalendarPicker from "./CalendarPicker";
import CountryPhoneSelector from "./CountryPhoneSelector";
import { Choice, Time, Guests } from "./Controls";
import { track } from "./GoogleAnalytics";

const rooms = [
  "No preference",
  "Main Dining Hall",
  "Private Dining Room",
  "Celebration Hall",
];
const occasions = [
  "—",
  "Birthday",
  "Anniversary",
  "Business Dinner",
  "Family Reunion",
  "Wedding / Engagement",
  "Lunar New Year",
  "Other",
];
const types = [
  "General Inquiry",
  "Private Function & Events",
  "Wedding & Special Occasions",
  "Corporate · Group Booking",
  "Press & Media",
  "Partnership",
  "Feedback & Suggestions",
  "Other",
];
type Result = { ok: boolean; message: string; errors?: Record<string, string> };

export function GuestForm({
  thai,
  booking,
}: {
  thai: boolean;
  booking: boolean;
}) {
  const [now, setNow] = useState({ date: "", time: "" });
  const [date, setDate] = useState("");
  const [result, setResult] = useState<Result>({ ok: false, message: "" });
  const [pending, start] = useTransition();
  const busy = useRef(false);
  const notice = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const current = phuketNow();
    setNow(current);
    setDate(current.date);
    const timer = setInterval(() => setNow(phuketNow()), 60000);
    return () => clearInterval(timer);
  }, []);
  useEffect(() => {
    if (result.message) notice.current?.focus();
  }, [result]);
  const t = (en: string, th: string) => (thai ? th : en);
  const field = (
    name: string,
    label: string,
    child: React.ReactNode,
    thaiError = "กรุณาตรวจสอบข้อมูล",
  ) => (
    <div className="guest-field">
      <span>{label}</span>
      {child}
      {result.errors?.[name] && (
        <small role="alert">{t(result.errors[name], thaiError)}</small>
      )}
    </div>
  );
  const input = (
    name: string,
    label: string,
    required = false,
    autoComplete?: string,
  ) =>
    field(
      name,
      label,
      <input
        aria-label={label}
        name={name}
        type={name === "email" ? "email" : "text"}
        autoComplete={autoComplete}
        required={required}
      />,
    );
  if (result.ok)
    return (
      <p tabIndex={-1} ref={notice} role="status">
        {t(
          result.message,
          booking
            ? "ได้รับคำขอจองโต๊ะแล้ว กรุณารอทางร้านยืนยันทางอีเมลหรือโทรศัพท์"
            : "ได้รับข้อความแล้ว ทางร้านจะติดต่อกลับ",
        )}
      </p>
    );
  return (
    <form
      className="guest-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (busy.current) return;
        busy.current = true;
        const data = new FormData(e.currentTarget);
        start(async () => {
          try {
            const response = await (
              booking ? submitReservation : submitContact
            )({ ok: false, message: "" }, data);
            setResult(response);
            if (response.ok && response.accepted)
              track(booking ? "reservation_request" : "contact_inquiry");
          } catch {
            setResult({
              ok: false,
              message: "Please call 061-172-9697 to check your request.",
            });
          } finally {
            busy.current = false;
          }
        });
      }}
    >
      <input name="website" hidden tabIndex={-1} autoComplete="off" />
      <p className="kicker">
        {booking
          ? t("01 · Date & party", "01 · วันและจำนวนคน")
          : t("01 · Enquiry", "01 · เรื่องที่ต้องการสอบถาม")}
      </p>
      <h3>
        {booking
          ? t("When, and how many?", "จองวันไหน มากี่ท่าน")
          : t("How can we help?", "ต้องการสอบถามเรื่องใด")}
      </h3>
      {booking ? (
        <>
          <p>
            {t(
              "Open daily 11:00–22:00. Online requests run from 11:00 to 20:00 Phuket time, every 30 minutes. For dim sum, arrive before 14:00.",
              "เปิดทุกวัน 11.00–22.00 น. เลือกเวลาจองออนไลน์ 11.00–20.00 น. ทุกครึ่งชั่วโมงตามเวลาภูเก็ต สำหรับติ่มซำกรุณามาก่อน 14.00 น.",
            )}
          </p>
          <div className="guest-grid">
            {field(
              "date",
              t("Date", "วันที่"),
              <CalendarPicker
                thai={thai}
                value={date}
                min={now.date}
                onChange={setDate}
              />,
              "กรุณาเลือกวันนี้หรือวันถัดไป",
            )}
            {field(
              "time",
              t("Time", "เวลา"),
              <Time thai={thai} earliest={date === now.date ? now.time : ""} />,
              "กรุณาเลือกเวลาที่ยังไม่ผ่าน",
            )}
            {date === now.date && now.time >= "20:00" && (
              <p>
                {t(
                  "Please choose a later date. Today’s online slots have passed.",
                  "หมดเวลาจองออนไลน์สำหรับวันนี้ กรุณาเลือกวันถัดไป",
                )}
              </p>
            )}
            {field(
              "guests",
              t("Guests", "จำนวนคน"),
              <Guests thai={thai} />,
              "กรุณาระบุ 1–100 คน",
            )}
            {field(
              "room",
              t("Room preference", "ห้องที่ต้องการ"),
              <Choice
                name="room"
                label={t("Room preference", "ห้องที่ต้องการ")}
                options={rooms}
                labels={
                  thai
                    ? [
                        "ไม่ระบุ",
                        "ห้องอาหารหลัก",
                        "ห้องส่วนตัว",
                        "ห้องจัดเลี้ยง",
                      ]
                    : undefined
                }
              />,
            )}
            {field(
              "occasion",
              t("Occasion", "โอกาสพิเศษ"),
              <Choice
                name="occasion"
                label={t("Occasion", "โอกาสพิเศษ")}
                options={occasions}
                labels={
                  thai
                    ? [
                        "ไม่ระบุ",
                        "วันเกิด",
                        "วันครบรอบ",
                        "มื้อธุรกิจ",
                        "รวมญาติ",
                        "แต่งงานหรือหมั้น",
                        "ตรุษจีน",
                        "อื่น ๆ",
                      ]
                    : undefined
                }
              />,
            )}
          </div>
        </>
      ) : (
        <div className="guest-grid">
          {field(
            "inquiryType",
            t("Enquiry type", "ประเภท"),
            <Choice
              name="inquiryType"
              label={t("Enquiry type", "ประเภท")}
              options={types}
              labels={
                thai
                  ? [
                      "ทั่วไป",
                      "จัดเลี้ยง",
                      "งานแต่งและโอกาสพิเศษ",
                      "บริษัทหรือหมู่คณะ",
                      "สื่อมวลชน",
                      "พันธมิตร",
                      "ข้อเสนอแนะ",
                      "อื่น ๆ",
                    ]
                  : undefined
              }
            />,
          )}
          {input("subject", t("Subject (optional)", "หัวข้อ (ไม่บังคับ)"))}
        </div>
      )}
      <p className="kicker">{t("02 · Contact details", "02 · ข้อมูลติดต่อ")}</p>
      <h3>{t("How shall we reach you?", "ให้ทางร้านติดต่อกลับได้อย่างไร")}</h3>
      <div className="guest-grid">
        {input("fullName", t("Full name", "ชื่อและนามสกุล"), true, "name")}
        {input("email", t("Email", "อีเมล"), true, "email")}
        {field(
          "phone",
          t("Phone", "เบอร์โทร"),
          <CountryPhoneSelector thai={thai} />,
          "กรุณาตรวจสอบรหัสประเทศและเบอร์โทร",
        )}
        {input(
          "country",
          t("Country (optional)", "ประเทศ (ไม่บังคับ)"),
          false,
          "country-name",
        )}
      </div>
      {field(
        booking ? "requests" : "message",
        booking
          ? t("Special requests (optional)", "คำขอพิเศษ (ไม่บังคับ)")
          : t("Message", "ข้อความ"),
        <textarea
          name={booking ? "requests" : "message"}
          aria-label={
            booking
              ? t("Special requests", "คำขอพิเศษ")
              : t("Message", "ข้อความ")
          }
          rows={5}
          required={!booking}
          minLength={booking ? undefined : 10}
          placeholder={
            booking
              ? t(
                  "Allergies, seating or advance orders",
                  "อาหารที่แพ้ ที่นั่ง หรือเมนูสั่งล่วงหน้า",
                )
              : t("At least 10 characters", "อย่างน้อย 10 ตัวอักษร")
          }
        />,
        "กรุณาพิมพ์อย่างน้อย 10 ตัวอักษร",
      )}
      <p>
        {t(
          "Yan Long will contact you about this request.",
          "ทางร้านจะติดต่อกลับเกี่ยวกับคำขอนี้",
        )}
      </p>
      {result.message && (
        <p tabIndex={-1} ref={notice} role="alert">
          {t(
            result.message,
            result.errors
              ? "กรุณาตรวจสอบข้อมูลในแบบฟอร์ม"
              : "กรุณาโทร 061-172-9697 เพื่อตรวจสอบคำขอ",
          )}
        </p>
      )}
      <button className="btn btn-p" type="submit" disabled={pending}>
        {pending
          ? t("Sending…", "กำลังส่ง")
          : booking
            ? t("Send reservation request", "ส่งคำขอจองโต๊ะ")
            : t("Send message", "ส่งข้อความ")}
      </button>
    </form>
  );
}
