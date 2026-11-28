// Adds the keywords a page ALREADY RANKS FOR in Semrush (2026-11-27, positions 1-100) but does not map, as FAQ keywords of that page (FAQ accepts any intent; the page then answers a question about them).
// Rules: volume >= 200 (de), >= 100 (fr/en); KD within the limit; not stored on another page; max 3 per page; the lowest-volume FAQ entry makes room (5 FAQ per page stay).
// usage: node scripts/map-ranking-terms.cjs [--dry]   (backups *.pre-rankterms, log .image-work/map-ranking-terms-log.json)
const fs = require('fs');
const dry = process.argv.includes('--dry');
const nk = (x) => x.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/e[-\s]?bike/g, 'e bike').split(/[^a-z0-9]+/).filter(Boolean).sort().join(' ');
const rows = [];
for (const l of fs.readFileSync('.image-work/gsc-export/semrush-de-positions-2026-11-27.txt', 'utf8').split(/\r?\n/).filter(Boolean)) { const [k, pos, vol, kd, url] = l.split('|'); rows.push({ lg: 'de', k, pos: +pos, vol: +vol, kd: +kd, url }); }
for (const l of fs.readFileSync('.image-work/gsc-export/semrush-fr-uk-positions-2026-11-27.txt', 'utf8').split(/\r?\n/).filter(Boolean)) { const [lg, k, pos, vol, kd, url] = l.split('|'); rows.push({ lg: lg === 'uk' ? 'en' : lg, k, pos: +pos, vol: +vol, kd: +kd, url }); }
const FILE = { de: ['data/keywords/de.json', ''], fr: ['data/keywords/fr-live.json', '/fr'], en: ['data/keywords/en-live.json', '/en'] };
const MIN = { de: 200, fr: 100, en: 100 };
const NOISE = /(focu e bike|highbike|scoot velo|electric bike kaufen|deutschland gmbh|wahoo elemnt bolt v3|garmin edge 1050 kaufen|giant new|orbea bicikli|homepage|official website)/i;
const log = [];
for (const lg of ['de', 'fr', 'en']) {
  const [pf, pre] = FILE[lg]; const J = JSON.parse(fs.readFileSync(pf, 'utf8')); const pages = Array.isArray(J.pages) ? J.pages : Object.values(J.pages);
  const owner = new Map(); for (const p of pages) for (const k of [p.primary, ...(p.secondary || []), ...(p.faq || [])]) if (k && k.keyword) owner.set(nk(k.keyword), p.url);
  const byPage = new Map();
  for (const r of rows.filter((x) => x.lg === lg)) {
    const path = r.url.replace(/\/$/, ''); const p = pages.find((q) => (pre + q.url).replace(/\/$/, '') === path); if (!p) continue;
    if (r.vol < MIN[lg] || NOISE.test(r.k) || (r.kd && r.kd > (r.vol >= 1000 ? 30 : 28)) || owner.has(nk(r.k))) continue;
    (byPage.get(p) || byPage.set(p, []).get(p)).push(r);
  }
  for (const [p, list] of byPage) {
    list.sort((a, b) => b.vol - a.vol); const take = list.slice(0, 3); const faq = [...(p.faq || [])];
    for (const r of take) {
      const entry = { keyword: r.k, volume: r.vol, kd: r.kd || null, intent: 'N' };
      if (faq.length >= 5) { faq.sort((a, b) => (b.volume || 0) - (a.volume || 0)); const out = faq.pop(); if ((out.volume || 0) > r.vol * 1.5) { faq.push(out); continue; } }
      faq.push(entry); log.push({ lg, page: pre + p.url, keyword: r.k, vol: r.vol, pos: r.pos });
    }
    if (!dry) p.faq = faq.sort((a, b) => (b.volume || 0) - (a.volume || 0)).slice(0, 5);
  }
  if (!dry) { fs.copyFileSync(pf, pf + '.pre-rankterms'); fs.writeFileSync(pf, JSON.stringify(J, null, 1)); }
}
console.log(log.length, 'ranking terms added as FAQ keywords'); log.forEach((x) => console.log(' ', x.lg, x.page, '|', x.keyword, x.vol, 'vol, we rank', x.pos));
if (!dry) fs.writeFileSync('.image-work/map-ranking-terms-log.json', JSON.stringify(log, null, 1));
