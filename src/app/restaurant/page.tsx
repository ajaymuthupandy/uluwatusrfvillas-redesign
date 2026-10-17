import type { Metadata } from "next";
import Gallery from "@/components/Gallery";
import MenuTabs from "@/components/MenuTabs";
import PageHero from "@/components/PageHero";
import PageShell from "@/components/PageShell";
import Split from "@/components/Split";
import StatusPill from "@/components/StatusPill";
import { pageImgs } from "@/content/pages";
import { img, imgs } from "@/lib/images";
import { CONTACT, MANA_RESERVE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Mana Uluwatu — Restaurant & Pool",
  description: "Cliff-top dining from the local land and sea, open 7am–11pm daily to guests and visitors.",
};

const R = (f: string) => img(`/images/restaurant/${f}`);

const menus = [
  { label: "Breakfast & Lunch", pages: [R("Breakfast.jpg"), R("Lunch.jpg")] },
  { label: "Dinner", pages: [R("Dinner.jpg")] },
  { label: "Kids", pages: [R("Kid-Menu.jpg")] },
  { label: "Poolside", pages: [R("Pool-Breakfast.jpg"), R("Pool-Lunch.jpg")] },
  { label: "Dessert", pages: [R("Sweets.jpg")] },
  { label: "Beverages", pages: [R("Coffee-And-Smooties.jpg"), R("Cocktails.jpg")] },
  { label: "Wine & Spirits", pages: [R("Wines.jpg"), R("Wines2.jpg"), R("spirits.jpg")] },
];

const MENU_FILES = /\/(Breakfast|Lunch|Dinner|Kid-Menu|Pool-Breakfast|Pool-Lunch|Sweets|Coffee-And-Smooties|Cocktails|Wines2?|spirits|Mana-Logo)\.(jpg|png)$/;

export default function RestaurantPage() {
  const photos = pageImgs("restaurant", [MENU_FILES, "uluwatusurfvillas-mana.jpg"]);

  return (
    <PageShell footerTone="dark">
      <PageHero
        image="/images/restaurant/uluwatusurfvillas-mana.jpg"
        title="Mana Uluwatu"
        line="Restaurant & pool high on the cliffs of the Bukit, open to outside guests."
      >
        <StatusPill kind="mana" />
        <a href={MANA_RESERVE_URL} target="_blank" rel="noopener" className="btn btn-solid">
          Make a reservation
        </a>
      </PageHero>

      <Split image={photos[0]} title="Spice, fish and fire">
        <p className="lede">
          Sustainably sourced seafood, free-range poultry and grass-fed beef with indigenous Indonesian spices, served in an open-air pavilion of reclaimed teak and ironwood.
        </p>
        <dl className="grid grid-cols-2 gap-1.5">
          <div className="bg-paper p-5">
            <dt className="text-[15px] text-muted">Upstairs</dt>
            <dd className="mt-2 font-display text-[22px]">Formal dining</dd>
          </div>
          <div className="bg-paper p-5">
            <dt className="text-[15px] text-muted">By the pool</dt>
            <dd className="mt-2 font-display text-[22px]">Casual menu</dd>
          </div>
          <div className="col-span-2 bg-paper p-5">
            <dt className="text-[15px] text-muted">Every day</dt>
            <dd className="mt-2 font-display text-[22px]">7am – 11pm · breakfast, lunch &amp; dinner</dd>
          </div>
        </dl>
      </Split>

      <section className="section tone-dark">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <h2 className="display-lg">Menus</h2>
          <p className="text-[15px] text-stone/70">Tap a page to read it full screen.</p>
        </div>
        <MenuTabs menus={menus} fillers={photos.slice(2, 9)} />
      </section>

      <section className="tone-dark">
        <Gallery images={imgs(photos.slice(1), "Mana Uluwatu")} limit={10} />
      </section>

      <section className="tone-paper grid gap-8 px-[var(--gutter)] py-[clamp(28px,3vw,44px)] lg:grid-cols-[1fr_auto_auto] lg:items-center lg:gap-10">
        <h2 className="display-lg max-w-[12ch]">For all other enquiries</h2>
        <dl className="grid gap-5 border-t border-ink/15 pt-6 sm:grid-cols-[auto_1fr] sm:gap-x-10 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0">
          <div className="grid gap-1">
            <dt className="text-[13px] uppercase tracking-[0.14em] text-muted">Phone</dt>
            <dd>
              <a href={`tel:${CONTACT.manaPhone.replace(/\s/g, "")}`} className="font-display text-[clamp(18px,1.5vw,22px)] hover:text-bronze">
                {CONTACT.manaPhone}
              </a>
            </dd>
          </div>
          <div className="grid gap-1">
            <dt className="text-[13px] uppercase tracking-[0.14em] text-muted">Email</dt>
            <dd>
              <a href={`mailto:${CONTACT.emails.mana}`} className="font-display text-[clamp(18px,1.5vw,22px)] [overflow-wrap:anywhere] hover:text-bronze sm:whitespace-nowrap">
                {CONTACT.emails.mana}
              </a>
            </dd>
          </div>
        </dl>
        <a href={MANA_RESERVE_URL} target="_blank" rel="noopener" className="btn btn-solid w-fit">
          Make a reservation
        </a>
      </section>
    </PageShell>
  );
}
