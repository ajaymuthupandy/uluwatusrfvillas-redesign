"use client";

import { useState } from "react";

// Placeholders double as labels, so they are kept at a readable contrast (was 40%); an empty select matches them.
const field =
  "w-full border-0 border-b-[1.5px] border-current/35 bg-transparent px-0 py-3 text-[16px] font-light tracking-wide outline-none transition-colors placeholder:text-current/70 focus:border-gold";

export default function ContactForm({
  subjects = ["Bookings", "Weddings", "Retreats", "Yoga", "Other"],
  defaultSubject,
  dark = false,
}: {
  subjects?: string[];
  defaultSubject?: string;
  dark?: boolean;
}) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    setState("sending");
    const res = await fetch("/api/contact", { method: "POST", body: JSON.stringify(data) }).catch(() => null);
    const json = res ? await res.json().catch(() => ({})) : {};
    if (json.ok) {
      setState("sent");
      form.reset();
    } else if (json.fallback) {
      const body = encodeURIComponent(`${data.message}\n\n— ${data.name} (${data.email})`);
      window.location.href = `mailto:${json.to}?subject=${encodeURIComponent(data.subject || "Enquiry")}&body=${body}`;
      setState("idle");
    } else {
      setError(json.error ?? "Something went wrong — please email us directly.");
      setState("error");
    }
  }

  if (state === "sent") {
    return <p className="display-md">Thank you — we&apos;ll get back to you shortly.</p>;
  }

  return (
    <form onSubmit={onSubmit} className={`grid gap-5 ${dark ? "text-stone" : "text-ink"}`}>
      <div className="grid gap-5 sm:grid-cols-2">
        <input name="name" required placeholder="Name" aria-label="Name" autoComplete="name" className={field} />
        <input name="email" type="email" required placeholder="Email" aria-label="Email" autoComplete="email" className={field} />
      </div>
      {subjects.length > 1 ? (
        <select name="subject" defaultValue={defaultSubject ?? ""} aria-label="Subject" className={`${field} appearance-none invalid:text-current/70`} required>
          <option value="" disabled>
            Subject
          </option>
          {subjects.map((s) => (
            <option key={s} value={s} className="text-ink">
              {s}
            </option>
          ))}
        </select>
      ) : (
        <input type="hidden" name="subject" value={subjects[0]} />
      )}
      <textarea name="message" required rows={dark ? 3 : 4} placeholder="Message" aria-label="Message" className={`${field} resize-none`} />
      {state === "error" && <p className="text-[15px] text-bronze">{error}</p>}
      <button type="submit" disabled={state === "sending"} className="btn btn-solid w-fit disabled:opacity-60">
        {state === "sending" ? "Sending…" : "Send"}
      </button>
    </form>
  );
}
