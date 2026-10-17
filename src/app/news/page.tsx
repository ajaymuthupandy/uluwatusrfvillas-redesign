import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { excerpt, formatDate, posts } from "@/content/news";

export const metadata: Metadata = {
  title: "News",
  description: "The USV Journal — swells, skate jams, film nights, Mana Gallery openings and what's next on the cliff.",
};

export default function NewsPage() {
  const [lead, ...rest] = posts;
  return (
    <PageShell footerTone="paper">
      <section className="tone-dark px-[var(--gutter)] pb-[var(--section-y)] pt-32">
        <h1 className="display-xl mb-10">News</h1>
        <Link href={`/news/${lead.slug}`} className="group grid overflow-hidden bg-stone/5 md:grid-cols-[1.4fr_1fr]">
          <div className="relative min-h-[300px] md:min-h-[460px]">
            {lead.cover && <Image src={lead.cover} alt={lead.title} fill priority sizes="(min-width: 768px) 60vw, 100vw" className="object-cover transition-transform duration-[1.4s] group-hover:scale-105" />}
          </div>
          <div className="grid content-end gap-4 p-8 md:p-12">
            <span className="text-[15px] text-gold">{formatDate(lead.date)}</span>
            <h2 className="display-md">{lead.title}</h2>
            <p className="text-[16px] leading-relaxed text-stone/65">{excerpt(lead)}</p>
            <span className="link-gold w-fit">Read the story</span>
          </div>
        </Link>
      </section>
      {/* On the gutter, like the lead story above; titles and excerpts are clamped so cards in a row line up. */}
      <section className="tone-paper grid gap-1.5 px-[var(--gutter)] py-[var(--gutter)] sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((p) => (
          <Link key={p.slug} href={`/news/${p.slug}`} className="group grid grid-rows-[auto_1fr] bg-stone">
            <div className="relative aspect-[4/3] overflow-hidden bg-mist">
              {p.cover && <Image src={p.cover} alt={p.title} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-105" />}
            </div>
            <div className="grid content-start gap-3 p-6">
              <span className="text-[15px] text-gold">{formatDate(p.date)}</span>
              <h2 className="line-clamp-2 font-display text-[23px] leading-snug transition-colors group-hover:text-bronze">{p.title}</h2>
              <p className="line-clamp-3 text-[16px] leading-relaxed text-muted">{excerpt(p)}</p>
            </div>
          </Link>
        ))}
      </section>
    </PageShell>
  );
}
