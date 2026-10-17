// Re-encodes every image in public/images in place (same filenames) so the repo and Vercel deploy stay small.
// Caps width at 1920px and only overwrites when the result is smaller. Run `node scripts/image-sizes.mjs` afterwards.
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const dir = path.resolve(import.meta.dirname, "../public/images");
const files = [];
async function walk(d) {
  for (const e of await readdir(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) await walk(p);
    else if (/\.(jpe?g|png|webp)$/i.test(e.name)) files.push(p);
  }
}
await walk(dir);

let before = 0, after = 0;
async function compress(file) {
  const input = await readFile(file);
  before += input.length;
  const img = sharp(input).rotate().resize({ width: 1920, withoutEnlargement: true });
  const ext = path.extname(file).toLowerCase();
  const out =
    ext === ".png" ? await img.png({ compressionLevel: 9, palette: true, quality: 90 }).toBuffer()
    : ext === ".webp" ? await img.webp({ quality: 80 }).toBuffer()
    : await img.jpeg({ quality: 75, mozjpeg: true, progressive: true }).toBuffer();
  if (out.length < input.length) { await writeFile(file, out); after += out.length; }
  else after += input.length;
}

const queue = [...files];
await Promise.all(Array.from({ length: 8 }, async () => { while (queue.length) await compress(queue.shift()); }));
console.log(`${files.length} images: ${(before / 1e6).toFixed(1)}MB -> ${(after / 1e6).toFixed(1)}MB`);
