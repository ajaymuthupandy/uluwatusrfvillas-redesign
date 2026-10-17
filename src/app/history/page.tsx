import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import Rail from "@/components/Rail";
import ReadMore from "@/components/ReadMore";
import Split from "@/components/Split";

export const metadata: Metadata = {
  title: "History",
  description: "From Morning of the Earth in 1971 to the cliff above Uluwatu today — the story of Uluwatu Surf Villas.",
};

const TIMELINE = [
  { year: "1971", text: "Alby Falzon's Morning of the Earth reveals Bali's virtually undiscovered waves.", image: "/images/history/BW-scan_16-1920w.jpg" },
  { year: "1971", text: "Dick Hoole photographs Wayne Lynch in a barrel — the first ever caught on film at Uluwatu.", image: "/images/history/DH_feb_9-1920w.jpg" },
  { year: "’70s", text: "The footage reaches Gerry Lopez, who makes the pilgrimage from Hawaii to have his turn.", image: "/images/history/DH_Lopez_14_bw.jpg" },
  { year: "2001", text: "Bali Villas opens, inspired by the pioneering surfers of the golden ’70s.", image: "/images/home/home-CliffFrontVillas-1.jpg" },
  { year: "2008", text: "New ownership, and a new name: Uluwatu Surf Villas.", image: "/images/home/Luxury-cliff-front-villas.jpg" },
  { year: "2014", text: "Morning Light Yoga Studio debuts with ocean-view vinyasa classes.", image: "/images/yoga/Yoga-Studio-Sunset-Seewah-Russo-lowres.jpg" },
  { year: "2018", text: "Mana Uluwatu adds all-day dining and drinking to the trifecta.", image: "/images/restaurant/uluwatusurfvillas-mana.jpg" },
  { year: "2022", text: "A two-tone concrete skate park in the jungle, and a reclaimed teak deck steps from the beach.", image: "/images/skate/LawrenceN-USV-2208-0470-72dpi.jpg" },
  { year: "2025", text: "The first Keris Cup brings the world's best surfers and skaters to the cliff.", image: "/images/keris-cup/KERIS_CUP_POSTER.jpg" },
];

export default function HistoryPage() {
  return (
    <PageShell footerTone="paper">
      <PageHero image="/images/history/BW-scan_16-1920w.jpg" title="History" line="How a few bungalows on the Uluwatu cliff became the villas, the bowl and Mana." />

      <section className="section tone-dark">
        <div className="mb-10 md:pr-28">
          <h2 className="display-lg">How it started</h2>
        </div>
        <Rail label="Timeline">
          {TIMELINE.map((t, i) => (
            <article key={i} className="grid w-[78vw] shrink-0 snap-start grid-rows-[auto_auto_1fr] gap-5 sm:w-[340px]">
              <div className="relative aspect-[4/3] overflow-hidden bg-abyss">
                <Image src={t.image} alt={`${t.year}: ${t.text}`} fill sizes="(min-width: 640px) 400px, 90vw" className="object-cover grayscale-[35%]" />
              </div>
              <p className="font-display text-[56px] leading-none text-gold">{t.year}</p>
              <p className="pr-6 text-[16px] leading-relaxed text-stone/70">{t.text}</p>
            </article>
          ))}
        </Rail>
        
      </section>

      <Split image="/images/history/LawrenceN-USV-BBQ-0015.jpg" title="Teak and ironwood">
        <p className="lede">
          Villas, bungalows and lofts hand-built with reclaimed teak and ironwood, with Balinese artisan-crafted decor and antiques, and private access to the sand and surf.
        </p>
        <ReadMore
          paragraphs={[
            "Expect beautiful days spent seeking barrels, flowing in the yoga shala, drawing in aromas of incensed air, soaking up golden vistas, and delving into the local culture. An inspiring, rebalancing retreat for those who believe true luxury is all about soul.",
          ]}
        />
      </Split>

      <Split tone="paper" reverse image="/images/history/DH_Lopez_14_bw.jpg" title="What we keep doing">
        <p className="text-[clamp(20px,1.8vw,26px)] font-medium leading-snug">
          An unrivaled Balinese experience of barefoot luxury, at one of the most iconic surf destinations in the world.
        </p>
        <ul className="grid gap-1.5 sm:grid-cols-2">
          {["Complimentary surfboards", "Private stairs to the white sand beach", "On-site yoga with ocean views", "En-suite massage"].map((x) => (
            <li key={x} className="bg-stone p-5 text-[16px]">
              {x}
            </li>
          ))}
        </ul>
      </Split>
    </PageShell>
  );
}
