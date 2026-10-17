"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Hotspot } from "@/content/villas";
import type { Img } from "@/lib/images";

/**
 * Guy Hastings' hand-drawn map with the original hotspots, drawn as the same gold diamonds
 * the map itself uses for each villa.
 */
export default function PropertyMap({
  map,
  hotspots,
  highlight,
  onHighlight,
  className = "",
  sizes = "(min-width: 1024px) 60vw, 100vw",
  cardOnHighlight = true,
}: {
  map: Img;
  hotspots: Hotspot[];
  highlight?: string | null;
  onHighlight?: (villa: string | null) => void;
  className?: string;
  sizes?: string;
  /** When false, a highlighted villa only gets the larger pin; its card opens on tap or hover like the others. */
  cardOnHighlight?: boolean;
}) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className={`relative ${className}`} onMouseLeave={() => (setOpen(null), onHighlight?.(null))}>
      <Image quality={90} src={map.src} alt="Illustrated map of Uluwatu Surf Villas by Guy Hastings" width={map.width} height={map.height} sizes={sizes} className="h-auto w-full" />
      {hotspots.map((h, i) => {
        const marked = !!highlight && h.villa === highlight;
        const on = open === i || (cardOnHighlight && marked);
        const below = h.top < 45;
        const alignRight = h.left > 66;
        const alignLeft = h.left < 34;
        return (
          <div key={`${h.title}-${i}`} className="absolute" style={{ top: `${h.top}%`, left: `${h.left}%`, zIndex: on ? 20 : 10 }}>
            <button
              type="button"
              aria-label={h.title}
              onMouseEnter={() => (setOpen(i), onHighlight?.(h.villa ?? null))}
              onFocus={() => (setOpen(i), onHighlight?.(h.villa ?? null))}
              onClick={() => setOpen(open === i ? null : i)}
              className="relative -ml-3 -mt-3 grid h-6 w-6 place-items-center before:absolute before:-inset-2.5 before:content-['']"
            >
              <span className="absolute inset-0 rotate-45 border border-stone/70 animate-[pulse-ring_2.6s_ease-out_infinite]" />
              <span className={`block rotate-45 border border-ink/40 transition-[opacity,transform] duration-300 ${on || marked ? "h-4 w-4 bg-bronze" : "h-2.5 w-2.5 bg-gold"}`} />
            </button>
            {on && (
              <div
                className={`absolute w-[220px] bg-night p-4 text-stone shadow-2xl ${below ? "top-5" : "bottom-5"} ${
                  alignRight ? "right-0" : alignLeft ? "left-0" : "left-1/2 -translate-x-1/2"
                }`}
              >
                <p className="font-display text-[19px] leading-tight">{h.title}</p>
                {h.text && <p className="mt-2 text-[16px] leading-relaxed text-stone/65">{h.text}</p>}
                {h.href && (
                  <Link href={h.href} className="link-gold mt-3 inline-block">
                    View
                  </Link>
                )}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
