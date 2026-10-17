import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { boats } from "@/content/boats";

export const metadata: Metadata = {
  title: "Boat Charters",
  description: "Set sail from Uluwatu on the Pagi Bumi, a 33-metre Phinisi, or strike the best breaks on the Pura Laut.",
};

export default function BoatChartersPage() {
  return (
    <PageShell footerTone="dark">
      <section className="relative grid min-h-[100svh] bg-night md:grid-cols-2">
        {/* The page title, set over the photographs just below the header */}
        <h1 className="pointer-events-none absolute left-[var(--gutter)] top-[calc(var(--header-h)+20px)] z-10 font-display text-[clamp(28px,3vw,44px)] text-stone">Boat charters</h1>
        {boats.map((b) => (
          <Link key={b.slug} href={`/boat-charters/${b.slug}`} className="group relative isolate flex min-h-[80svh] overflow-hidden text-stone">
            {/* Half-width, full-height boxes crop the 3:2 photos to their height, so they need about 1.5× that in width. */}
            <Image src={b.hero} alt={b.name} fill priority sizes="(min-width: 768px) 95vw, 130vh" className="-z-10 object-cover transition-transform duration-[2s] ease-[var(--ease-tide)] group-hover:scale-105" />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/85 via-black/20 to-black/40" />
            <div className="mt-auto grid gap-5 p-[var(--gutter)] pb-12">
              <span className="italic-line text-[26px] text-gold">{b.tag}</span>
              <h2 className="display-lg">{b.name}</h2>
              <p className="max-w-md text-[16px] leading-relaxed text-stone/75">{b.line}</p>
              <dl className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] text-stone/60">
                {b.specs.slice(0, 3).map(([k, v]) => (
                  <div key={k}>
                    <dt className="sr-only">{k}</dt>
                    <dd>{v}</dd>
                  </div>
                ))}
              </dl>
              <span className="btn btn-light w-fit">See {b.name.replace(/^The /, "the ")}</span>
            </div>
          </Link>
        ))}
      </section>
    </PageShell>
  );
}
