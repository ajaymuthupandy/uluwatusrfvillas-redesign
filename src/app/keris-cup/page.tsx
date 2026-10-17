import type { Metadata } from "next";
import Image from "next/image";
import Countdown from "@/components/Countdown";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Keris Cup",
  description: "An invitational skate and surf event at Uluwatu Surf Villas, 3–8 November 2026.",
};

const INQUIRE = "https://uluwatusurfvillas.com/november-stays-at-uluwatu-surf-villas-form/";
const IG = "https://www.instagram.com/thekeriscup/";

const TROPHIES = [
  { title: "The Big Keris", text: "Best combined performance across skate and surf." },
  { title: "The Jay Adams Award", text: "You'll know it when you see it. The winner takes home the smaller keris." },
  { title: "Best Surfer", text: "Judged from clips filmed through the week at Uluwatu and around Bali." },
  { title: "Best Skater", text: "Decided live at the final bowl jam on Saturday 7 November." },
];

const SCHEDULE = [
  { day: "Thursday 5 November", title: "Artshow & Merch Launch", place: "Mana" },
  { day: "Friday 6 November", title: "Film Screening", place: "Mana poolside" },
  { day: "Saturday 7 November", title: "Final Bowl Jam", place: "The bowl" },
];

export default function KerisCupPage() {
  return (
    <PageShell footerTone="dark">
      <section className="tone-dark grid min-h-[100svh] gap-10 px-[var(--gutter)] pb-[var(--section-y)] pt-32 lg:grid-cols-[minmax(0,0.85fr)_1fr] lg:items-center">
        <a href={IG} target="_blank" rel="noopener" className="relative block aspect-[3/4] w-full max-w-[520px] overflow-hidden">
          <Image quality={90} src="/images/keris-cup/KERIS_CUP_POSTER.jpg" alt="Keris Cup poster" fill priority sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" />
        </a>
        <div className="grid gap-8">
          <h1 className="display-xl">Keris Cup</h1>
          <p className="lede max-w-xl">
            An invitational skate and surf event for people committed to both disciplines. It started here in October 2025 and returns 3–8 November 2026.
          </p>
          <Countdown to="2026-11-03T00:00:00+08:00" endsAt="2026-11-08T23:59:00+08:00" liveLabel="Keris Cup is on now" />
          <div className="flex flex-wrap gap-3">
            <a href={INQUIRE} target="_blank" rel="noopener" className="btn btn-solid">
              Enquire
            </a>
            <a href={IG} target="_blank" rel="noopener" className="btn btn-ghost">
              @thekeriscup
            </a>
          </div>
        </div>
      </section>

      <section className="section tone-dark pt-0">
        <h2 className="display-lg mb-8">What&apos;s on</h2>
        <div className="grid gap-1.5 md:grid-cols-3">
          {SCHEDULE.map((s, i) => (
            <Reveal key={s.day} delay={i * 0.08} className="grid min-h-[200px] content-between gap-8 bg-stone/5 p-8">
              <span className="text-[15px] text-gold">{s.day}</span>
              <div>
                <p className="font-display text-[28px] leading-tight">{s.title}</p>
                <p className="mt-2 text-[15px] text-stone/70">{s.place}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-4 text-[15px] text-stone/70">All three are open to guests and visitors</p>
      </section>

      {/* No top padding: the section above already ends with its own, so the gaps match the rest of the page. */}
      <section className="section tone-dark grid gap-12 pt-0 lg:grid-cols-2">
        <div className="grid content-start gap-6">
          <h2 className="display-lg">The Keris</h2>
          <p className="lede">
            A sacred dagger of the Indonesian archipelago, forged by a master smith from layers of iron and steel. UNESCO recognised it as Intangible Cultural Heritage of Humanity in 2005.
          </p>
          <p className="italic-line text-[24px] leading-snug text-gold">
            Forged by a Balinese blacksmith and blessed by a mangku — the trophy should belong to the place.
          </p>
        </div>
        <div>
          <h2 className="display-lg mb-6">The trophies</h2>
          <ul className="grid gap-1.5 sm:grid-cols-2">
            {TROPHIES.map((t) => (
              <li key={t.title} className="grid gap-3 bg-stone/5 p-6">
                <p className="font-display text-[22px]">{t.title}</p>
                <p className="text-[16px] leading-relaxed text-stone/60">{t.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section tone-dark !bg-abyss grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
        <div className="grid gap-3">
          <h2 className="display-md">Stay through it</h2>
          <p className="lede max-w-2xl">Stays of five nights or more in November are available at a reduced rate — during the competition, or once the cliff settles back into itself.</p>
        </div>
        <a href={INQUIRE} target="_blank" rel="noopener" className="btn w-fit">
          Enquire
        </a>
      </section>
    </PageShell>
  );
}
