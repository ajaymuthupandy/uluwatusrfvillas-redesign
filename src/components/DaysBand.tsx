"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export type Day = { title: string; note: string; href: string; image: string; grow: number };

/**
 * One continuous band of photographs at deliberately unequal widths, edge to edge with no seams.
 * The panel under the pointer widens and the rest give way; on a phone it folds into uneven pairs.
 */
export default function DaysBand({ days }: { days: Day[] }) {
  const [hover, setHover] = useState<number | null>(null);

  return (
    <div className="grid grid-cols-[64fr_36fr] md:flex md:h-[74svh] md:min-h-[520px]" onMouseLeave={() => setHover(null)}>
      {days.map((d, i) => {
        const on = hover === i;
        return (
          <div
            key={d.title}
            className={`relative h-[38svh] min-h-[220px] transition-[flex-grow] duration-700 ease-[var(--ease-tide)] md:h-auto ${i === days.length - 1 && days.length % 2 ? "col-span-2" : ""}`}
            style={{ flexGrow: on ? d.grow + 4 : d.grow, flexBasis: 0 }}
            onMouseEnter={() => setHover(i)}
          >
            <Link href={d.href} onFocus={() => setHover(i)} className="group absolute inset-0 overflow-hidden bg-night text-stone">
              <Image
                src={d.image}
                alt=""
                fill
                sizes="(min-width: 768px) 70vw, 125vw"
                className="reveal-settle object-cover transition-transform duration-[1.4s] ease-[var(--ease-tide)] group-hover:scale-[1.06]"
              />
              <span className="absolute inset-0 bg-black/30 transition-colors duration-500 group-hover:bg-black/15" />
              <span className="absolute inset-x-0 top-0 grid gap-2 p-4 sm:p-5 md:p-6">
                <span className="font-display text-[clamp(22px,2.4vw,40px)] leading-none tracking-[-0.02em]">{d.title}</span>
                {/* Phones have no hover, so the note is always shown there; on desktop it appears with the panel. */}
                <span
                  className={`block max-w-[26ch] text-[14px] leading-snug text-stone/90 transition-[opacity,transform] duration-500 md:text-[15px] md:opacity-0 md:translate-y-2 ${
                    on ? "md:!translate-y-0 md:!opacity-100" : ""
                  }`}
                >
                  {d.note}
                </span>
              </span>
            </Link>
          </div>
        );
      })}
    </div>
  );
}
