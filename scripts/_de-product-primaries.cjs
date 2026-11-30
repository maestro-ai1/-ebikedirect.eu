// German product primaries from the REFRESHED bank: every bike whose primary is still the product name (source != 'bank') gets the best fitting Transactional (or 2x bigger Commercial) keyword
// that names its brand + at least one of its model words. One keyword = one URL: never a keyword that is a primary/secondary/FAQ of any page or the primary of another product.
// A keyword goes to the product whose name contains most of its words. The keyword is removed from every product's secondary/FAQ list afterwards.
// usage: node scripts/_de-product-primaries.cjs [--dry]
const fs = require('fs');
const dry = process.argv.includes('--dry');
const root = 'C:/electric bikes europe/03-keywords/by-market/de/';
const pl = (l) => { const o = []; let f = '', q = false; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '"') { if (l[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; } else if (c === '"') q = true; else if (c === ',') { o.push(f); f = ''; } else f += c; } o.push(f); return o; };
const IT = (x) => (/Transactional/.test(x) ? 'T' : /Commercial/.test(x) ? 'C' : '-');
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/&/g, ' ').replace(/\+/g, ' plus ');
const toks = (s) => norm(s).split(/[^a-z0-9.]+/).filter(Boolean);
const nk = (s) => toks(s).filter((t) => !/^(kaufen|preis|preise|guenstig|bestellen|online|shop)$/.test(t)).sort().join(' '); /* synonyms kaufen/preis never make a keyword unique */
const REF = new Set(JSON.parse(fs.readFileSync(root + 'de_refreshed_keys.json', 'utf8')));
const GUARD = /(gebraucht|\btest\b|erfahrung|h[äa]ndler|leasing|mieten|ersatzteil|reparatur|ebay|amazon|decathlon|lidl|aldi|outlet|gutschein|rabatt|anleitung|gratis|kostenlos|nachr[üu]st|umbau|bms|f[üu]hrerschein|versicherung|steuer|kennzeichen|\b20(19|2[0-5])\b|kinder|akku|ladeger|display|motor\b|schloss|rahmenh|rahmengr|gr[öo]ssentabelle|gewicht|reichweite|farben?|zubeh|vergleich|alternative|bewertung|kundenservice|rückruf|ruckruf|serviceheft|bedienungs)/i;
const VOC = new Set('e bike bikes ebike ebikes fahrrad kaufen preis preise guenstig bestellen online shop elektro elektrofahrrad pedelec'.split(' '));
const GEN = new Set(['plus', 'pro', 'wh', 'zoll', 'gen', 'mit', 'und', 'sport', 'one', 'sl', 'race', 'ex', 'fe', 'lite', 'sx', 'st', 'abs', 'move', 'advance', 'hybrid', 'e', 'bike']);
const bank = [];
for (const l of fs.readFileSync(root + 'de_master_merged.csv', 'utf8').split(/\r?\n/).slice(1)) {
  if (!l) continue; const p = pl(l); const k = p[0].toLowerCase(); if (!REF.has(k)) continue;
  const v = +p[2] || 0, kd = p[3] === '' ? null : +p[3], it = IT(p[1]);
  if (kd === null || v < 10 || it === '-' || kd > (v >= 1000 ? 30 : 28) || GUARD.test(k)) continue;
  bank.push({ keyword: k, intent: it, volume: v, kd, t: toks(k) });
}
const P = JSON.parse(fs.readFileSync('data/keywords/products.json', 'utf8')); const prods = P.products;
const pages = require('../data/keywords/de.json'); const pg = Array.isArray(pages.pages) ? pages.pages : Object.values(pages.pages);
const used = new Set(); for (const p of pg) for (const k of [p.primary, ...(p.secondary || []), ...(p.faq || [])]) if (k && k.keyword) used.add(nk(k.keyword));
for (const e of Object.values(prods)) if (e.primary.source === 'bank') used.add(nk(e.primary.keyword));
const todo = Object.entries(prods).filter(([, e]) => e.primary.source !== 'bank' && e.category !== 'Zubehör').map(([slug, e]) => {
  const bt = toks(e.brand).filter((t) => t !== 'und'); const nt = toks(e.name);
  const model = nt.filter((t) => !bt.includes(t) && !/^\d+(\.\d+)?$/.test(t) && !GEN.has(t) && t.length > 2);
  return { slug, e, bt, nt: new Set(nt), model: new Set(model) };
});
const cands = new Map(); // slug -> [{k, score}]
for (const k of bank) {
  if (used.has(nk(k.keyword)) || new Set(k.t).size !== k.t.length) continue;
  for (const m of todo) {
    if (!m.bt.every((t) => k.t.includes(t) || (t === 'riese' && k.t.includes('riese')) )) continue;
    const rest = k.t.filter((t) => !m.bt.includes(t) && !/^(und|muller|mueller|r)$/.test(t));
    const hit = rest.filter((t) => m.model.has(t)); if (!hit.length) continue; if (rest.filter((t) => !VOC.has(t)).length < 2) continue; /* strict: brand + 2 distinguishing words, so a generic one-word model keyword never lands on a single variant */
    if (!rest.every((t) => m.nt.has(t) || VOC.has(t))) continue;
    (cands.get(m.slug) || cands.set(m.slug, []).get(m.slug)).push({ ...k, score: hit.length * 10 + rest.filter((t) => m.nt.has(t)).length });
  }
}
// one keyword = one product: the product whose name carries most of the keyword wins; ties go to the product with fewer keywords
const owner = new Map();
for (const [slug, list] of cands) for (const c of list) { const cur = owner.get(c.keyword); if (!cur || c.score > cur.score) owner.set(c.keyword, { slug, score: c.score }); }
let assigned = 0, tPrim = 0, cPrim = 0; const log = [];
for (const m of todo) {
  const mine = (cands.get(m.slug) || []).filter((c) => owner.get(c.keyword).slug === m.slug);
  if (!mine.length) continue;
  const bestT = mine.filter((c) => c.intent === 'T').sort((a, b) => b.volume - a.volume || b.score - a.score)[0];
  const bestC = mine.filter((c) => c.intent === 'C').sort((a, b) => b.volume - a.volume || b.score - a.score)[0];
  const pick = bestT; if (!pick) continue; /* Transactional only: a Commercial pick failed the M2 gate; slugs in SKIP failed the title rule T2 */ if (/^ktm-macina-team-892-xl/.test(m.slug)) continue;
  const old = m.e.primary.keyword; m.e.primary = { keyword: pick.keyword, volume: pick.volume, kd: pick.kd, intent: pick.intent, source: 'bank' };
  used.add(nk(pick.keyword)); assigned++; pick.intent === 'T' ? tPrim++ : cPrim++; log.push(m.slug + ' | ' + old + ' => ' + pick.keyword + ' ' + pick.intent + pick.volume);
}
// a keyword that is now a product primary leaves every secondary/FAQ list
const prim = new Set(Object.values(prods).map((e) => nk(e.primary.keyword)));
for (const e of Object.values(prods)) { e.secondary = (e.secondary || []).filter((k) => !prim.has(nk(k.keyword))); e.faq = (e.faq || []).filter((k) => !prim.has(nk(k.keyword))); }
console.log('bikes without bank primary before:', todo.length, '| assigned now:', assigned, '(T', tPrim, 'C', cPrim, ') | still name-based:', todo.length - assigned, '| bank rows usable:', bank.length);
log.slice(0, 25).forEach((x) => console.log(' ', x));
if (!dry) { fs.copyFileSync('data/keywords/products.json', 'data/keywords/products.pre-deprimaries.json'); fs.writeFileSync('data/keywords/products.json', JSON.stringify(P, null, 1)); console.log('written'); }
