// Colour covers for blog batch 41 to 80 (2026-12-17): 1200 x 675 WebP named by post slug.
// Source: free-licence Pexels photos (free for commercial use, no attribution needed); each source is logged in data/image-sources.json.
import fs from 'node:fs';
import sharp from 'sharp';
const STOCK = '.image-work/stock/';
fs.mkdirSync(STOCK, { recursive: true });
const MAP = JSON.parse(fs.readFileSync('.image-work/covers7-map.json', 'utf8'));
const sources = JSON.parse(fs.readFileSync('data/image-sources.json', 'utf8'));
let n = 0;
for (const [slug, id] of Object.entries(MAP)) {
  const f = STOCK + id + '.jpg';
  if (!fs.existsSync(f)) {
    const r = await fetch(`https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1800`);
    if (!r.ok) { console.log('FETCH FAIL', slug, id, r.status); continue; }
    fs.writeFileSync(f, Buffer.from(await r.arrayBuffer()));
  }
  await sharp(fs.readFileSync(f)).rotate().resize(1200, 675, { fit: 'cover', position: slug.includes('visier') ? 'north' : 'attention' }).webp({ quality: 82 }).toFile(`public/blog/covers/${slug}.webp`);
  sources['blog/' + slug] = [{ file: slug + '.webp', source: `Pexels photo ${id} (free licence): https://www.pexels.com/photo/${id}/`, store: 'pexels.com', fetched: '2026-12-17' }];
  n++;
}
fs.writeFileSync('data/image-sources.json', JSON.stringify(sources, null, 1));
const slugs = Object.keys(MAP);
for (let p = 0; p < slugs.length; p += 10) {
  const c = slugs.slice(p, p + 10).map((s, i) => ({ input: `public/blog/covers/${s}.webp`, left: (i % 2) * 1206, top: Math.floor(i / 2) * 681 }));
  await sharp({ create: { width: 2406, height: 681 * 5, channels: 3, background: '#fff' } }).composite(c).jpeg({ quality: 74 }).toFile(`.image-work/covers7-sheet-${p / 10 + 1}.jpg`);
}
console.log('covers written', n);
