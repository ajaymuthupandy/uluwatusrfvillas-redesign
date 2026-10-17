import type { Metadata } from "next";
import Link from "next/link";
import Gallery from "@/components/Gallery";
import InquirySteps from "@/components/InquirySteps";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import Split from "@/components/Split";
import { pageImgs } from "@/content/pages";
import { imgs } from "@/lib/images";

export const metadata: Metadata = {
  title: "Weddings",
  description: "A cliff top wedding venue in Uluwatu, with the sun setting into the Indian Ocean and an in-house planner to guide the way.",
};

const W = (f: string) => `/images/weddings/${f}-wedding-uluwatu-surf-villas-bali.jpg`;
const FORM = "https://forms.gle/PgEQ87j4NjBGT9fg6";
const DECK = "https://uluwatusurfvillas.com/wp-content/uploads/2026/09/USV_0909_WEDDING_DECK.pdf";

export default function WeddingsPage() {
  const hero = W("Ceremony");
  const feature = W("Wedding-at-CliffFront");
  const photos = pageImgs("weddings").filter((p) => p !== hero && p !== feature);

  return (
    <PageShell footerTone="dark">
      <PageHero image={hero} title="Weddings" line="A cliff top venue, with the sun setting into the Indian Ocean behind you.">
        <a href={FORM} target="_blank" rel="noopener" className="btn btn-solid">
          Enquire here
        </a>
      </PageHero>

      <Split image={feature} title="One planner, every detail">
        <p className="lede">
          Our in-house wedding planner organises everything: sound and lighting, hair and makeup, scheduling and seating, rehearsal dinners and recovery BBQs.
        </p>
        <p className="lede">
          <Link href="/restaurant" className="text-gold hover:text-bronze">
            Mana Uluwatu Restaurant
          </Link>{" "}
          caters all of your food and beverage needs.
        </p>
      </Split>

      <section>
        <Gallery images={imgs(photos, "Wedding at Uluwatu Surf Villas")} limit={9} />
      </section>

      <section className="section tone-dark">
        <h2 className="display-lg mb-8">Wedding enquiries</h2>
        <InquirySteps
          steps={[
            { text: "Find your wedding venue options.", cta: { label: "Wedding deck (PDF)", href: DECK } },
            { text: "Fill out our form to receive a quote.", cta: { label: "Enquire here", href: FORM } },
            { text: "Our Events Team sends a detailed preliminary estimate of accommodation and event expenses, tailored to your requests." },
          ]}
        />
      </section>
    </PageShell>
  );
}
