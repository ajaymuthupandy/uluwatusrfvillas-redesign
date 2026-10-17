// Records width/height of every downloaded image so layouts can reserve space (no CLS, true masonry).
import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { imageSize } from "image-size";

const root = path.resolve(import.meta.dirname, "..");
const pub = path.join(root, "public");
const out = {};

async function walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) await walk(p);
    else if (/\.(jpe?g|png|webp)$/i.test(e.name)) {
      try {
        const { width, height } = imageSize(await readFile(p));
        out["/" + path.relative(pub, p).split(path.sep).join("/")] = [width, height];
      } catch {}
    }
  }
}

await walk(path.join(pub, "images"));
await writeFile(path.join(root, "src/content/generated/image-sizes.json"), JSON.stringify(out));
console.log(Object.keys(out).length, "images measured");
