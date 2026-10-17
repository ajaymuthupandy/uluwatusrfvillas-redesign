import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import Gallery from "@/components/Gallery";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import PropertyMap from "@/components/PropertyMap";
import Rail from "@/components/Rail";
import ReadMore from "@/components/ReadMore";
import VillaCard from "@/components/VillaCard";
import { CATEGORIES, hotspots, isPlan, mapImage, metricSpec, villaBySlug, villaLabel, villas } from "@/content/villas";
import { img, imgs } from "@/lib/images";
import { BOOKING_URL } from "@/lib/site";

export function generateStaticParams() {
  return villas.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const v = villaBySlug((await params).slug);
  return v ? { title: v.name, description: v.short } : {};
}

export default async function VillaPage({ params }: { params: Promise<{ slug: string }> }) {
  const villa = villaBySlug((await params).slug);
  if (!villa) notFound();

  const category = CATEGORIES.find((c) => c.key === villa.category)!;
  const [lede, ...rest] = villa.body.length ? villa.body : [villa.short];
  const neighbours = villas.filter((v) => v.category === villa.category && v.slug !== villa.slug);
  const hero = villa.gallery[0] ?? villa.card ?? "/images/home/Luxury-cliff-front-villas.jpg";
  const onMap = hotspots.some((h) => h.villa === villa.slug);
  const photos = villa.gallery.slice(1).filter((src) => !isPlan(src));
  const plans = villa.gallery.filter(isPlan);

  return (
    <PageShell footerTone="paper">
      <PageHero
        image={hero}
        title={
          <>
            {villaLabel(villa)}
            {villa.balinese && (
              <span className="mt-3 block font-display text-[clamp(22px,2.4vw,34px)] normal-case leading-none tracking-[-0.01em] text-gold">
                {villa.balinese}
              </span>
            )}
          </>
        }
      >
        {villa.bedrooms && (
          <span className="inline-flex min-h-10 items-center bg-night px-4 text-[15px]">
            {villa.bedrooms} bedrooms
          </span>
        )}
        <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn btn-solid">
          Book a villa
        </a>
      </PageHero>

      <section className="grid gap-10 px-[var(--gutter)] py-[var(--section-y)] lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div className="grid content-start gap-8">
          <p className="font-display text-[clamp(22px,2vw,30px)] leading-snug">{lede}</p>
          <ReadMore paragraphs={rest} />
          {villa.features.length > 0 && (
            // Tiles grow to fill each row, so an odd count never leaves a hole; tiles in a row share one height.
            <dl className="flex flex-wrap gap-1.5">
              {villa.features.map((f) => {
                const [k, ...v] = f.split(":");
                return (
                  <div key={f} className="grid min-w-[150px] grow basis-[calc(33.333%-6px)] content-between gap-2 bg-paper p-4">
                    <dt className="text-[15px] text-muted">{k.trim()}</dt>
                    <dd className="font-display text-[22px] leading-tight">{metricSpec(v.join(":").trim())}</dd>
                  </div>
                );
              })}
            </dl>
          )}
          <div className="flex flex-wrap gap-3">
            <a href={BOOKING_URL} target="_blank" rel="noopener" className="btn btn-solid">
              Check availability
            </a>
            <Link href="/villas" className="btn btn-ghost">
              All villas
            </Link>
          </div>
        </div>
        {onMap && (
          <div className="self-start lg:sticky lg:top-28">
            <PropertyMap map={img(mapImage)} hotspots={hotspots} highlight={villa.slug} cardOnHighlight={false} />
          </div>
        )}
      </section>

      {photos.length > 0 && (
        // No bottom padding: the next section starts straight after the photos, with no stray band between.
        <section>
          <Gallery images={imgs(photos, villa.name)} limit={12} />
        </section>
      )}

      {plans.length > 0 && (
        <section className="section tone-light">
          <h2 className="display-md mb-6">Floor plan</h2>
          <div className="grid gap-1.5 md:grid-cols-2">
            {imgs(plans, `${villaLabel(villa)} floor plan`).map((p, i) => (
              <a key={p.src} href={p.src} target="_blank" rel="noopener" className="block" aria-label={`Open floor plan ${i + 1} full size`}>
                <Image src={p.src} alt={p.alt ?? ""} width={p.width} height={p.height} sizes="(min-width: 768px) 50vw, 100vw" className="h-auto max-h-[80vh] w-full object-contain" />
              </a>
            ))}
          </div>
        </section>
      )}

      {neighbours.length > 0 && (
        <section className="section tone-paper">
          <div className="mb-8 flex items-end justify-between gap-4 md:pr-28">
            <h2 className="display-md">More {category.label} villas</h2>
          </div>
          <Rail label={`More ${category.label} villas`}>
            {neighbours.map((v) => (
              <div key={v.slug} className="w-[72vw] shrink-0 snap-start sm:w-[280px]">
                <VillaCard villa={v} sizes="(min-width: 640px) 540px, 140vw" />
              </div>
            ))}
          </Rail>
        </section>
      )}
    </PageShell>
  );
}
