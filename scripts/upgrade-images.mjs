// Replaces images that were capped at 2000px by the WP Photon CDN with the full-resolution originals.
// Only overwrites when the original is genuinely larger. Run `node scripts/image-sizes.mjs` afterwards.
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { imageSize } from "image-size";

const root = path.resolve(import.meta.dirname, "..");
const manifest = JSON.parse(await readFile(path.join(import.meta.dirname, "asset-manifest.json"), "utf8"));
const sizes = JSON.parse(await readFile(path.join(root, "src/content/generated/image-sizes.json"), "utf8"));

const queue = Object.entries(manifest).filter(([local]) => sizes[local]?.[0] === 2000);
let upgraded = 0;

async function upgrade([local, url]) {
  try {
    const res = await fetch(url, { headers: { "user-agent": "Mozilla/5.0" } });
    if (!res.ok) return;
    const buf = Buffer.from(await res.arrayBuffer());
    const { width } = imageSize(buf);
    if (width > sizes[local][0]) {
      await writeFile(path.join(root, "public", local), buf);
      upgraded++;
    }
  } catch {}
}

console.log(`${queue.length} capped images`);
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (queue.length) await upgrade(queue.shift());
  }),
);
console.log(`upgraded ${upgraded}`);
