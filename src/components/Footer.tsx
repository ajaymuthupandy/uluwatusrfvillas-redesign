import Image from "next/image";
import Link from "next/link";
import { BOOKING_URL, CONTACT, INSTAGRAM_URL, MAP_URL, WHATSAPP_URL, YOUTUBE_URL } from "@/lib/site";
import BaliClock from "./BaliClock";

export type Tone = "light" | "paper" | "dark";

const GROUPS = [
  {
    title: "Stay",
    links: [
      ["Villas", "/villas"],
      ["Property map", "/property-map"],
      ["Boat charters", "/boat-charters"],
      ["Terms", "/terms-and-conditions"],
    ],
  },
  {
    title: "Days here",
    links: [
      ["Mana Uluwatu", "/restaurant"],
      ["Yoga", "/yoga"],
      ["Surf", "/surf"],
      ["Skatepark", "/skate"],
    ],
  },
  {
    title: "Events",
    links: [
      ["Weddings", "/weddings"],
      ["Retreats", "/retreats"],
      ["Workshops", "/workshops"],
      ["Keris Cup", "/keris-cup"],
    ],
  },
  {
    title: "Stories",
    links: [
      ["History", "/history"],
      ["News", "/news"],
      ["Mana Gallery", "/mana-gallery"],
      ["Press", "/press"],
    ],
  },
] as const;

/**
 * A short close that carries on the surface of the section above it, in normal document flow,
 * so the page ends in one continuous field instead of a separate slab sliding over it.
 */
export default function Footer({ tone = "dark" }: { tone?: Tone }) {
  const dark = tone === "dark";
  const bg = dark ? "bg-night text-stone" : tone === "paper" ? "bg-paper text-ink" : "bg-stone text-ink";
  const soft = dark ? "text-stone/70" : "text-muted";
  const step = dark ? "bg-abyss" : tone === "paper" ? "bg-mist" : "bg-paper";

  return (
    <footer className={`relative z-0 ${bg}`}>
      <div className="grid gap-x-8 gap-y-10 px-[var(--gutter)] pb-10 pt-12 md:grid-cols-[1.2fr_repeat(4,minmax(0,1fr))_1.3fr]">
        <div className="grid content-start gap-5">
          <Image quality={90}
            src="/images/brand/USV_NEW_LOGO_WHITE.png"
            alt="Uluwatu Surf Villas"
            width={400}
            height={126}
            className={`h-auto max-h-[44px] w-auto ${dark ? "" : "invert"}`}
          />
          <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn w-fit">
            Book a villa
          </a>
        </div>

        <nav aria-label="Footer" className="col-span-full grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-4 md:col-span-4">
          {GROUPS.map((g) => (
            <div key={g.title}>
              <p className="mb-3 font-display text-[22px] leading-none">{g.title}</p>
              {/* Each link carries its own vertical padding (in place of the list gap) so it is a comfortable tap target. */}
              <ul className="grid">
                {g.links.map(([label, href]) => (
                  <li key={href}>
                    <Link href={href} className={`inline-block py-1 text-[17px] transition-colors hover:text-gold ${soft}`}>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <address className={`grid content-start text-[17px] not-italic ${soft}`}>
          <p className={`mb-3 font-display text-[22px] leading-none ${dark ? "text-stone" : "text-ink"}`}>Find us</p>
          <a href={MAP_URL} target="_blank" rel="noopener" className="py-1 hover:text-gold">
            {CONTACT.address}
          </a>
          <a href={CONTACT.phoneHref} className="py-1 hover:text-gold">
            {CONTACT.phone}
          </a>
          <a href={`mailto:${CONTACT.emails.general}`} className="py-1 hover:text-gold">
            {CONTACT.emails.general}
          </a>
        </address>
      </div>

      <div className={`flex flex-col gap-3 px-[var(--gutter)] py-4 text-[14px] md:flex-row md:items-center md:justify-between ${step} ${soft}`}>
        <span>© Uluwatu Surf Villas · Check-in {CONTACT.checkIn}, check-out {CONTACT.checkOut}</span>
        <BaliClock className="!text-[14px]" />
        <span className="flex gap-6">
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener" className="py-1.5 hover:text-gold">
            Instagram
          </a>
          <a href={YOUTUBE_URL} target="_blank" rel="noopener" className="py-1.5 hover:text-gold">
            YouTube
          </a>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="py-1.5 hover:text-gold">
            WhatsApp
          </a>
        </span>
      </div>
    </footer>
  );
}
