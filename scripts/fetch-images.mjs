// Downloads every Unsplash image used by the content into public/uploads/
// and rewrites the JSON and Markdown files to point at the local copies.
// Run once with: npm run images   (safe to run again)
import { readdir, readFile, writeFile, mkdir } from 'node:fs/promises';
import { join } from 'node:path';

const pattern = /https:\/\/images\.unsplash\.com\/(photo-[\w-]+)[^"'\s)]*/g;
const done = new Map();
const failed = new Set();

async function download(url, id) {
  if (!done.has(id)) {
    done.set(id, (async () => {
      const res = await fetch(url.replace(/\?.*$/, '') + '?auto=format&fit=crop&w=1600&q=80&fm=jpg');
      if (!res.ok || !res.headers.get('content-type')?.startsWith('image/jpeg')) throw new Error(`HTTP ${res.status}`);
      await writeFile(`public/uploads/${id}.jpg`, Buffer.from(await res.arrayBuffer()));
      return `/uploads/${id}.jpg`;
    })());
  }
  return done.get(id);
}

await mkdir('public/uploads', { recursive: true });
for (const dir of ['src/data', 'src/content']) {
  for (const name of await readdir(dir, { recursive: true })) {
    if (!/\.(json|md)$/.test(name)) continue;
    const file = join(dir, name);
    let text = await readFile(file, 'utf8');
    for (const [url, id] of [...text.matchAll(pattern)]) {
      try {
        text = text.replaceAll(url, await download(url, id));
      } catch (error) {
        failed.add(`${id}: ${error.message}`);
      }
    }
    await writeFile(file, text);
  }
}

console.log(`Saved ${done.size - failed.size} images to public/uploads/.`);
if (failed.size) {
  console.error(`Could not download (links left unchanged):\n  ${[...failed].join('\n  ')}`);
  process.exitCode = 1;
}
