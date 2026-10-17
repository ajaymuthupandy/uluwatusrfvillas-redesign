"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { CATEGORIES, type Category, type Hotspot, type Villa } from "@/content/villas";
import type { Img } from "@/lib/images";
import PropertyMap from "./PropertyMap";
import VillaCard from "./VillaCard";

export default function VillaExplorer({ villas, map, hotspots }: { villas: Villa[]; map: Img; hotspots: Hotspot[] }) {
  const [filter, setFilter] = useState<Category | "all">("all");
  const [beds, setBeds] = useState<number | null>(null);
  const [highlight, setHighlight] = useState<string | null>(null);
  const mapBox = useRef<HTMLDivElement>(null);

  // The map rides centred in the space below the header. Sticky positioning releases it when its bottom
  // meets the bottom of the villa grid, so it lands flush with the last row of cards.
  useEffect(() => {
    const el = mapBox.current;
    if (!el) return;
    const ro = new ResizeObserver(() => el.style.setProperty("--map-h", `${el.offsetHeight}px`));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const bedOptions = useMemo(() => [...new Set(villas.map((v) => v.bedrooms).filter(Boolean) as number[])].sort(), [villas]);
  const shown = villas.filter((v) => (filter === "all" || v.category === filter) && (!beds || v.bedrooms === beds));
  const visibleSlugs = new Set(shown.map((v) => v.slug));
  const spots = hotspots.filter((h) => !h.villa || visibleSlugs.has(h.villa));

  const chip = (on: boolean) =>
    `min-h-12 shrink-0 px-3.5 text-[15px] transition-colors ${
      on ? "bg-gold text-ink" : "bg-mist text-ink hover:bg-paper"
    }`;

  return (
    <div className="grid gap-1.5 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
      {/* min-w-0 lets the scrolling chip row scroll instead of widening the column (and the page) on phones */}
      <div className="order-2 min-w-0 lg:order-1">
        {/* One scrolling row on phones (it used to wrap to three rows); on the gutter like the rest of the page. */}
        <div className="sticky-below-header no-scrollbar sticky z-20 flex items-center gap-1.5 overflow-x-auto bg-stone px-[var(--gutter)] py-4 [mask-image:linear-gradient(to_right,#000_85%,transparent)] sm:flex-wrap sm:overflow-visible sm:[mask-image:none]">
          <button type="button" className={chip(filter === "all")} onClick={() => setFilter("all")} aria-pressed={filter === "all"}>
            All {villas.length}
          </button>
          {CATEGORIES.map((c) => (
            <button key={c.key} type="button" className={chip(filter === c.key)} onClick={() => setFilter(c.key)} aria-pressed={filter === c.key}>
              {c.label} {villas.filter((v) => v.category === c.key).length}
            </button>
          ))}
          {/* Phones: a gap in the single scrolling row. Wider screens: bedrooms start their own row, so no chip is left orphaned. */}
          <span className="mx-1 shrink-0 sm:mx-0 sm:basis-full" aria-hidden />
          {bedOptions.map((b) => (
            <button key={b} type="button" className={chip(beds === b)} onClick={() => setBeds(beds === b ? null : b)} aria-pressed={beds === b}>
              {b} bed
            </button>
          ))}
        </div>
        <div className="grid grid-cols-2 gap-1.5 md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3" onMouseLeave={() => setHighlight(null)}>
          {shown.map((v) => (
            <VillaCard key={v.slug} villa={v} active={highlight === v.slug} onHover={setHighlight} />
          ))}
        </div>
      </div>
      <div className="order-1 lg:order-2">
        <div
          ref={mapBox}
          className="lg:sticky"
          style={{ top: "max(var(--header-h), calc(var(--header-h) + (100svh - var(--header-h) - var(--map-h, 0px)) / 2))" }}
        >
          <PropertyMap map={map} hotspots={spots} highlight={highlight} onHighlight={setHighlight} />
        </div>
      </div>
    </div>
  );
}
