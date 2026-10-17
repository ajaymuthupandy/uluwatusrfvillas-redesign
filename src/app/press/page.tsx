import type { Metadata } from "next";
import Image from "next/image";
import ContactForm from "@/components/ContactForm";
import PageShell from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Press",
  description: "Uluwatu Surf Villas in Surfer, MR PORTER, Afar, Travel + Leisure, The Hollywood Reporter, Design Anthology and more.",
};

const P = (f: string) => `/images/press/${f}`;

const PRESS = [
  { source: "Surfer", title: "How Do Pro Skaters Fair In 15-Foot Indo Surf?", href: "https://www.surfer.com/news/how-do-pro-skaters-15-foot-indo-surf", image: P("uluwatusurfvillas-press-surfer.jpg") },
  { source: "Noon Moon", title: "Surf yogi Gerry Lopez’s intimate Talk Story at Uluwatu Surf Villas after 20 years away from Bali", href: "https://www.youtube.com/watch?v=F06dN0dupN4", image: P("themorethingschange-gerrylopez.jpg") },
  { source: "MR PORTER", title: "Surf’s Up: 7 Of The Most Luxurious Stays For Catching Waves This Summer", href: "https://www.mrporter.com/en-ca/journal/travel/surf-hotel-luxury-25235612", image: P("cf1-mrporter-press.jpg") },
  { source: "Custom Homes", title: "Bali’s Surfers Paradise", href: "https://customhomesonline.com.au/luxury-villas-uluwatu/", image: P("press-customhomesonline.jpg") },
  { source: "The Australian", title: "10 Best Surf Hotels in the World", href: "https://www.theaustralian.com.au/travel/10-of-the-best-surf-hotels-in-the-world/news-story/a17ef83f1afc9b1e8ca26a81507508bb", image: P("press-usv-2025.jpg") },
  { source: "Afar", title: "The 15 Best Luxury Resorts in Bali and the Indonesian Islands", href: "https://www.afar.com/hotels/best-resorts-bali-indonesia", image: P("download.webp") },
  { source: "Travel and Leisure", title: "The Ultimate Guide to Uluwatu, Bali’s Coolest Neighborhood", href: "https://www.travelandleisureasia.com/global/trips/beaches-and-islands/swimsuit-required-uluwatu-travel-guide/", image: P("Uluwatu-Guide_0_Feature.jpg") },
  { source: "Hollywood Reporter", title: "The Best New Indonesian Hotels in Bali and Beyond", href: "https://www.hollywoodreporter.com/lifestyle/lifestyle-news/best-hotels-luxury-resorts-places-to-go-bali-indonesia-2023-1235572324/", image: P("press-healthtravel-min.jpg") },
  { source: "Travel and Leisure", title: "Bali Is One of the Most Instagrammable Islands in the World", href: "https://www.travelandleisure.com/travel-guide/bali", image: P("TAL-bali-lead-image-BALITG1223-101f43c88c044081a4558b737afbd094.webp") },
  { source: "The Knot", title: "The Best Places to Visit in July for Couples", href: "https://www.theknot.com/content/best-places-to-travel-july", image: P("uluwatusurfvillas-press-theknot-e1706852161901.png") },
  { source: "tripadvisor.com", title: "Our go-to guide to Bali hotels", href: "https://www.tripadvisor.com/Articles-lhSoq4ybuSm4-Where_to_stay_in_bali.html", image: P("uluwatu-surf-villas.jpg") },
  { source: "silverkris.com", title: "Neighbourhood spotlight: Uluwatu, Bali", href: "https://www.silverkris.com/guide/indonesia/dps/neighbourhood-spotlight-uluwatu-bali/", image: P("Uluwatu-Surf-Villas_1920w.jpg") },
  { source: "avenuemagazine.com", title: "Adventure and Serenity are One at This Bali Resort", href: "https://avenuemagazine.com/bali-surf-resort-uluwatu/", image: P("press_tommy-schultz_com-uluwatusurfvillas.jpg") },
  { source: "menshealth.com", title: "The 2023 Men’s Health Travel Awards", href: "https://www.menshealth.com/trending-news/a44346603/mens-health-travel-awards-2023/", image: P("press-healthtravel-min.jpg") },
  { source: "design-anthology.com", title: "Endless Summer at Uluwatu Surf Villas", href: "https://design-anthology.com/story/uluwatu-surf-villas", image: P("press-design-anthology.jpg") },
  { source: "poosh.com", title: "Poosh Pause — My Bali Reset", href: "https://poosh.com/bali-reset-travel-diary/", image: P("Sarahs-Travel-Diary-Bali.jpg") },
  { source: "junebugweddings.com", title: "This Free-Spirited Uluwatu Surf Villas Wedding in Bali is Totally Eco-Friendly", href: "https://junebugweddings.com/wedding-blog/this-free-spirited-uluwatu-surf-villas-wedding-in-bali-is-totally-eco-friendly/", image: P("press-junebugwedding-uluwatu-surf-villas-wedding-in-bali.jpg") },
  { source: "huntingforgeorge.com", title: "Ocean View 5 Villa at Uluwatu Surf Villas", href: "https://www.huntingforgeorge.com/blog/tower-villa-at-uluwatu-surf-villas-bali-indonesia/", image: P("press-huntingforgeorge-com.jpg") },
];

export default function PressPage() {
  const [lead, ...rest] = PRESS;
  return (
    <PageShell footerTone="dark">
      <section className="tone-dark px-[var(--gutter)] pb-[var(--section-y)] pt-32">
        <div className="mb-10 grid gap-5">
          <h1 className="display-xl">Press</h1>
          <p className="flex flex-wrap gap-x-5 gap-y-1 text-[15px] text-stone/70">
            <span className="text-stone">As featured in</span>
            {[...new Set(PRESS.map((p) => p.source))].slice(0, 8).map((s) => (
              <span key={s}>{s}</span>
            ))}
          </p>
        </div>
        <a href={lead.href} target="_blank" rel="noopener" className="group grid overflow-hidden bg-stone/5 md:grid-cols-[1.4fr_1fr]">
          <div className="relative min-h-[320px] md:min-h-[460px]">
            <Image src={lead.image} alt={lead.title} fill priority sizes="(min-width: 768px) 60vw, 100vw" className="object-cover transition-transform duration-[1.4s] group-hover:scale-105" />
          </div>
          <div className="grid content-end gap-4 p-8 md:p-12">
            <span className="text-[15px] text-gold">{lead.source}</span>
            <h2 className="display-md">{lead.title}</h2>
            <span className="link-gold w-fit">Read the story</span>
          </div>
        </a>
      </section>

      {/* On the gutter, like the lead story above */}
      <section className="tone-dark grid gap-1.5 px-[var(--gutter)] pb-[var(--section-y)] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {rest.map((p) => (
          <a key={p.href} href={p.href} target="_blank" rel="noopener" className="group grid grid-rows-[auto_1fr] bg-stone/5">
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image src={p.image} alt={p.title} fill sizes="(min-width: 1280px) 33vw, (min-width: 640px) 60vw, 120vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
            </div>
            <div className="grid content-between gap-4 p-6">
              <h2 className="line-clamp-3 font-display text-[21px] leading-snug transition-colors group-hover:text-gold">{p.title}</h2>
              <span className="text-[15px] text-stone/70">{p.source}</span>
            </div>
          </a>
        ))}
      </section>

      <section className="section tone-dark grid gap-10 pt-0 lg:grid-cols-[1fr_1.2fr]">
        <div className="grid content-start gap-4">
          <h2 className="display-lg">Contact us</h2>
          <p className="lede">For press-related questions — we&apos;ll get back to you shortly.</p>
        </div>
        <ContactForm subjects={["Press"]} dark />
      </section>
    </PageShell>
  );
}
