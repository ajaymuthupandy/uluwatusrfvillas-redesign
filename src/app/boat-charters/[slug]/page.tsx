import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ContactForm from "@/components/ContactForm";
import InquiryBlock from "@/components/InquiryBlock";
import Gallery from "@/components/Gallery";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import { boatBySlug, boats } from "@/content/boats";
import { imgs } from "@/lib/images";

export function generateStaticParams() {
  return boats.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const b = boatBySlug((await params).slug);
  return b ? { title: `${b.name} — ${b.tag}`, description: b.line } : {};
}

export default async function BoatPage({ params }: { params: Promise<{ slug: string }> }) {
  const boat = boatBySlug((await params).slug);
  if (!boat) notFound();
  const other = boats.find((b) => b.slug !== boat.slug)!;

  return (
    <PageShell footerTone="dark">
      <PageHero image={boat.hero} title={boat.name} line={boat.line}>
        <a href="#charter" className="btn btn-solid">
          Charter enquiries
        </a>
      </PageHero>

      <section className="grid bg-night text-stone sm:grid-cols-2 lg:grid-cols-4">
        {boat.specs.map(([k, v]) => (
          <div key={k} className="bg-stone/5 px-6 py-7">
            <p className="text-[15px] text-stone/70">{k}</p>
            <p className="mt-3 font-display text-[28px] leading-none text-gold">{v}</p>
          </div>
        ))}
      </section>

      <section className="section tone-light grid gap-1.5 md:grid-cols-3">
        {boat.points.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08} className="grid content-start gap-4 bg-paper p-8">
            <h2 className="display-md">{p.title}</h2>
            <p className="text-[16px] leading-relaxed text-muted">{p.text}</p>
          </Reveal>
        ))}
      </section>

      <section>
        <Gallery images={imgs(boat.gallery, boat.name)} />
      </section>

      {boat.trips && (
        <section className="section tone-light">
          <h2 className="display-lg mb-8">Trips</h2>
          <div className="grid gap-1.5 md:grid-cols-2 xl:grid-cols-3">
            {boat.trips.map((t) => (
              <article key={t.title} className="grid grid-rows-[auto_1fr] bg-paper">
                <div className="relative aspect-[3/2]">
                  <Image src={t.image} alt={t.title} fill sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                  <span className="absolute left-4 top-4 bg-night/80 px-3 py-2 text-[15px] text-stone">{t.kind}</span>
                </div>
                <div className="grid content-between gap-6 p-6">
                  <div className="grid gap-3">
                    <h3 className="font-display text-[24px] leading-tight">{t.title}</h3>
                    <p className="text-[16px] leading-relaxed text-muted">{t.text}</p>
                    {t.season && <p className="text-[15px] text-bronze">{t.season}</p>}
                  </div>
                  <dl className="grid gap-1 pt-4">
                    {t.prices.map(([k, v]) => (
                      <div key={k} className="flex justify-between gap-4 text-[15px]">
                        <dt className="text-muted">{k}</dt>
                        <dd className="font-medium">{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </article>
            ))}
            <div className="grid content-center gap-3 bg-night p-8 text-stone">
              <p className="font-display text-[24px]">Optional surf guide</p>
              <p className="text-[14px] text-stone/65">+ IDR 5,000,000 per day on surf strikes. Overnight trips exclude accommodation.</p>
            </div>
          </div>
        </section>
      )}

      <InquiryBlock id="charter" image={boat.gallery[1] ?? boat.hero} title="Charter enquiries">
        <Link href={`/boat-charters/${other.slug}`} className="link-gold w-fit">
          Or see the {other.name}, {other.tag}
        </Link>
        <ContactForm subjects={["Charters"]} dark />
      </InquiryBlock>
    </PageShell>
  );
}
