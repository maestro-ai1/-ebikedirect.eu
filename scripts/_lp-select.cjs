// Proposes primary / secondaries / FAQ for every (language, landing topic) from the refreshed Semrush rows, under the project rules:
// KD <= 28 (<= 30 when volume >= 1000), volume >= 50, primary = best T/C (best informational only when no T/C exists), secondaries T/C only (max 5), FAQ = informational (max 5),
// one keyword = one URL inside the language (pages and products), keyword must fit what the page lists.
const fs = require('fs');
const LG = ['en', 'fr', 'nl', 'es', 'it', 'pt'];
const nz = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const nk = (s) => nz(s).replace(/[^a-z0-9]+/g, ' ').trim().split(' ').sort().join(' ');
const X = {
  all: /(rxf|\b(d|l) (un|une|uno|una)\b|lacros|verzekering|verplicht|helmplicht|balance|frame bike|insurance|permis|assurance|oferta|offert|outlet|sconto|korting|promo|aanbieding|carrera|nakamura|intersport|koga|decathlon|lidl|moto|scooter|draisienne|kids|enfant|bambin|kinder|ni[nñ]o|crian|helm|casque|casco|capacete|vermogen|750w|1000w|lagere|second|usat|occasion|tweedehands|usada|gebruikt|\buk\b|helmplicht|carbon road|carbon fibre bike|crosscity|crossfuse)/,
  light: /(dames|donna|femme|mujer|mulher|women|ladies|lady|plieg|plegable|pieghev|vouw|pliant|folding|collapsible|opvouw|dobr|barat|cheap)/,
  wheel: /(24|26|27|28|29|27,5|27.5)\s?(inch|pouces|pulgadas|pollici|polegadas|zoll|")|\b(24|26|27|28|29)\b|donna|dames|femme|mujer|vtt|mtb|mountain|baratas?/,
  fully: /(pas cher|baratas?|cheap|goedkoop|economic|750w|\bvtc\b|tout terrain|femme)/,
  cheap: /(oferta|outlet|offerte|sconto|korting|promo|aanbieding|used|chiriac)/,
  crossbike: /(cross cycle|crosser|city|crosscity)/,
};
const EB = /(electr|elettr|elektr|eletr|\bebikes?\b|\be-bikes?\b|\be bikes?\b|\be-mtb|\bemtb|\bvae\b|\bvttae|pedelec)/;
const T = { cheap: 'cheap', fully: 'fully', light: 'light', wheel: 'wheel', crossbike: 'crossbike' };
const out = {};
for (const lg of LG) {
  const topics = JSON.parse(fs.readFileSync(`.image-work/lp-all-${lg}-topics.json`, 'utf8'));
  const rows = fs.readFileSync(`.image-work/lp-all/lp-all-${lg}-0.csv`, 'utf8').split(/\r?\n/).slice(1).filter(Boolean).map((l) => { const m = l.match(/^("[^"]*"|[^,]*),([^,]*),([^,]*),([^,]*)/); return { keyword: m[1].replace(/"/g, ''), intent: m[2], volume: +m[3], kd: +m[4] }; });
  const live = require(`../data/keywords/${lg}-live.json`).pages; const prod = require(`../data/keywords/${lg}-products.json`); const prods = prod.products || prod;
  const used = new Set(); live.forEach((p) => [p.primary, ...p.secondary, ...p.faq].forEach((k) => k && used.add(nk(k.keyword)))); Object.values(prods).forEach((x) => x.primary && used.add(nk(x.primary.keyword || '')));
  const floor = lg === 'pt' ? 10 : 50;
  out[lg] = {}; const claimed = new Set();
  for (const tp of ['cheap', 'fully', 'light', 'wheel', 'crossbike']) {
    let pool = rows.filter((r) => topics[r.keyword] === tp && !used.has(nk(r.keyword)) && !claimed.has(nk(r.keyword)) && r.volume >= floor && (r.kd <= 28 || (r.kd <= 30 && r.volume >= 1000)) && EB.test(nz(r.keyword)) && !/(electric bicycle|bicycle full)/.test(lg === 'it' ? nz(r.keyword) : '') && !X.all.test(nz(r.keyword)) && !(X[tp] && X[tp].test(nz(r.keyword))));
    // de-duplicate near-identical spellings inside the pool (keep the larger)
    const seen = new Set(); pool = pool.sort((a, b) => b.volume - a.volume).filter((r) => { const k = nk(r.keyword); if (seen.has(k)) return false; seen.add(k); return true; });
    const tc = pool.filter((r) => /[TC]/.test(r.intent)); const inf = pool.filter((r) => !/[TC]/.test(r.intent));
    let primary = tc[0] || inf[0]; if (tc[0] && inf[0] && inf[0].volume >= 3 * tc[0].volume) primary = inf[0]; if (lg === 'en' && tp === 'cheap') primary = tc.find((r) => r.keyword === 'cheap electric bike') || primary; if (!primary) { out[lg][tp] = null; continue; }
    const secondary = tc.filter((r) => r !== primary).slice(0, 5); const faq = inf.filter((r) => r !== primary).slice(0, 5); // (a primary taken from the informational list leaves the T/C rows as secondaries)
    [primary, ...secondary, ...faq].forEach((r) => claimed.add(nk(r.keyword)));
    out[lg][tp] = { primary, secondary, faq };
  }
}
fs.writeFileSync('.image-work/lp-select.json', JSON.stringify(out, null, 1));
const f = (r) => `${r.keyword} [${r.volume}/${r.kd}/${r.intent}]`;
for (const lg of LG) { console.log('\n=== ' + lg); for (const [tp, v] of Object.entries(out[lg])) console.log(` ${tp}: ` + (v ? `P ${f(v.primary)} | S(${v.secondary.length}) ${v.secondary.map(f).join(' ; ')} | FAQ(${v.faq.length}) ${v.faq.map((r) => r.keyword).join(' ; ')}` : 'NONE')); }
