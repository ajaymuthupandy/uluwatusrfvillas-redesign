import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import PageShell from "@/components/PageShell";
import { pageImgs } from "@/content/pages";
import { imgs } from "@/lib/images";
import { CONTACT, WHATSAPP_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mana Gallery",
  description: "Since 2013, a new exhibition each month at Mana, supporting talented Indonesian artists.",
};

export default function ManaGalleryPage() {
  const all = pageImgs("mana-gallery");
  const catalogue = all.filter((p) => p.includes("ART_CATALOGUE"));
  const photos = all.filter((p) => !p.includes("ART_CATALOGUE"));

  return (
    <PageShell footerTone="dark">
      <section className="relative isolate flex min-h-[82svh] overflow-hidden bg-night text-stone">
        <video
          className="absolute inset-0 -z-10 h-full w-full object-cover"
          src="/video/usv-art-exhibition.mp4"
          poster={photos[0]}
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/75 via-black/20 to-black/30" />
        <div className="mt-auto grid w-full gap-6 px-[var(--gutter)] pb-[clamp(28px,5vw,64px)] pt-40 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <h1 className="hero-title pb-[0.04em]">Mana Gallery</h1>
            <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-stone/80 md:text-[17px]">
              Since 2013, a new exhibition each month — a platform for talented Indonesian artists.
            </p>
          </div>
          <a href={WHATSAPP_URL} target="_blank" rel="noopener" className="btn btn-solid w-fit">
            WhatsApp {CONTACT.phone}
          </a>
        </div>
      </section>

      {catalogue.length > 0 && (
        <section className="section tone-dark">
          <h2 className="display-lg mb-8">Our catalogue</h2>
          <Gallery images={imgs(catalogue, "Mana Gallery catalogue")} row="[--row:clamp(220px,30vw,460px)]" />
        </section>
      )}

      <section className="tone-dark">
        <Gallery images={imgs(photos, "Mana Gallery exhibition")} limit={12} />
      </section>
    </PageShell>
  );
}
