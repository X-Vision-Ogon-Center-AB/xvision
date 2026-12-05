import { Resend } from "resend";

/**
 * Shared helpers for the website's form endpoints (app/api/*).
 *
 * Rules:
 * - A lead must never be lost because one channel fails. Callers send to
 *   HubSpot first and treat the notification e-mail as a second channel; the
 *   visitor only sees an error when *every* channel failed.
 * - Everything a visitor typed is HTML-escaped before it goes into an e-mail.
 * - Spam: forms carry a hidden "website" field (honeypot). People never see it;
 *   bots fill it in. Such submissions are accepted silently and dropped.
 *
 * Env:
 *   RESEND_API_KEY   Resend API key
 *   MARKNAD_EMAIL    who receives the notifications
 *   LEAD_MAIL_FROM   sender address on a domain verified in Resend,
 *                    e.g. "noreply@xvisionkliniken.se". Until it is set, Resend's
 *                    test sender is used, which can only deliver to the Resend
 *                    account owner's own address.
 */

const FALLBACK_FROM = "onboarding@resend.dev";

export function escapeHtml(value: unknown): string {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/** Visitor text for a single-line field such as a subject: escaped, no line breaks, capped. */
export function oneLine(value: unknown, max = 80): string {
  return String(value ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);
}

/** True when the hidden honeypot field was filled in, i.e. almost certainly a bot. */
export function isSpam(body: any): boolean {
  return typeof body?.website === "string" && body.website.trim() !== "";
}

/**
 * Sends the notification e-mail to the clinic.
 * Never throws: returns true when Resend accepted the e-mail.
 */
export async function sendNotification(opts: {
  fromName: string;
  subject: string;
  html: string;
  replyTo?: string;
}): Promise<boolean> {
  const to = process.env.MARKNAD_EMAIL;
  const key = process.env.RESEND_API_KEY;
  if (!to || !key) {
    console.error("Lead e-mail not sent: MARKNAD_EMAIL or RESEND_API_KEY missing");
    return false;
  }
  const from = `${opts.fromName} <${process.env.LEAD_MAIL_FROM || FALLBACK_FROM}>`;
  try {
    const replyTo = opts.replyTo && /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(opts.replyTo) ? opts.replyTo : undefined;
    const { error } = await new Resend(key).emails.send({
      from,
      to: [to],
      subject: oneLine(opts.subject, 120),
      html: opts.html,
      ...(replyTo ? { replyTo } : {}),
    });
    if (error) {
      // Log the reason only, never the lead's details.
      console.error("Lead e-mail rejected by Resend:", (error as any)?.name, (error as any)?.message);
      return false;
    }
    return true;
  } catch (err) {
    console.error("Lead e-mail error:", (err as Error)?.message);
    return false;
  }
}
