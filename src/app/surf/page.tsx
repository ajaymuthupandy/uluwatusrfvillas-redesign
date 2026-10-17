import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Gallery from "@/components/Gallery";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import Rail from "@/components/Rail";
import Split from "@/components/Split";
import { pageImgs } from "@/content/pages";
import { imgs } from "@/lib/images";
import { BOOKING_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Surf & Beach Access",
  description: "Private stairs to the reef at Uluwatu, a channel at the bottom of the staircase, and a board room of complimentary surfboards.",
};

// The breaks drawn on Guy Hastings' "Surfing Uluwatu" inset of the property map.
const BREAKS = ["Secrets", "Temples", "The Peak", "Bombie", "Outside Corner", "Racetrack"];
const SHAPERS = ["Jon Pyzel", "Alex Lopez", "Neal Purchase Jr", "Maurice Cole", "Joel Fitzgerald"];

export default function SurfPage() {
  const S = (f: string) => `/images/surf/${f}`;
  const rack = [S("Boardroom.jpg"), S("Surfboard.jpg"), S("A17W0558.jpg")];
  // Left out entirely: a board spec sheet (text too small to read) and a second frame of the shoot used in "Shape your own board".
  const dropped = [S("uluwatusurfvillas-surfboards.jpg"), S("4th-hero-complementary-boards-1.jpg")];
  const used = new Set([...rack, ...dropped, S("uluwatusurfvillas-waves-hero-surf.jpg"), S("jon-pyzel.jpg"), S("Beach-Deck.jpg")]);
  const photos = pageImgs("surf", ["USV_NEW_LOGO_WHITE.png", "KERIS_CUP_POSTER.jpg"]).filter((p) => !used.has(p));

  return (
    <PageShell footerTone="dark">
      <PageHero image={S("uluwatusurfvillas-waves-hero-surf.jpg")} position="center 15%" title="Surf & Beach Access" line="Some of the most iconic waves in the world, directly out front.">
        <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn btn-solid">
          Book a villa
        </a>
      </PageHero>

      {/* The line-up as seen from the villas */}
      <section className="section tone-dark">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:items-end">
          <div className="grid gap-5">
            <h2 className="display-lg">Six breaks out front</h2>
            <p className="lede max-w-md">
              The villas sit directly above the reef, so you can plan your surf before the walk down. A channel between two waves at the bottom of our private staircase makes paddling out a breeze.
            </p>
          </div>
          {/* Names only, so no hover state: they should not look clickable. */}
          <ol className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
            {BREAKS.map((b) => (
              <li key={b} className="grid min-h-[84px] items-end bg-stone/5 p-5">
                <p className="font-display text-[clamp(22px,2.2vw,32px)] leading-none">{b}</p>
              </li>
            ))}
          </ol>
        </div>
        <p className="mt-4 text-[15px] text-stone/70">Works on all tides and every size of swell</p>
      </section>

      <section className="section tone-light">
        <div className="mb-8 grid gap-4 md:grid-cols-[1fr_auto] md:items-end md:pr-28">
          <div className="grid gap-4">
            <h2 className="display-lg">The board room</h2>
            <p className="lede max-w-xl">From 5&apos;6&quot; to over 9&apos;, in all shapes and fin set-ups, from legendary shapers through to soft tops. Our staff will match a board to the day.</p>
          </div>
        </div>
        <Rail label="The Board Room">
          {rack.map((src) => (
            <div key={src} className="relative aspect-[4/5] w-[70vw] shrink-0 snap-start overflow-hidden sm:w-[340px]">
              <Image src={src} alt="Surfboards in the USV board room" fill sizes="(min-width: 640px) 640px, 135vw" className="object-cover" />
            </div>
          ))}
        </Rail>
      </section>

      <Split tone="paper" reverse image={S("jon-pyzel.jpg")} title="Shape your own board">
        <p className="lede">
          In the shaping bay built by Jay Nelson, our in-house shaper Vincent guides you through your own board. Our glassing team turns it around in four days. For in-house guests staying 5 nights or more.
        </p>
        <div>
          <p className="mb-3 text-[15px] text-muted">Who has shaped in the bay</p>
          <p className="font-display text-[20px] leading-relaxed">{SHAPERS.join(" · ")}</p>
        </div>
        <Link href="/contact" className="btn w-fit">
          Ask about shaping
        </Link>
      </Split>

      <section className="tone-dark">
        <Gallery images={imgs(photos, "Surfing at Uluwatu")} limit={9} />
      </section>

      <Split tone="dark" image="/images/keris-cup/KERIS_CUP_POSTER.jpg" contain title="Keris Cup">
        <p className="lede">An invitational skate and surf event for people committed to both disciplines. Returns 3–8 November 2026.</p>
        <Link href="/keris-cup" className="btn w-fit">
          See the Keris Cup
        </Link>
      </Split>
    </PageShell>
  );
}
