import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import InquirySteps from "@/components/InquirySteps";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import Split from "@/components/Split";
import { pageImgs } from "@/content/pages";
import { imgs } from "@/lib/images";

export const metadata: Metadata = {
  title: "Retreats",
  description: "Host your retreat at Uluwatu Surf Villas with Morning Light Yoga and catering by Mana Restaurant.",
};

const FORM = "https://docs.google.com/forms/d/e/1FAIpQLSeNkwjUdyCaIwhbcmcEZxYaVktlwg5hYe2iExFb5sO0lrvuzQ/viewform?usp=send_form";
const DECK = "https://uluwatusurfvillas.com/wp-content/uploads/2025/03/USV-retreat.pdf";

// Upcoming retreats hosted by guest teachers; past dates drop off automatically at build time.
const UPCOMING = [{ dates: "May 3rd – 9th, 2026", ends: "2026-05-09", title: "Yoga Retreat with Tim Senesi", href: "https://www.timsenesiyoga.com/may-bali-form" }];

export default function RetreatsPage() {
  const R = (f: string) => `/images/retreats/${f}`;
  const photos = pageImgs("retreats", ["tommy-schultz_com-1025.jpg", "Seewah11.jpg"]);
  const upcoming = UPCOMING.filter((r) => new Date(r.ends) >= new Date());

  return (
    <PageShell footerTone="dark">
      <PageHero image={R("tommy-schultz_com-1025.jpg")} title="Retreats" line="Cliff-top, with expansive ocean views, amazing sunsets and tranquil vibes to get your flow moving.">
        <a href={FORM} target="_blank" rel="noopener" className="btn btn-solid">
          Enquire here
        </a>
      </PageHero>

      <Split image={R("Seewah11.jpg")} title="Villas, yoga and Mana">
        <p className="lede">
          Our planner shapes accommodation, yoga, catering, outside activities and spa services around your group — small or large.
        </p>
        <ul className="grid gap-2 text-[14px] text-muted">
          <li>— Private staircase to a white sand beach and tide pools</li>
          <li>— Minutes from Uluwatu Temple and Bali&apos;s best waves</li>
        </ul>
      </Split>

      <section>
        <Gallery images={imgs(photos, "Retreat at Uluwatu Surf Villas")} limit={9} />
      </section>

      <section className="section tone-dark">
        <h2 className="display-lg mb-8">Retreat enquiries</h2>
        <InquirySteps
          steps={[
            { text: "Find your retreat options.", cta: { label: "Retreat deck (PDF)", href: DECK } },
            { text: "Fill out our form to receive a quote.", cta: { label: "Enquire here", href: FORM } },
            { text: "Our Events Team sends a detailed preliminary estimate of accommodation and catering expenses, tailored to your requests." },
          ]}
        />
        {upcoming.length > 0 && (
          <div className="mt-12 grid gap-1.5">
            <h3 className="display-md mb-4">Upcoming retreats</h3>
            {upcoming.map((r) => (
              <a key={r.title} href={r.href} target="_blank" rel="noopener" className="flex flex-wrap items-center justify-between gap-4 bg-stone/5 px-6 py-5 hover:bg-stone/10">
                <span className="font-display text-[22px]">{r.title}</span>
                <span className="text-[15px] text-gold">{r.dates}</span>
              </a>
            ))}
          </div>
        )}
      </section>
    </PageShell>
  );
}
