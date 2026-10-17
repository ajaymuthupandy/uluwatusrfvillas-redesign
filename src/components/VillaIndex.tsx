"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { CATEGORIES, type Villa, villaLabel } from "@/content/villas";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * Every villa as a line in an index, grouped by where it sits on the property. The photograph
 * beside the list follows the pointer, so the list doubles as a walk along the cliff.
 */
export default function VillaIndex({ villas }: { villas: Villa[] }) {
  const first = villas.find((v) => v.card) ?? villas[0];
  const [shown, setShown] = useState<Villa>(first);

  return (
    <div className="grid lg:grid-cols-2">
      <div className="px-[var(--gutter)] py-[var(--section-y)] [container-type:inline-size]">
        <h2 className="font-display text-[clamp(72px,27cqw,230px)] !font-[800] uppercase leading-[0.8] !tracking-[-0.045em]">Villas</h2>
        <p className="lede mt-8 max-w-[34rem]">
          Thatched alang-alang roofs, reclaimed teak and ironwood, and a private pool at almost every door. Pick a villa to see it.
        </p>

        <div className="mt-10 grid gap-1.5">
          {CATEGORIES.map((c, ci) => {
            const list = villas.filter((v) => v.category === c.key);
            return (
              <details key={c.key} open={ci === 0} className="group bg-mist/70 open:bg-mist">
                <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 px-5 text-[17px] font-medium transition-colors hover:bg-mist [&::-webkit-details-marker]:hidden">
                  <span>
                    {c.label} <span className="font-normal text-muted">· {list.length} villas</span>
                  </span>
                  <span className="relative h-4 w-4" aria-hidden>
                    <span className="absolute left-0 top-1/2 h-[1.5px] w-4 bg-current" />
                    <span className="absolute left-1/2 top-0 h-4 w-[1.5px] bg-current transition-transform duration-300 group-open:scale-y-0" />
                  </span>
                </summary>
                <ul className="grid px-5 pb-4">
                  {list.map((v) => (
                    <li key={v.slug}>
                      <Link
                        href={`/villas/${v.slug}`}
                        onMouseEnter={() => setShown(v)}
                        onFocus={() => setShown(v)}
                        className="group/row grid grid-cols-[1fr_auto] items-baseline gap-4 py-2.5 transition-colors hover:text-bronze"
                      >
                        <span className="font-display text-[26px] leading-none tracking-[-0.01em] transition-transform duration-300 group-hover/row:translate-x-1.5">
                          {villaLabel(v)} <span className="text-muted">{v.balinese}</span>
                        </span>
                        <span className="text-[15px] tabular-nums text-muted">
                          {v.bedrooms ? `${v.bedrooms} bedroom${v.bedrooms > 1 ? "s" : ""}` : ""}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </details>
            );
          })}
        </div>

        <Link href="/villas" className="link-gold mt-8">
          Compare all {villas.length} villas
        </Link>
      </div>

      {/* The picture that follows the list */}
      <div className="relative hidden lg:block">
        <div className="sticky top-0 h-[100svh] overflow-hidden bg-night">
          <AnimatePresence initial={false}>
            <motion.div
              key={shown.slug}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.06 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease }}
            >
              {shown.card && <Image src={shown.card} alt={shown.name} fill sizes="95vw" className="object-cover" />}
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-x-0 bottom-0 bg-black/45 px-8 py-6 text-stone">
            <p className="font-display text-[34px] leading-none">
              {villaLabel(shown)} <span className="text-gold">{shown.balinese}</span>
            </p>
            <p className="mt-2 max-w-[44ch] text-[15px] leading-snug text-stone/85">{shown.short}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
