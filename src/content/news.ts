import data from "./generated/news.json";

export type Post = {
  slug: string;
  wpPath: string | null;
  title: string;
  date: string;
  paragraphs: string[];
  images: string[];
  cover?: string | null;
};

export const posts = data as Post[];
export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);

export type Block = { kind: "heading" | "text" | "note"; text: string };

// Lines that pointed at links/embeds in the original email newsletters.
const DROP = /^(click|watch it here|see our short video|look for the link|we have a newsletter|unsubscribe)/i;
// Photo captions ("… Shot by Nate Lawrence."): the photos themselves were not carried over, so the captions go too.
const CAPTION = /\b(shot|photo(graph)?(ed)?|filmed) by\b/i;

/** Rebuild structure from flat newsletter paragraphs: short lines before long ones read as headings. */
export function blocks(post: Post): Block[] {
  const ps = post.paragraphs.filter((p) => !DROP.test(p) && !(p.length < 160 && CAPTION.test(p)) && p !== post.title);
  return ps.map((text, i) => {
    const next = ps[i + 1] ?? "";
    if (text.length < 70 && !/[.!?:]$/.test(text) && next.length > 120) return { kind: "heading", text };
    if (text.length < 110) return { kind: "note", text };
    return { kind: "text", text };
  });
}

export function excerpt(post: Post) {
  return post.paragraphs.find((p) => p.length > 120)?.slice(0, 220).replace(/\s+\S*$/, "…") ?? "";
}

export const formatDate = (d: string) =>
  new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
