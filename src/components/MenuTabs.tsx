"use client";

import Image from "next/image";
import { useState } from "react";
import type { Img } from "@/lib/images";
import Lightbox from "./Lightbox";

export type Menu = { label: string; pages: Img[] };

/** Mana's printed menus, one tab per menu; each page opens full-screen to read. */
export default function MenuTabs({ menus, fillers }: { menus: Menu[]; fillers: string[] }) {
  const [tab, setTab] = useState(0);
  const [index, setIndex] = useState<number | null>(null);
  const pages = menus[tab].pages;

  return (
    <div className="grid gap-6">
      {/* Scrolls sideways on phones; the fading right edge shows there is more. */}
      <div role="tablist" className="no-scrollbar -mx-[var(--gutter)] flex gap-1.5 overflow-x-auto px-[var(--gutter)] [mask-image:linear-gradient(to_right,#000_85%,transparent)] md:[mask-image:none]">
        {menus.map((m, i) => (
          <button
            key={m.label}
            role="tab"
            aria-selected={i === tab}
            type="button"
            onClick={() => setTab(i)}
            className={`min-h-12 shrink-0 px-5 text-[15px] transition-colors ${
              i === tab ? "bg-gold text-ink" : "bg-stone/10 text-stone/85 hover:bg-stone/20"
            }`}
          >
            {m.label}
          </button>
        ))}
      </div>
      {/* Three pages a row on desktop (was four) so the printed menus are large enough to read in place. */}
      <div className="grid grid-cols-2 gap-1.5 lg:grid-cols-3">
        {pages.map((p, i) => (
          <button key={p.src} type="button" onClick={() => setIndex(i)} className="group relative aspect-[724/1024] overflow-hidden bg-stone" aria-label={`Open ${menus[tab].label} menu page ${i + 1}`}>
            <Image quality={90} src={p.src} alt={`${menus[tab].label} menu`} fill sizes="(min-width: 1024px) 33vw, 50vw" className="object-contain transition-transform duration-700 group-hover:scale-[1.03]" />
          </button>
        ))}
        {/* Fill the rest of the row with a photo so short menus never leave empty columns. */}
        {pages.length % 3 !== 0 && (
          <div
            className="relative hidden overflow-hidden lg:block"
            style={{ gridColumn: `span ${3 - (pages.length % 3)}` }}
          >
            <Image key={tab} src={fillers[tab % fillers.length]} alt="" fill sizes="66vw" className="object-cover" />
          </div>
        )}
        {pages.length % 2 === 1 && (
          <div className="relative overflow-hidden lg:hidden">
            <Image key={tab} src={fillers[tab % fillers.length]} alt="" fill sizes="50vw" className="object-cover" />
          </div>
        )}
      </div>
      <Lightbox images={pages} index={index} onClose={() => setIndex(null)} onIndex={setIndex} />
    </div>
  );
}
