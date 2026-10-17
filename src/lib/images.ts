import sizes from "@/content/generated/image-sizes.json";

export type Img = { src: string; width: number; height: number; alt?: string };

const table = sizes as Record<string, number[]>;

/** Resolve a local image path to src + intrinsic size (falls back to 3:2 if unmeasured). */
export function img(src: string, alt = ""): Img {
  const s = table[src];
  return { src, width: s?.[0] ?? 1800, height: s?.[1] ?? 1200, alt };
}

export function imgs(list: string[], alt = ""): Img[] {
  return list.map((s) => img(s, alt));
}

export function isPortrait(i: Img) {
  return i.height > i.width;
}
