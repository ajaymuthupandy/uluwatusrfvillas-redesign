// Downloads the original site imagery listed in asset-manifest.json into /public.
// Images are pulled through the WP Photon CDN capped at 2000px wide; existing files are skipped.
import { readFile, mkdir, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const manifest = JSON.parse(await readFile(path.join(import.meta.dirname, "asset-manifest.json"), "utf8"));
const entries = Object.entries(manifest);
const failed = [];
let done = 0;

async function exists(p) {
  try {
    return (await stat(p)).size > 0;
  } catch {
    return false;
  }
}

async function fetchOne([localPath, url]) {
  const dest = path.join(root, "public", localPath);
  if (await exists(dest)) return;
  await mkdir(path.dirname(dest), { recursive: true });
  const cdn = url.replace("https://uluwatusurfvillas.com/", "https://i0.wp.com/uluwatusurfvillas.com/") + "?w=2000&ssl=1";
  for (const src of [cdn, url]) {
    try {
      const res = await fetch(src, { headers: { "user-agent": "Mozilla/5.0" } });
      if (!res.ok) continue;
      await writeFile(dest, Buffer.from(await res.arrayBuffer()));
      return;
    } catch {}
  }
  failed.push(url);
}

const queue = [...entries];
await Promise.all(
  Array.from({ length: 8 }, async () => {
    while (queue.length) {
      await fetchOne(queue.shift());
      if (++done % 50 === 0) console.log(`${done}/${entries.length}`);
    }
  }),
);
console.log(`done: ${entries.length - failed.length}/${entries.length}`);
if (failed.length) console.log("failed:\n" + failed.join("\n"));
