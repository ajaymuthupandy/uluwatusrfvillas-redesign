"use client";

import { useEffect, useState } from "react";

export type EventItem = { date: string; label: string; title: string; href?: string };

/** Dated list; anything already past (Bali time) is dimmed and marked so on the client. */
export default function EventList({ items }: { items: EventItem[] }) {
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => setToday(new Date(Date.now() + 8 * 3_600_000).toISOString().slice(0, 10)), []);

  return (
    <ul className="grid gap-1.5">
      {items.map((e) => {
        const past = today !== null && e.date < today;
        return (
          <li key={e.title} className={`grid items-center gap-4 bg-stone/5 px-6 py-5 sm:grid-cols-[220px_1fr_auto] ${past ? "opacity-45" : ""}`}>
            <span className="text-[15px] text-gold">{e.label}</span>
            <span className="font-display text-[24px] leading-tight">{e.title}</span>
            {past ? (
              <span className="text-[15px] text-stone/70">Past</span>
            ) : e.href ? (
              <a href={e.href} target="_blank" rel="noopener" className="btn w-fit">
                Book
              </a>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}
