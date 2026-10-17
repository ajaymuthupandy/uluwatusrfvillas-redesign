import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import VillaExplorer from "@/components/VillaExplorer";
import { hotspots, mapImage, villas } from "@/content/villas";
import { img } from "@/lib/images";
import { BOOKING_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Villas",
  description: "Cliff Front, Ocean View and Jungle View villas built from reclaimed teak and ironwood above Uluwatu.",
};

export default function VillasPage() {
  return (
    <PageShell footerTone="light">
      <PageHero
        image="/images/home/Luxury-cliff-front-villas.jpg"
        title="Villas"
        line="Pick a villa to find it on Guy Hastings' map of the property, or select a pin on the map."
      >
        <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn btn-solid">
          Check availability
        </a>
      </PageHero>
      <section className="pb-[var(--section-y)]">
        {/* Every villa is listed, so the counts here match the homepage, the index and the property map. */}
        <VillaExplorer villas={villas} map={img(mapImage)} hotspots={hotspots} />
      </section>
    </PageShell>
  );
}
