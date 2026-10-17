// Bali runs on WITA (UTC+8, no daylight saving), so local time is a fixed offset from UTC.
export const BALI_OFFSET_MIN = 8 * 60;
const ULUWATU = { lat: -8.8149, lng: 115.0884 };

/** A Date whose UTC fields read as Bali wall-clock time. */
export function baliNow(now = new Date()) {
  return new Date(now.getTime() + BALI_OFFSET_MIN * 60_000);
}

export function formatClock(d: Date) {
  let h = d.getUTCHours();
  const m = d.getUTCMinutes();
  const ampm = h >= 12 ? "pm" : "am";
  h = h % 12 || 12;
  return `${h}:${m.toString().padStart(2, "0")}${ampm}`;
}

/**
 * Sunset at Uluwatu for the given Bali date (NOAA solar equations), returned as Bali wall-clock time.
 */
export function sunsetAt(baliDate: Date) {
  const rad = Math.PI / 180;
  const y = baliDate.getUTCFullYear();
  const start = Date.UTC(y, 0, 0);
  const day = Math.floor((Date.UTC(y, baliDate.getUTCMonth(), baliDate.getUTCDate()) - start) / 86_400_000);
  const g = ((2 * Math.PI) / 365) * (day - 1);
  const eqTime =
    229.18 *
    (0.000075 + 0.001868 * Math.cos(g) - 0.032077 * Math.sin(g) - 0.014615 * Math.cos(2 * g) - 0.040849 * Math.sin(2 * g));
  const decl =
    0.006918 -
    0.399912 * Math.cos(g) +
    0.070257 * Math.sin(g) -
    0.006758 * Math.cos(2 * g) +
    0.000907 * Math.sin(2 * g) -
    0.002697 * Math.cos(3 * g) +
    0.00148 * Math.sin(3 * g);
  const lat = ULUWATU.lat * rad;
  const ha = Math.acos(Math.cos(90.833 * rad) / (Math.cos(lat) * Math.cos(decl)) - Math.tan(lat) * Math.tan(decl)) / rad;
  const utcMinutes = 720 - 4 * (ULUWATU.lng - ha) - eqTime;
  const baliMinutes = utcMinutes + BALI_OFFSET_MIN;
  const d = new Date(Date.UTC(y, baliDate.getUTCMonth(), baliDate.getUTCDate()));
  d.setUTCMinutes(Math.round(baliMinutes));
  return d;
}

type Status = { open: boolean; label: string };

const mins = (d: Date) => d.getUTCHours() * 60 + d.getUTCMinutes();

/** Mana: 7am – 11pm daily. */
export function manaStatus(now = baliNow()): Status {
  const t = mins(now);
  if (t >= 7 * 60 && t < 23 * 60) return { open: true, label: "Mana is open · until 11pm" };
  return { open: false, label: "Mana opens at 7am" };
}

/** Skatepark: guests 9am – 7pm daily; public Tue, Thu & Sat 3pm – 7pm. */
export function skateStatus(now = baliNow()): Status {
  const t = mins(now);
  const dow = now.getUTCDay();
  const publicDay = dow === 2 || dow === 4 || dow === 6;
  if (t >= 15 * 60 && t < 19 * 60 && publicDay) return { open: true, label: "Bowl open to the public · until 7pm" };
  if (t >= 9 * 60 && t < 19 * 60) return { open: true, label: "Bowl open for guests · until 7pm" };
  return { open: false, label: "Bowl opens at 9am" };
}

/** Morning Light: one daily class at 7:30am, 75 minutes. */
export function yogaStatus(now = baliNow()): Status {
  const t = mins(now);
  const start = 7 * 60 + 30;
  if (t >= start && t < start + 75) return { open: true, label: "Class in session · 7:30am" };
  return { open: false, label: t < start ? "Next class today · 7:30am" : "Next class tomorrow · 7:30am" };
}
