import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import Gallery from "@/components/Gallery";
import InquiryBlock from "@/components/InquiryBlock";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import StatusPill from "@/components/StatusPill";
import { pageImgs } from "@/content/pages";
import { imgs } from "@/lib/images";

export const metadata: Metadata = {
  title: "Yoga — Morning Light Yoga Studio",
  description: "Daily 7:30am classes in an open-air reclaimed teak shala above the waves of Uluwatu.",
};

export default function YogaPage() {
  const photos = pageImgs("yoga", ["MLY-Logo-H-WHT-2x.png", "Yoga-Studio-Sunset-Seewah-Russo-lowres.jpg", "Khat-Yoga-150dpi--teisbe-0047.jpg"]);

  return (
    <PageShell footerTone="dark">
      <PageHero
        image="/images/yoga/Yoga-Studio-Sunset-Seewah-Russo-lowres.jpg"
        title="Morning Light Yoga"
        line="An open-air reclaimed teak yoga temple, surrounded by waves and lush jungle."
      >
        <StatusPill kind="yoga" />
      </PageHero>

      <section className="grid lg:grid-cols-2">
        <div className="grid content-center gap-8 px-[var(--gutter)] py-[var(--section-y)]">
          <Reveal className="grid gap-6">
            <h2 className="display-lg">One class, every morning</h2>
            <p className="lede max-w-md">From first-timers to serious practitioners. No need to book ahead: come a few minutes early and make yourself comfortable.</p>
          </Reveal>
          <div className="grid grid-cols-3 gap-1.5">
            {[
              ["7:30am", "Every day"],
              ["75", "Minute class"],
              ["150K", "IDR per class"],
            ].map(([v, l]) => (
              <div key={l} className="bg-paper p-5">
                <p className="font-display text-[clamp(26px,3vw,40px)] leading-none text-gold">{v}</p>
                <p className="mt-3 text-[15px] text-muted">{l}</p>
              </div>
            ))}
          </div>
          <p className="text-[15px] tracking-wide text-muted">Manduka mats, cork blocks and straps are provided.</p>
        </div>
        <div className="relative min-h-[420px]">
          <Image src="/images/yoga/Khat-Yoga-150dpi--teisbe-0047.jpg" alt="The Morning Light yoga shala in the jungle" fill sizes="(min-width: 1024px) 60vw, 160vw" className="object-cover" />
        </div>
      </section>

      <section>
        <Gallery images={imgs(photos, "Morning Light Yoga")} limit={9} />
      </section>

      <InquiryBlock image={photos[1] ?? photos[0]} imagePosition="center 20%" title="Yoga enquiries">
        <p className="lede max-w-md">Ask about private sessions, group bookings or the daily class.</p>
        <ContactForm subjects={["Yoga"]} dark />
      </InquiryBlock>
    </PageShell>
  );
}
