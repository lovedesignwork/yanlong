"use server";
import { isValidPhoneNumber } from "react-phone-number-input";
import { phuketNow, slots, validDate } from "@/lib/booking";

import { sendEmail } from "@/lib/email";
import { insertReservation } from "@/lib/supabase";
import {
  reservationToHtml,
  reservationToText,
  reservationConfirmToHtml,
  reservationConfirmToText,
  type ReservationData,
} from "@/lib/reservation-template";

export type ReserveActionState = {
  ok: boolean;
  accepted?: boolean;
  message: string;
  errors?: Partial<Record<keyof ReservationData, string>>;
};

/**
 * Recipient list — every reservation goes to BOTH the restaurant inbox and
 * the marketing inbox. Override via env var (comma-separated) if needed.
 */
const RESERVATION_TO_DEFAULT = [
  "yanlong@royalphuketcity.com",
  "marketing@royalphuketcity.com",
];

const RESERVATION_TO: string[] = (
  process.env.RESERVATION_TO ?? RESERVATION_TO_DEFAULT.join(",")
)
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

const RESERVATION_BCC = process.env.RESERVATION_BCC?.split(",")
  .map((s) => s.trim())
  .filter(Boolean);

function str(form: FormData, key: string): string {
  const v = form.get(key);
  return typeof v === "string" ? v.trim() : "";
}

/** Derive lunch/dinner label from a HH:MM time string. */
function deriveService(time: string): string {
  if (!time) return "Reservation";
  const [h] = time.split(":").map(Number);
  if (h < 15) return "Lunch";
  if (h < 17) return "Afternoon";
  return "Dinner";
}

export async function submitReservation(
  _prev: ReserveActionState,
  formData: FormData,
): Promise<ReserveActionState> {
  // Honeypot — if a bot fills `website`, silently succeed
  if (str(formData, "website")) {
    return { ok: true, message: "Thank you. We will be in touch shortly." };
  }

  const data: ReservationData = {
    date: str(formData, "date"),
    time: str(formData, "time"),
    // Service is no longer collected — derive from time of day for the email.
    service: deriveService(str(formData, "time")),
    guests: str(formData, "guests"),
    fullName: str(formData, "fullName"),
    email: str(formData, "email"),
    phone: str(formData, "phone"),
    country: str(formData, "country") || undefined,
    room: str(formData, "room") || undefined,
    occasion: str(formData, "occasion") || undefined,
    requests: str(formData, "requests") || undefined,
    submittedAt: new Date().toISOString(),
  };

  const errors: Partial<Record<keyof ReservationData, string>> = {};
  const now = phuketNow();
  if (!validDate(data.date) || data.date < now.date)
    errors.date = "Choose today or later";
  if (
    !slots.includes(data.time) ||
    (data.date === now.date && data.time <= now.time)
  )
    errors.time = "Choose an available time in Phuket";
  if (
    !Number.isInteger(Number(data.guests)) ||
    Number(data.guests) < 1 ||
    Number(data.guests) > 100
  )
    errors.guests = "Enter 1 to 100 guests";
  if (!data.fullName) errors.fullName = "Please enter your name";
  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = "Please enter a valid email";
  if (!data.phone?.startsWith("+") || !isValidPhoneNumber(data.phone))
    errors.phone = "Enter a valid phone number with country code";

  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      message: "Please complete the required fields.",
      errors,
    };
  }

  const dateLong = new Date(data.date).toLocaleDateString("en-GB", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const subject = `New reservation — ${data.fullName} · ${data.guests} guests · ${dateLong} · ${data.time}`;

  // 1. Write to the yanlong_reservations table (RPCH admin picks it up).
  const dbResult = await insertReservation({
    guest_name: data.fullName,
    email: data.email,
    phone: data.phone,
    date: data.date,
    time: data.time,
    guests: Number(data.guests),
    service: data.service,
    occasion: data.occasion,
    seating_preference: data.room,
    country: data.country,
    special_requests: data.requests,
  });

  // 2. Email as a backup channel (fires whenever RESEND_API_KEY is set).
  const emailResult = await sendEmail({
    to: RESERVATION_TO,
    bcc: RESERVATION_BCC || undefined,
    replyTo: data.email,
    subject,
    html: reservationToHtml(data),
    text: reservationToText(data),
  });

  if (!dbResult.ok && !emailResult.ok) {
    console.error(
      `[reserve] BOTH channels failed — db: ${dbResult.error}, email: ${emailResult.ok ? "ok" : emailResult.error}`,
    );
    return {
      ok: false,
      message:
        "We could not send your request automatically. Please call 061-172-9697 — apologies for the inconvenience.",
    };
  }

  // 3. Send a confirmation copy to the guest. We do not block the form on this
  //    — the booking is already saved and the team is notified. Best-effort.
  await sendEmail({
    to: data.email,
    subject: `Yan Long — Your reservation request for ${dateLong}`,
    html: reservationConfirmToHtml(data),
    text: reservationConfirmToText(data),
    replyTo: RESERVATION_TO[0],
  });

  return {
    ok: true,
    accepted: dbResult.ok || emailResult.transport === "resend",
    message:
      "Thank you. We received your request. Please wait for the team to confirm your table by email or phone.",
  };
}
