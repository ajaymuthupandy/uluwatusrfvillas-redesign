import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Past Events",
  description: "Concerts, Balinese dance, charity fundraisers, skate jams and cliffside screenings at Uluwatu Surf Villas.",
};

const E = (f: string) => `/images/past-events/${f}`;

// Captions come straight from the original photo titles.
const EVENTS = [
  { title: "Xavier Rudd", image: E("events-xavier-rudd-concert.jpg"), wide: true },
  { title: "The Yin & Yang of Gerry Lopez — Patagonia screening", image: E("events-Patagonia-film-screening-Gerry-Lopez.jpg") },
  { title: "Sky Brown", image: E("events-Sky-brown.jpg") },
  { title: "Bumi Bajra — traditional Balinese dance", image: E("events-Traditional-balinese-dancing-bumi-bajra-.jpg") },
  { title: "Skatepark opening party", image: E("events-Skatepark-opening.jpg"), wide: true },
  { title: "Dave Rastovich & Lauren Hill", image: E("events-Dave-Rastovich-and-Lauren-Hill.jpg") },
  { title: "Gerry Lopez retreat", image: E("events-Gerry-Lopez-retreat.jpg") },
  { title: "Bowl Jam", image: E("events-SkateJam.jpg") },
  { title: "Ozzie Wright & Jimmy Jazz", image: E("events-Ozzie-Wright-and-jimmy-jazz.jpg") },
  { title: "The Sneakers", image: E("events-The-sneakers.jpg"), wide: true },
  { title: "Andre Mariano & Yuro Nagahara", image: E("events-Andre-Mariano-and-Yuro-Nagahara.jpg") },
  { title: "Xavier Rudd on the cliff", image: E("MiCK-CURLEY_XR_USV-2281.jpg") },
];

export default function PastEventsPage() {
  return (
    <PageShell footerTone="dark">
      <PageHero
        image={E("MiCK-CURLEY_XR_USV-2051.jpg")}
        title="Past Events"
        line="Concerts and Balinese dance, charity fundraisers and cliffside screenings — with artists like Xavier Rudd and Tommy Guerrero."
      />

      <section className="grid grid-flow-dense auto-rows-[clamp(220px,26vw,380px)] grid-cols-2 bg-night md:grid-cols-3">
        {EVENTS.map((e) => (
          <figure key={e.image} className={`group relative overflow-hidden ${e.wide ? "col-span-2" : ""}`}>
            <Image src={e.image} alt={e.title} fill sizes={e.wide ? "(min-width: 768px) 66vw, 100vw" : "(min-width: 768px) 40vw, 85vw"} className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-tide)] group-hover:scale-105" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-5 pt-16 font-display text-[20px] leading-tight text-stone md:text-[24px]">
              {e.title}
            </figcaption>
          </figure>
        ))}
      </section>

      <section className="section tone-dark grid gap-8 md:grid-cols-3">
        {[
          ["Workshops", "Ceramics to cyanotypes, led by local artists.", "/workshops"],
          ["Mana Gallery", "A new exhibition of Indonesian art every month.", "/mana-gallery"],
          ["Keris Cup", "Skate and surf, 3–8 November 2026.", "/keris-cup"],
        ].map(([t, d, href]) => (
          <Link key={href} href={href} className="group grid gap-3 bg-stone/5 p-6 transition-colors hover:bg-stone/10">
            <span className="font-display text-[28px] transition-colors group-hover:text-gold">{t}</span>
            <span className="text-[14px] text-stone/60">{d}</span>
          </Link>
        ))}
      </section>
    </PageShell>
  );
}
