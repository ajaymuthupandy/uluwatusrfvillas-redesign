import Image from "next/image";
import Link from "next/link";
import Countdown from "@/components/Countdown";
import DaysBand, { type Day } from "@/components/DaysBand";
import MonumentHero from "@/components/MonumentHero";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import Split from "@/components/Split";
import { SunsetTime } from "@/components/SunsetLine";
import SwellDivider from "@/components/SwellDivider";
import VillaIndex from "@/components/VillaIndex";
import { villas } from "@/content/villas";

const days: Day[] = [
  { title: "Surf", note: "Our staircase ends at a channel between two waves.", href: "/surf", image: "/images/home/Beach-1-lowres-min.jpg", grow: 5 },
  { title: "Mana", note: "Breakfast to late dinner, facing the sunset.", href: "/restaurant", image: "/images/home/tommy-schultz_com-61.jpg", grow: 2 },
  { title: "Yoga", note: "Morning Light, 7:30am every day, in the jungle shala.", href: "/yoga", image: "/images/home/Yoga-and-surf.jpg", grow: 3 },
  { title: "Skate", note: "A two-tone concrete bowl with a spine, hips and extensions.", href: "/skate", image: "/images/home/uluwatusurfvillas-skatepark.jpg", grow: 2 },
  { title: "Weddings", note: "Vows on the cliff top as the sun goes into the ocean.", href: "/weddings", image: "/images/home/Making-memories.jpg", grow: 3 },
  { title: "Retreats", note: "Bring your group for a tropical retreat beside the ocean.", href: "/retreats", image: "/images/home/home-Flow.jpg", grow: 2 },
];

export default function Home() {
  const facts = [
    { value: String(villas.length), note: "Cliff front, ocean view and jungle view villas" },
    { value: "5'6\"–9'", note: "Board sizes in the board room, free for guests" },
    { value: "7:30am", note: "Morning Light yoga, every day" },
    { value: <SunsetTime key="s" />, note: "Sunset over the reef, seen from the cliff" },
  ];

  return (
    <PageShell footerTone="dark">
      <MonumentHero video="/video/usv-property-film.mp4" poster="/images/home/1st-hero.jpg" />

      {/* What it is, and the four numbers that make it so, beside the view from the cliff */}
      <section className="tone-light grid gap-y-[var(--gutter)] p-[var(--gutter)] lg:grid-cols-12 lg:pr-0">
        <div className="relative min-h-[360px] overflow-hidden lg:col-span-5 lg:min-h-0">
          <Image
            src="/images/home/surf-paradise-homepage-uluwatusurfvillas-cropped.jpg"
            alt="A surfer on the Uluwatu reef, seen from the cliff"
            fill
            sizes="(min-width: 1024px) 66vw, 130vw"
            className="reveal-settle object-cover"
          />
        </div>
        <div className="grid content-center gap-10 py-[var(--section-y)] lg:col-span-7 lg:px-[var(--gutter)]">
          <Reveal className="grid gap-6">
            <h2 className="display-lg max-w-[14ch]">Our own stairs to the reef</h2>
            <p className="lede max-w-[38rem]">
              Barefoot luxury in reclaimed teak and ironwood on the cliff above Suluban. Walk down our private staircase and paddle out through the channel between two waves.
            </p>
          </Reveal>

          <dl className="grid grid-cols-2 gap-1.5 xl:grid-cols-4">
            {facts.map((f, i) => (
              <Reveal key={i} delay={i * 0.08} className="grid content-between gap-6 bg-paper p-5">
                <dt className="font-display text-[clamp(34px,3.2vw,52px)] !font-[800] leading-[0.9] !tracking-[-0.035em]">{f.value}</dt>
                <dd className="text-[15px] leading-snug text-muted">{f.note}</dd>
              </Reveal>
            ))}
          </dl>

          <div className="flex flex-wrap gap-x-8 gap-y-3">
            <Link href="/history" className="link-gold">
              How it started
            </Link>
            <Link href="/property-map" className="link-gold">
              Property map
            </Link>
          </div>
        </div>
      </section>

      {/* A day here */}
      <section className="tone-dark pt-[var(--section-y)]">
        <div className="flex flex-wrap items-baseline gap-x-8 gap-y-2 px-[var(--gutter)] pb-6">
          <h2 className="display-md">A day on the cliff</h2>
          <p className="max-w-[34rem] text-[17px] text-stone/80">Surf at dawn, then the rest of the day on the cliff.</p>
        </div>
        <DaysBand days={days} />
      </section>

      <section className="tone-paper">
        <VillaIndex villas={villas} />
      </section>

      {/* Keris Cup: happening next */}
      <section className="tone-dark grid items-center gap-x-12 gap-y-8 px-[var(--gutter)] pb-[clamp(28px,3.5vw,56px)] pt-[var(--section-y)] lg:grid-cols-[auto_1fr_auto]">
        <Reveal>
          <Link href="/keris-cup" className="group relative block aspect-[3/4] w-56 overflow-hidden lg:w-64">
            <Image
              src="/images/keris-cup/KERIS_CUP_POSTER.jpg"
              alt="Keris Cup poster"
              fill
              sizes="256px"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </Link>
        </Reveal>
        <Reveal delay={0.1} className="grid gap-4">
          <h2 className="display-lg">Keris Cup, 3–8 November</h2>
          <p className="lede max-w-xl">Surfers and skaters, one week on the cliff. The bowl jam final is on Saturday 7 November.</p>
          <Link href="/keris-cup" className="link-gold w-fit">
            The week&apos;s programme
          </Link>
        </Reveal>
        <Reveal delay={0.2}>
          <Countdown to="2026-11-03T00:00:00+08:00" endsAt="2026-11-08T23:59:00+08:00" liveLabel="Keris Cup is on now" />
        </Reveal>
      </section>

      {/* A heavy gold rule, broken by a swell, between the event and the boat */}
      <SwellDivider />

      <Split tone="dark" image="/images/boat-charters/usv-pagi-bumi-hero.jpg" title="The Pagi Bumi">
        <p className="lede">
          A 33-metre Phinisi, hand-built from ironwood and teak in South Sulawesi. Three air-conditioned cabins and a rooftop deck for slow mornings on the water.
        </p>
        <Link href="/boat-charters" className="btn w-fit">
          See the charters
        </Link>
      </Split>
    </PageShell>
  );
}
