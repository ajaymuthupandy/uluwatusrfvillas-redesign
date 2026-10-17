import type { Metadata } from "next";
import EventList from "@/components/EventList";
import Gallery from "@/components/Gallery";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import { pageImgs } from "@/content/pages";
import { imgs } from "@/lib/images";
import { CONTACT } from "@/lib/site";

export const metadata: Metadata = {
  title: "Workshops",
  description: "Art courses, apnea trainings and spiritual afternoons at Mana and Morning Light Yoga Studio.",
};

const RMS = "https://bookings12.rmscloud.com/Rates/Facility/14236/173";

const EVENTS = [
  { date: "2026-09-27", label: "Sunday, 27 September 2026", title: "Canang Sari Workshop", href: `${RMS}/70?A=2026-09-27&D=2026-09-27&St=11:00&Et=13:00&Dt=1&Ad=1&catIds=70` },
  { date: "2026-10-04", label: "Sunday, 4 October 2026", title: "Natural Incense Workshop", href: `${RMS}/63?A=2026-10-04&D=2026-10-04&St=11:00&Et=13:00&Dt=1&Ad=1&catIds=63` },
  { date: "2026-10-18", label: "Sunday, 18 October 2026", title: "Ceramics Hand Building", href: `${RMS}/62?A=2026-10-18&D=2026-10-18&St=11:00&Et=13:00&Dt=1&Ad=1&catIds=62` },
];

export default function WorkshopsPage() {
  const photos = pageImgs("workshops");
  return (
    <PageShell footerTone="dark">
      <PageHero
        image={photos[0]}
        title="Workshops"
        line="Painting, linoleum cuts, sketching, apnea and spiritual afternoons — for young and old, at Mana and Morning Light Yoga Studio."
      />

      <section className="section tone-dark">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="display-lg">Upcoming workshops</h2>
          <p className="text-[15px] text-stone/60">Spaces are limited.</p>
        </div>
        <EventList items={EVENTS} />
      </section>

      <section className="tone-dark">
        <Gallery images={imgs(photos.slice(1), "Workshop at Uluwatu Surf Villas")} limit={9} />
      </section>

      <section className="section tone-dark">
        <p className="display-md max-w-3xl">
          Want to host a workshop with us? Email{" "}
          <a href={`mailto:${CONTACT.emails.events}`} className="text-gold hover:text-bronze">
            {CONTACT.emails.events}
          </a>
        </p>
      </section>
    </PageShell>
  );
}
