"use client";

import Image from "next/image";
import { useState } from "react";
import type { Img } from "@/lib/images";
import Lightbox from "./Lightbox";

/** Seamless photo wall that opens into a full-screen lightbox. */
export default function Gallery({
  images,
  row = "[--row:clamp(150px,22vw,320px)]",
  limit,
}: {
  images: Img[];
  /** Tailwind class setting --row, the target row height. */
  row?: string;
  limit?: number;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const shown = limit && !expanded ? images.slice(0, limit) : images;

  return (
    <>
      {/* Justified rows: each photo grows in proportion to its aspect ratio, so every row — including the last — spans the full width with no holes. */}
      <div className={`flex flex-wrap ${row}`}>
        {shown.map((im, i) => {
          const r = im.width / im.height;
          // The rest of the set is announced on the last photo of the wall, so the section ends on pictures, not a button band.
          const more = limit && !expanded && images.length > limit && i === shown.length - 1 ? images.length - limit : 0;
          return (
            <button
              key={im.src}
              type="button"
              onClick={() => (more ? setExpanded(true) : setIndex(i))}
              style={{ flexGrow: r, flexBasis: `calc(${r} * var(--row))` }}
              className="group relative h-[var(--row)] overflow-hidden bg-night"
              aria-label={more ? `Show all ${images.length} photos` : "Open image"}
            >
              <Image
                src={im.src}
                alt={im.alt ?? ""}
                fill
                // The last photo can end up alone on its row and stretch to the full width.
                sizes={i === shown.length - 1 ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
                className="object-cover transition-transform duration-700 ease-[var(--ease-tide)] group-hover:scale-[1.04]"
              />
              {more > 0 && (
                <span className="absolute inset-0 grid content-end gap-1 bg-night/70 p-5 text-left text-stone transition-colors duration-300 group-hover:bg-night/55">
                  <span className="font-display text-[clamp(40px,4.5vw,72px)] !font-[800] leading-none !tracking-[-0.04em] text-gold">+{more}</span>
                  <span className="flex items-center gap-2 text-[16px] font-medium">
                    Show all {images.length} photos
                    <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                  </span>
                </span>
              )}
            </button>
          );
        })}
      </div>
      <Lightbox images={images} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </>
  );
}
