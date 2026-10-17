"use client";

import { useEffect, useState } from "react";

/** Days / hours / minutes until a moment; switches to `liveLabel` once it has passed. */
export default function Countdown({ to, liveLabel, endsAt }: { to: string; liveLabel: string; endsAt?: string }) {
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 30_000);
    return () => clearInterval(id);
  }, []);

  const target = new Date(to).getTime();
  const end = endsAt ? new Date(endsAt).getTime() : target;
  if (now !== null && now >= target) {
    return <p className="display-md text-gold">{now <= end ? liveLabel : "See you next year"}</p>;
  }

  const diff = Math.max(0, target - (now ?? target));
  const parts = [
    [Math.floor(diff / 86_400_000), "day"],
    [Math.floor((diff / 3_600_000) % 24), "hour"],
    [Math.floor((diff / 60_000) % 60), "minute"],
  ] as const;

  return (
    <div className="flex gap-8" suppressHydrationWarning>
      {parts.map(([n, unit]) => (
        <div key={unit} className="grid">
          <span className="font-display !font-[800] text-[clamp(56px,6vw,96px)] leading-[0.85] tracking-[-0.03em] text-gold tabular-nums">{now === null ? "··" : n}</span>
          <span className="mt-2 text-[15px] text-stone/70">{n === 1 ? unit : `${unit}s`}</span>
        </div>
      ))}
    </div>
  );
}
