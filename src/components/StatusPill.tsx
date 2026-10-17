"use client";

import { useEffect, useState } from "react";
import { baliNow, manaStatus, skateStatus, yogaStatus } from "@/lib/bali";

const rules = { mana: manaStatus, skate: skateStatus, yoga: yogaStatus };

/** Live open/closed state in Bali time, worked out from the hours published on the site. */
export default function StatusPill({ kind, className = "" }: { kind: keyof typeof rules; className?: string }) {
  const [status, setStatus] = useState<{ open: boolean; label: string } | null>(null);

  useEffect(() => {
    const tick = () => setStatus(rules[kind](baliNow()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, [kind]);

  return (
    <span
      className={`inline-flex min-h-10 items-center gap-2.5 bg-night px-4 text-[15px] text-stone ${className}`}
    >
      <span className="relative flex h-2 w-2">
        {status?.open && <span className="absolute inset-0 rounded-full bg-emerald-400 animate-[pulse-ring_2s_ease-out_infinite]" />}
        <span className={`relative h-2 w-2 rounded-full ${status?.open ? "bg-emerald-400" : "bg-gold"}`} />
      </span>
      <span suppressHydrationWarning>{status?.label ?? "Bali time"}</span>
    </span>
  );
}
