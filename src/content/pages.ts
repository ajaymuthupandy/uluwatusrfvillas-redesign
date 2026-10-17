import pageImages from "./generated/page-images.json";

type PageKey = keyof typeof pageImages;

/** Original images found on a WordPress page, in page order, optionally excluding some by filename. */
export function pageImgs(page: PageKey, exclude: (string | RegExp)[] = []) {
  return (pageImages[page] as string[]).filter(
    (src) => !exclude.some((e) => (typeof e === "string" ? src.endsWith("/" + e) : e.test(src))),
  );
}
