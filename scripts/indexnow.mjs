// IndexNow: tells Bing, Yandex, Seznam, Naver and other participating engines that URLs are new or changed (Google does not use it).
// The key file lives at /<key>.txt (public/). usage: node scripts/indexnow.mjs <url-list.txt | --sitemap-group de-pages,en-pages,fr-pages>  [base=https://ebikedirect.eu]
import fs from 'fs';
const base = 'https://ebikedirect.eu';
const key = fs.readdirSync('public').find((f) => /^[0-9a-f]{32}\.txt$/.test(f))?.replace('.txt', '');
if (!key) throw new Error('no key file in public/');
let urls = [];
const a = process.argv.slice(2);
if (a[0] === '--sitemap-group') {
  for (const g of a[1].split(',')) { const x = await (await fetch(`${base}/sitemap/${g}.xml`)).text(); urls.push(...[...x.matchAll(/<url>\s*<loc>([^<]*)<\/loc>/g)].map((m) => m[1])); }
} else urls = fs.readFileSync(a[0], 'utf8').split(/\r?\n/).filter(Boolean);
urls = [...new Set(urls)];
// Bing Webmaster flags "IndexNow is in batch mode" when thousands of URLs arrive in one call (2026-12-23). Send only URLs that changed, in small calls spaced apart.
// A whole sitemap group needs --all; without it only the first 200 URLs go out, so pass a list of changed URLs instead.
const all = a.includes('--all');
if (!all && urls.length > 200) { console.log(`${urls.length} urls given: sending the first 200 only. Pass a file with the changed URLs, or --all to send everything on purpose.`); urls = urls.slice(0, 200); }
const CHUNK = 100;
for (let i = 0; i < urls.length; i += CHUNK) {
  const part = urls.slice(i, i + CHUNK);
  const r = await fetch('https://api.indexnow.org/IndexNow', { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify({ host: 'ebikedirect.eu', key, keyLocation: `${base}/${key}.txt`, urlList: part }) });
  console.log('submitted', part.length, 'urls | status', r.status, await r.text());
  if (i + CHUNK < urls.length) await new Promise((res) => setTimeout(res, 3000));
}
