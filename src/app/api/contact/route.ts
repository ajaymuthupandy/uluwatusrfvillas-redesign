import { NextResponse } from "next/server";
import { CONTACT } from "@/lib/site";

const INBOX: Record<string, string> = {
  Weddings: CONTACT.emails.events,
  Retreats: CONTACT.emails.events,
  Events: CONTACT.emails.events,
  Bookings: CONTACT.emails.reservations,
  Yoga: CONTACT.emails.general,
  Press: CONTACT.emails.marketing,
  Charters: CONTACT.emails.reservations,
  Other: CONTACT.emails.general,
};

function inboxFor(subject: string) {
  return INBOX[subject] ?? CONTACT.emails.general;
}

/**
 * Sends enquiries through Resend when RESEND_API_KEY is configured. Without it the client
 * falls back to opening the visitor's mail app addressed to the right inbox.
 */
export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as Record<string, string> | null;
  const name = body?.name?.trim();
  const email = body?.email?.trim();
  const message = body?.message?.trim();
  const subject = body?.subject?.trim() || "Other";

  if (!name || !email || !message || !/^\S+@\S+\.\S+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "Please fill in your name, a valid email and a message." }, { status: 400 });
  }

  const to = inboxFor(subject);
  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ ok: false, fallback: true, to });

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM ?? "Uluwatu Surf Villas <website@uluwatusurfvillas.com>",
      to,
      reply_to: email,
      subject: `[Website] ${subject} — ${name}`,
      text: `${message}\n\n— ${name} <${email}>`,
    }),
  });

  if (!res.ok) return NextResponse.json({ ok: false, fallback: true, to });
  return NextResponse.json({ ok: true });
}
