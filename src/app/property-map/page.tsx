import type { Metadata } from "next";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import PropertyMap from "@/components/PropertyMap";
import { CATEGORIES, hotspots, mapImage, villaLabel, villas } from "@/content/villas";
import { img } from "@/lib/images";

export const metadata: Metadata = {
  title: "Property Map",
  description: "Guy Hastings' hand-drawn map of Uluwatu Surf Villas — every villa, Mana, the yoga shala, the skate park and the stairs to the beach.",
};

const PLACES = [
  ["Mana Restaurant & Reception", "/restaurant"],
  ["Morning Light Yoga", "/yoga"],
  ["Board Room", "/surf"],
  ["Stairs to the Beach", "/surf"],
  ["Skate Park", "/skate"],
] as const;

export default function PropertyMapPage() {
  return (
    <PageShell footerTone="dark">
      <section className="tone-dark overflow-x-clip pt-28">
        <div className="grid gap-3 px-[var(--gutter)] pb-8">
          <h1 className="display-lg">Property map</h1>
          <p className="lede max-w-xl">Every villa, Mana, the yoga shala, the skate park and the stairs to the beach. Select a pin to see what&apos;s there.</p>
        </div>
        <PropertyMap map={img(mapImage)} hotspots={hotspots} sizes="100vw" />
      </section>
      <section className="section tone-dark grid gap-10 md:grid-cols-2 xl:grid-cols-4">
        {CATEGORIES.map((c) => (
          <div key={c.key}>
            <h2 className="mb-4 font-display text-[26px]">{c.label}</h2>
            <ul className="grid text-[16px]">
              {villas
                .filter((v) => v.category === c.key)
                .map((v) => (
                  <li key={v.slug}>
                    <Link href={`/villas/${v.slug}`} className="flex items-baseline justify-between gap-4 py-1.5 text-stone/75 hover:text-gold">
                      <span>{villaLabel(v)}</span>
                      <span className="italic-line text-[17px] text-gold">{v.balinese}</span>
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        ))}
        <div>
          <h2 className="mb-4 font-display text-[26px]">Around the property</h2>
          <ul className="grid text-[16px]">
            {PLACES.map(([label, href]) => (
              <li key={label}>
                <Link href={href} className="inline-block py-1.5 text-stone/75 hover:text-gold">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-[15px] text-stone/70">Map illustrated by Guy Hastings, 2023</p>
        </div>
      </section>
    </PageShell>
  );
}
