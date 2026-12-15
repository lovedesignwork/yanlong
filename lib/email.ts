// Server-only email transport. Never log guest details.
import { Resend } from "resend";

export type SendArgs = {
  to: string | string[];
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
  bcc?: string | string[];
};

export type SendResult =
  | { ok: true; id?: string; transport: "resend" | "console" }
  | { ok: false; error: string; transport: "resend" | "console" };

export async function sendEmail(args: SendArgs): Promise<SendResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESERVATION_FROM ?? "Yan Long <onboarding@resend.dev>";

  if (!apiKey || apiKey.startsWith("re_xxxx")) {
    return { ok: false, error: "Email transport unavailable", transport: "console" };
  }

  try {
    const resend = new Resend(apiKey);
    const result = await resend.emails.send({
      from,
      to: args.to,
      subject: args.subject,
      html: args.html,
      text: args.text,
      replyTo: args.replyTo,
      bcc: args.bcc,
    });

    if (result.error) {
      return { ok: false, error: result.error.message, transport: "resend" };
    }
    return { ok: true, id: result.data?.id, transport: "resend" };
  } catch (e) {
    const error = e instanceof Error ? e.message : "Unknown email error";
    return { ok: false, error, transport: "resend" };
  }
}
