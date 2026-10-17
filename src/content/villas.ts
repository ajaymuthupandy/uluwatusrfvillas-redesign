import data from "./generated/villas.json";

export type Category = "cliff-front" | "ocean-view" | "jungle-view";

export type Villa = {
  slug: string;
  wpSlug: string;
  name: string;
  category: Category;
  number: string;
  balinese: string;
  short: string;
  card: string | null;
  body: string[];
  features: string[];
  gallery: string[];
  bedrooms?: number;
};

export const CATEGORIES: { key: Category; label: string }[] = [
  { key: "cliff-front", label: "Cliff Front" },
  { key: "ocean-view", label: "Ocean View" },
  { key: "jungle-view", label: "Jungle View" },
];

const WORDS: Record<string, number> = { one: 1, two: 2, three: 3, four: 4, five: 5, six: 6 };

function bedroomsOf(v: { short: string; body: string[] }) {
  const text = [v.short, ...v.body].join(" ").toLowerCase();
  const m = text.match(/\b(one|two|three|four|five|six|\d)[\s-]+(?:king\s+)?bedroom/);
  if (!m) return undefined;
  return WORDS[m[1]] ?? Number(m[1]);
}

export const villas: Villa[] = (data.villas as Omit<Villa, "bedrooms">[]).map((v) => ({
  ...v,
  card: v.card ?? v.gallery[0] ?? null,
  bedrooms: bedroomsOf(v),
}));

export const villaBySlug = (slug: string) => villas.find((v) => v.slug === slug);

/**
 * Title without the Balinese name, e.g. "Cliff Front 1 - Meru" → "Cliff Front 1". The number is tied to the
 * word before it with a no-break space, so a narrow card never leaves "1" alone on its own line.
 */
export const villaLabel = (v: Villa) => v.name.split(" - ")[0].replace(/ (\d+)$/, " $1");

// Floor plans arrive mixed into the photo galleries; they are pulled out and shown whole, not cropped.
const PLAN = /(plan|-floor\.(png|jpe?g)$|^CF\d+-0\d\.)/i;
export const isPlan = (src: string) => {
  const file = src.split("/").pop() ?? "";
  return PLAN.test(file) && !/bedroom/i.test(file);
};

/** Converts the old "Are" lot sizes (1 are = 100 m²) to square metres. */
export const metricSpec = (value: string) => value.replace(/^([\d.]+)\s*Are$/i, (_, n) => `${Math.round(parseFloat(n) * 100)} m²`);

// ---- Guy Hastings' illustrated property map + the original hotspots ----

export type Hotspot = { top: number; left: number; title: string; text: string; href?: string; villa?: string };

const PLACE_LINKS: Record<string, string> = {
  "Mana Restaurant": "/restaurant",
  "Morning Light Yoga": "/yoga",
  "Stairs to The Beach": "/surf",
  "Board Room": "/surf",
  "The Skatepark": "/skate",
};

export const mapImage = data.mapImage;

export const hotspots: Hotspot[] = data.hotspots
  .filter((h) => !h.title.startsWith("Residence"))
  .map((h) => {
    const villa = h.villa ?? (h.title.startsWith("Ocean View 7") ? "ocean-view-7" : undefined);
    return {
      top: h.top,
      left: h.left,
      title: h.title,
      text: h.text,
      villa: villa ?? undefined,
      href: villa ? `/villas/${villa}` : PLACE_LINKS[h.title],
    };
  });

