"use client";

import { useEffect, useState } from "react";
import { baliNow, formatClock, sunsetAt } from "@/lib/bali";

/** Live Bali (WITA) time plus today's computed sunset over the Indian Ocean. */
export default function BaliClock({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(baliNow());
    tick();
    const id = setInterval(tick, 20_000);
    return () => clearInterval(id);
  }, []);

  const sunset = now ? sunsetAt(now) : null;

  return (
    <span className={`inline-flex items-center gap-2.5 text-[15px] tabular-nums ${className}`}>
      <svg viewBox="0 0 24 14" className="h-3.5 w-6 shrink-0 text-gold" aria-hidden>
        <path d="M2 13h20" stroke="currentColor" strokeWidth="1.6" fill="none" />
        <path d="M5.5 13a6.5 6.5 0 0 1 13 0" stroke="currentColor" strokeWidth="1.6" fill="none" />
      </svg>
      <span suppressHydrationWarning>
        Bali {now ? formatClock(now) : "--:--"}, sunset {sunset ? formatClock(sunset) : "--:--"}
      </span>
    </span>
  );
}
