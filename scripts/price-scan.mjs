// Price check against a large dealer (fahrrad-xxl.de): re-reads the product page of every model the shop took from it and compares the dealer's CURRENT selling price
// with the shop price in lib/catalog-xxl.ts (shop price = list price x 0.995, owner rule). Writes .image-work/price-scan.json and prints a brand table.
// usage: node scripts/price-scan.mjs [maxModels]
import fs from 'node:fs';
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
const H = { 'user-agent': UA, 'accept-language': 'de-DE,de;q=0.9' };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const max = Number(process.argv[2] || 100000);
const src = fs.readFileSync('lib/catalog-xxl.ts', 'utf8');
const ours = new Map(JSON.parse(src.slice(src.indexOf('Product[] = ') + 12, src.lastIndexOf(';'))).map((p) => [p.slug, p]));
const pages = new Map();
for (const f of fs.readdirSync('.image-work').filter((x) => /^xxl-[a-z-]+\.json$/.test(x) && !/list/.test(x))) {
  try { for (const m of JSON.parse(fs.readFileSync('.image-work/' + f, 'utf8'))) if (m.slug && m.page && ours.has(m.slug)) pages.set(m.slug, m.page); } catch { /* skip */ }
}
const list = [...pages.entries()].slice(0, max);
console.log('models to scan', list.length);
const get = async (u) => { for (let t = 0; t < 2; t++) { try { const r = await fetch(u, { headers: H, signal: AbortSignal.timeout(30000) }); if (r.ok) return await r.text(); if (r.status === 404 || r.status === 410) return 'GONE'; } catch { /* retry */ } await sleep(600); } return null; };
const out = []; let i = 0, gone = 0, fail = 0;
await Promise.all(Array.from({ length: 4 }, async () => {
  while (i < list.length) {
    const [slug, page] = list[i++]; const p = ours.get(slug);
    const html = await get(page); await sleep(150);
    if (html === 'GONE') { gone++; out.push({ slug, brand: p.brand, name: p.name, ours: p.price, status: 'gone' }); continue; }
    if (!html) { fail++; continue; }
    const ld = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => { try { return JSON.parse(m[1]); } catch { return null; } }).filter(Boolean).flat();
    const prod = ld.find((o) => o['@type'] === 'Product'); const dealer = Number(prod?.offers?.price);
    if (!dealer) { fail++; continue; }
    out.push({ slug, brand: p.brand, name: p.name, ours: p.price, list: p.originalPrice, dealer, gapPct: Math.round(((p.price - dealer) / p.price) * 1000) / 10, status: 'ok' });
  }
}));
fs.writeFileSync('.image-work/price-scan.json', JSON.stringify({ when: new Date().toISOString(), out }, null, 1));
const ok = out.filter((x) => x.status === 'ok');
const med = (a) => a.slice().sort((x, y) => x - y)[Math.floor(a.length / 2)];
const pct = (t) => ok.filter((x) => x.gapPct > t).length;
console.log('scanned ok', ok.length, '| gone from dealer', gone, '| failed', fail, '| dealer cheaper >2%:', pct(2), '>5%:', pct(5), '>10%:', pct(10), '>20%:', pct(20), '| median gap %', ok.length ? med(ok.map((x) => x.gapPct)) : 'n/a');
const by = {}; for (const x of ok) (by[x.brand] = by[x.brand] || []).push(x.gapPct);
console.log(Object.entries(by).sort((a, b) => med(b[1]) - med(a[1])).map(([k, v]) => `${k}: n=${v.length} median ${med(v)}%`).join('\n'));
