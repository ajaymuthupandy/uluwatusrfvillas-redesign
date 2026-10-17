"use client";

import Image from "next/image";
import Link from "next/link";
import type { Villa } from "@/content/villas";
import { villaLabel } from "@/content/villas";

export default function VillaCard({
  villa,
  active,
  onHover,
  // Cards are 4:5, photos 3:2: the photo is cropped to the card's height, so it needs ~1.9× the card's width.
  sizes = "(min-width: 1280px) 36vw, (min-width: 768px) 45vw, 95vw",
}: {
  villa: Villa;
  active?: boolean;
  onHover?: (slug: string | null) => void;
  sizes?: string;
}) {
  return (
    <Link
      href={`/villas/${villa.slug}`}
      onMouseEnter={() => onHover?.(villa.slug)}
      onFocus={() => onHover?.(villa.slug)}
      className={`group relative block aspect-[4/5] overflow-hidden bg-night text-stone outline outline-[3px] -outline-offset-[3px] transition-[outline-color] duration-300 ${
        active ? "outline-gold" : "outline-transparent"
      }`}
    >
      {villa.card && (
        <Image src={villa.card} alt={villa.name} fill sizes={sizes} className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-tide)] group-hover:scale-[1.06]" />
      )}
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 grid gap-1 p-4 sm:p-5">
        <span className="font-display text-[clamp(20px,5.4vw,26px)] leading-[1.05] tracking-[-0.01em] text-balance">{villaLabel(villa)}</span>
        <span className="text-[15px] text-stone/85">{villa.balinese}</span>
        {villa.bedrooms && (
          <span className="mt-1 text-[15px] text-stone/80">
            {villa.bedrooms} bedroom{villa.bedrooms > 1 ? "s" : ""}
          </span>
        )}
      </div>
    </Link>
  );
}
