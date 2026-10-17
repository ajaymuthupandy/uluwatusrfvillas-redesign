import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import PageShell from "@/components/PageShell";
import { CONTACT, MAP_URL, WHATSAPP_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Reservations 10am – 8pm Bali time. Jalan Pantai Suluban, Uluwatu, Pecatu, Bali.",
};

const EMAILS = [
  ["General", CONTACT.emails.general],
  ["Reservations", CONTACT.emails.reservations],
  ["Events", CONTACT.emails.events],
  ["Mana", CONTACT.emails.mana],
  ["Marketing", CONTACT.emails.marketing],
] as const;

export default function ContactPage() {
  return (
    <PageShell footerTone="dark">
      <section className="grid min-h-[100svh] lg:grid-cols-2">
        <div className="relative min-h-[50svh]">
          <Image src="/images/home/Flawless-waves.jpg" alt="" fill priority sizes="(min-width: 1024px) 95vw, 170vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/50" />
          <div className="absolute inset-x-0 bottom-0 grid gap-2 p-[var(--gutter)] text-stone">
            <p className="text-[15px] text-stone/70">Reservations {CONTACT.reservationsHours}</p>
            <a href={CONTACT.phoneHref} className="display-md hover:text-gold">
              {CONTACT.phone}
            </a>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="link-gold mt-2 w-fit">
              WhatsApp
            </a>
          </div>
        </div>
        {/* On phones this follows the photo, so it needs no room for the header (was a ~100px empty gap). */}
        <div className="tone-dark grid content-center gap-10 px-[var(--gutter)] pb-[var(--section-y)] pt-12 lg:pt-28">
          <div className="grid gap-4">
            <h1 className="display-xl">Contact</h1>
            <p className="lede">Questions about the villas, events or Mana, sent straight to our team.</p>
          </div>
          <ContactForm dark />
        </div>
      </section>

      <section className="section tone-dark grid gap-10 md:grid-cols-[1fr_1.4fr]">
        <div className="grid content-start gap-3">
          <h2 className="display-md">Find us</h2>
          <a href={MAP_URL} target="_blank" rel="noopener" className="text-[16px] leading-relaxed text-stone/70 hover:text-gold">
            {CONTACT.address}
          </a>
          <p className="mt-2 text-[15px] text-stone/70">
            Check-in {CONTACT.checkIn} · Check-out {CONTACT.checkOut}
          </p>
        </div>
        <dl className="grid gap-1.5 sm:grid-cols-2">
          {EMAILS.map(([k, v]) => (
            <div key={k} className="bg-stone/5 px-5 py-4">
              <dt className="text-[15px] text-stone/70">{k}</dt>
              <dd className="mt-1">
                <a href={`mailto:${v}`} className="inline-block py-1 text-[16px] [overflow-wrap:anywhere] hover:text-gold">
                  {v}
                </a>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </PageShell>
  );
}
