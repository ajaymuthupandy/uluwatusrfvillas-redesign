"use client";

import { useEffect, useState } from "react";
import { baliNow, formatClock, sunsetAt } from "@/lib/bali";

/**
 * The villas face west over the reef, so the evening is the event. Counts down to tonight's sunset
 * at Uluwatu (computed, not looked up), then switches to tomorrow's once the sun is down.
 */
export default function SunsetLine({ className = "" }: { className?: string }) {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    const tick = () => setNow(baliNow());
    tick();
    const id = setInterval(tick, 15_000);
    return () => clearInterval(id);
  }, []);

  if (!now) {
    return <p className={className}>The sun sets straight into the Indian Ocean from every cliff-front villa.</p>;
  }

  const today = sunsetAt(now);
  const left = Math.round((today.getTime() - now.getTime()) / 60_000);
  let text: React.ReactNode;

  if (left > 0) {
    const h = Math.floor(left / 60);
    const m = left % 60;
    text = (
      <>
        It is {formatClock(now)} in Uluwatu. The sun drops into the Indian Ocean in{" "}
        <span className="text-gold">{h ? `${h}h ${m}m` : `${m} minutes`}</span>.
      </>
    );
  } else if (left > -40) {
    text = (
      <>
        It is {formatClock(now)} in Uluwatu, and the sky over the reef is <span className="text-gold">still glowing</span>.
      </>
    );
  } else {
    const tomorrow = sunsetAt(new Date(now.getTime() + 86_400_000));
    text = (
      <>
        It is {formatClock(now)} in Uluwatu. Tomorrow the sun sets at <span className="text-gold">{formatClock(tomorrow)}</span>.
      </>
    );
  }

  return (
    <p className={className} suppressHydrationWarning aria-live="polite">
      {text}
    </p>
  );
}

/** The next sunset at Uluwatu (tomorrow's once tonight's glow has gone), for places that set it as a figure. */
export function SunsetTime() {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => {
    const now = baliNow();
    const today = sunsetAt(now);
    const past = now.getTime() - today.getTime() > 40 * 60_000;
    setT(formatClock(past ? sunsetAt(new Date(now.getTime() + 86_400_000)) : today));
  }, []);
  return <span suppressHydrationWarning>{t ?? "6:15pm"}</span>;
}
