// Verifies every landing page (all languages) on a base URL. usage: node scripts/_lp-verify.mjs [base=http://localhost:3100]
import fs from 'fs';
const base = process.argv[2] || 'http://localhost:3100';
const LG = ['en', 'fr', 'nl', 'es', 'it', 'pt'];
const DEP = ['/e-bikes/guenstig', '/e-bikes/e-crossbikes', '/e-bikes/e-fully-mtb', '/e-bikes/leichte-carbon-e-bikes', '/e-bikes/radgroesse'];
const REG = { en: 'en', fr: 'fr', nl: 'nl', es: 'es', it: 'it', pt: 'pt' };
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#x27;/g, "'");
const get = async (u) => { const r = await fetch(base + u); return { s: r.status, h: await r.text(), x: r.headers.get('x-robots-tag') }; };
let fails = 0, n = 0;
const bad = (m) => { fails++; console.log('  FAIL', m); };
const sm = {}; for (const lg of LG) sm[lg] = (await get(`/sitemap/${lg}-pages.xml`)).h;
const shops = {}; for (const lg of LG) shops[lg] = (await get(`/${lg}/shop`)).h;
const dePages = {}; for (const d of DEP) dePages[d] = (await get(d)).h;
for (const lg of LG) {
  const pages = JSON.parse(fs.readFileSync(`data/keywords/${lg}-live.json`, 'utf8')).pages.filter((p) => DEP.includes(p.dePath));
  for (const p of pages) {
    n++; const path = `/${lg}${p.url.replace(/\/$/, '')}`; const { s, h, x } = await get(path); const tag = `${lg} ${p.dePath} ${path}`;
    const fl = [];
    if (s !== 200) { bad(`${tag} status ${s}`); continue; }
    const title = dec((h.match(/<title>([^<]*)/) || [])[1] || ''), desc = dec((h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
    const h1 = dec(((h.match(/<h1[^>]*>([^<]*)/) || [])[1] || '').trim());
    if (!title || title.length > 60) fl.push(`title ${title.length}`);
    if (!desc || desc.length > 160) fl.push(`desc ${desc.length}`);
    if (h1 !== p.display) fl.push(`h1 "${h1}" != "${p.display}"`);
    if (!new RegExp(`<link rel="canonical" href="https://ebikedirect.eu${path}"`).test(h)) fl.push('canonical');
    if (!/<meta name="robots" content="index, follow"/.test(h) || x) fl.push('robots');
    if (!h.includes(`hrefLang="${REG[lg]}" href="https://ebikedirect.eu${path}"`)) fl.push('hreflang self');
    if (!h.includes(`hrefLang="x-default" href="https://ebikedirect.eu${p.dePath}"`)) fl.push('hreflang default');
    if (!dePages[p.dePath].includes(`hrefLang="${REG[lg]}" href="https://ebikedirect.eu${path}"`)) fl.push('DE page lacks hreflang to this page');
    if (!sm[lg].includes(`<loc>https://ebikedirect.eu${path}</loc>`)) fl.push('not in sitemap');
    if (!shops[lg].includes(`href="${path}"`)) fl.push('not in shop nav');
    const prices = [...h.matchAll(/\\"price\\":([0-9.]+)/g)].map((m) => +m[1]);
    if (prices.length < 1) fl.push('no products');
    if (['/e-bikes/guenstig', '/e-bikes/radgroesse'].includes(p.dePath) === false || p.dePath === '/e-bikes/guenstig') { if (p.dePath === '/e-bikes/guenstig') { if (prices.some((v, i) => i && v < prices[i - 1])) fl.push('price order'); if (Math.max(...prices) > 2500) fl.push('price > 2500'); } }
    if (!/<script type="application\/ld\+json"[^>]*>[^<]*FAQPage/.test(h) && p.faq.length === 0) { /* no faq expected */ }
    const kw = [p.primary, ...p.secondary].filter((k) => k.intent !== 'I').length;
    console.log(`${fl.length ? 'FAIL' : 'ok  '} ${tag} | ${prices.length} models | "${title}" | kw P${p.primary.volume}/S${p.secondary.length}/F${p.faq.length}${fl.length ? ' | ' + fl.join('; ') : ''}`); if (fl.length) fails++;
  }
}
console.log(`\nchecked ${n} pages, ${fails} failures`);
process.exit(fails ? 1 : 0);
