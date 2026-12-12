// English (UK database) batch 2 selection: brand pages (every stocked brand + 3 motor makers), accessory group pages and the brands hub.
// Brand pages take clean brand + category keywords only (brand token + bike vocabulary, no model names, no other brand, no guard words).
// usage: node scripts/_lang-brands-en.cjs   -> adds the pages to data/keywords/en-live.json
const fs = require('fs');
const lang = 'nl';
const root = 'C:/electric bikes europe';
const plan = require('./_lang-plan.cjs')[lang];
const prodMap = require('../data/keywords/products.json').products;
const live = JSON.parse(fs.readFileSync(`data/keywords/${lang}-live.json`, 'utf8'));
live.pages = live.pages.filter((p) => !/^\/(merken|accessoires)\//.test(p.url));
const nk = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').sort().join(' ');
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const pl = (l) => { const o = []; let f = '', q = false; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '"') { if (l[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; } else if (c === '"') q = true; else if (c === ',') { o.push(f); f = ''; } else f += c; } o.push(f); return o; };
const IT = (x) => (/Transactional/.test(x) ? 'T' : /Commercial/.test(x) ? 'C' : /Navigational/.test(x) ? 'N' : /Informational/.test(x) ? 'I' : '-');
const GUARD = new RegExp(plan.guard, 'i');
const cfg = require(root + '/02-site-architecture/cfg_nl.js');
const REF = process.env.REFRESHED_ONLY ? new Set(JSON.parse(fs.readFileSync('C:/electric bikes europe/03-keywords/by-market/nl/nl_refreshed_keys.json', 'utf8'))) : null;
const bank = [];
for (const l of fs.readFileSync(`${root}/03-keywords/by-market/${plan.bankDir}/${plan.bankDir}_master_merged.csv`, 'utf8').split(/\r?\n/).slice(1)) {
  if (!l) continue; const p = pl(l); const kd = p[3] === '' ? null : +p[3]; const vol = +p[2] || 0;
  if (kd === null || kd > (process.env.KD30 && vol >= 1000 ? 30 : 28) || vol < Math.min(plan.floor, 10)) continue;
  if (REF && !REF.has(p[0].toLowerCase())) continue;
  bank.push({ keyword: p[0].toLowerCase(), intent: IT(p[1]), volume: vol, kd });
}
bank.sort((a, b) => b.volume - a.volume);
const used = new Set();
for (const p of live.pages) for (const k of [p.primary, ...p.secondary, ...p.faq]) if (k) used.add(nk(k.keyword));
const VOC = new RegExp('^(' + plan.vocab + ')$', 'i');
const BADTAIL = new Set(['voor', 'met', 'en', 'van', 'de', 'het', 'een', 'in', 'op', 'te']);
const NOTSOLD = new RegExp(plan.notSold, 'i');
const brands = [...new Set(Object.values(prodMap).filter((p) => p.category !== 'Zubehör').map((p) => p.brand))].sort();
const slug = (b) => b.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/&/g, ' und ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const display = (kw, brandName) => {
  let s = kw.replace(/\bktm\b/, 'KTM').replace(/\bqio\b/, 'QiO').replace(/\bmtb\b/, 'MTB').replace(/\bemtb\b/, 'eMTB');
  const bn = brandName.replace(/^(Bosch|Shimano|Yamaha) .*$/, '$1');
  if (/riese/i.test(bn)) s = s.replace(/riese (and |&)?m(ü|u)ller/i, 'Riese & Müller');
  else if (bn) s = s.replace(new RegExp('\\b' + norm(bn).replace(/[&.]/g, '').replace(/\s+/g, ' ') + '\\b', 'i'), bn);
  return cap(s);
};
const entries = [];
const brandDefs = brands.map((b) => ({ name: b, url: `/merken/${slug(b)}/`, dePath: `/marken/${slug(b)}`, toks: norm(b).replace(/&/g, ' ').split(/[^a-z0-9]+/).filter(Boolean).filter((x) => x !== 'und'), extra: '' }));
brandDefs.push({ name: 'Bosch motoren', brandName: 'Bosch', url: '/merken/bosch/', dePath: '/marken/bosch', toks: ['bosch'], extra: 'motor|motoren|middenmotor|systeem|performance|line|cx|active|smart|accu|kiox|nyon|purion|cargo|speed|sx|gen|gen4|gen5' });
brandDefs.push({ name: 'Shimano STEPS', brandName: 'Shimano', url: '/merken/shimano/', dePath: '/marken/shimano', toks: ['shimano'], extra: 'steps|ep8|ep801|motor|motoren|middenmotor|accu|e6100|e7000|e8000' });
brandDefs.push({ name: 'Yamaha motoren', brandName: 'Yamaha', url: '/merken/yamaha-motor/', dePath: '/marken/yamaha-motor', toks: ['yamaha'], extra: 'motor|motoren|middenmotor|accu|pw|pwx|syncdrive' });
const otherBrandRe = (self) => new RegExp('\\b(' + brands.concat(['bosch', 'shimano', 'yamaha', 'nakamura', 'decathlon', 'raleigh', 'carrera', 'sparta', 'batavus', 'qwic', 'cortina', 'koga']).filter((b) => !self.toks.includes(norm(b).split(/[^a-z0-9]+/)[0])).map((b) => norm(b).replace(/[&]/g, ' ').trim().split(/\s+/)[0]).filter((x) => x && x !== 'und').join('|') + ')\\b', 'i');
for (const d of brandDefs) {
  const bn = d.brandName || d.name;
  const others = otherBrandRe(d);
  const extraRe = d.extra ? new RegExp('^(' + d.extra + ')$', 'i') : null;
  const pool = bank.filter((r) => {
    if (GUARD.test(r.keyword) || (cfg.RETAIL && cfg.RETAIL.test(r.keyword)) || (cfg.JUNK && cfg.JUNK.test(r.keyword) && !/kettler/.test(r.keyword)) || NOTSOLD.test(r.keyword)) return false;
    if (used.has(nk(r.keyword))) return false;
    const k = norm(r.keyword); const tk = k.split(/[^a-z0-9]+/).filter(Boolean);
    if (new Set(tk).size !== tk.length) return false;
    if (BADTAIL.has(tk[tk.length - 1])) return false;
    if (!d.toks.every((t) => tk.includes(t) || (t === 'muller' && tk.includes('mueller')))) return false;
    if (others.test(k.replace(new RegExp(d.toks.join('|'), 'g'), ' '))) return false;
    return tk.every((t) => d.toks.includes(t) || VOC.test(t) || (extraRe && extraRe.test(t)) || (/riese/i.test(bn) && /^(muller|mueller|riese)$/.test(t)));
  });
  const tcAll = pool.filter((r) => r.intent === 'T' || r.intent === 'C').sort((a, b) => b.volume - a.volume); const bT = tcAll.find((r) => r.intent === 'T'); const bestTC = tcAll.length ? (bT && bT.volume * 2 >= tcAll[0].volume ? bT : tcAll[0]) : null;
  const bestN = pool.find((r) => r.intent === 'N');
  let primary = (bestTC && bestN && bestN.volume >= bestTC.volume * 2 && bestN.volume >= 500) ? bestN : (bestTC || pool[0] || null);
  let source = 'bank';
  if (!primary) { primary = { keyword: norm(bn).replace(/&/g, ' ').replace(/\s+/g, ' ').trim() + ' elektrische fietsen', intent: 'T', volume: 0, kd: null }; source = 'name'; }
  else used.add(nk(primary.keyword));
  const sec = [], faq = [];
  if (source === 'bank') {
    for (const r of pool) { if (sec.length >= 5) break; if (!used.has(nk(r.keyword)) && (r.intent === 'T' || r.intent === 'C')) { sec.push(r); used.add(nk(r.keyword)); } }
    for (const r of pool) { if (faq.length >= 5) break; if (!used.has(nk(r.keyword))) { faq.push(r); used.add(nk(r.keyword)); } }
  }
  const disp = source === 'name' ? bn + ' elektrische fietsen' : display(primary.keyword, bn);
  entries.push({ display: disp, url: d.url, dePath: d.dePath, name: d.name, type: 'brand', source, primary: { ...primary, source }, secondary: sec, faq });
}
// ---- accessory groups
const BIKE = '(fiets|fietsen|bike|ebike|e-bike)';
const ACC = [
  { url: '/accessoires/sloten/', de: 'schloesser', name: 'Fietssloten', rel: '(slot\\b|sloten|fietsslot|kettingslot|beugelslot|vouwslot)', ex: '(auto|motor|deur|huis|scooter|alarm|kluis|bagage)' },
  { url: '/accessoires/helmen/', de: 'helme', name: 'Fietshelmen', rel: '(helm\\b|helmen|fietshelm)', ex: '(motor|scooter|ski|baby|kind|kinder|peuter|camera|bluetooth|skelter)' },
  { url: '/accessoires/tassen-manden/', de: 'taschen-koerbe', name: 'Fietstassen en manden', rel: '(fietstas|fietstassen|tas\\b|tassen|fietsmand|mand\\b|stuurtas|zadeltas|bagagetas|dubbele fietstas)', ex: '(motor|hond|kind|rugzak|boodschappen)' },
  { url: '/accessoires/dragers-kinderzitjes/', de: 'gepaecktraeger-anhaenger', name: 'Bagagedragers, kinderzitjes en aanhangers', rel: '(bagagedrager|drager|kinderzitje|kinderzit|fietsaanhanger|aanhanger|voordrager|achterdrager)', ex: '(auto|dak|trekhaak|motor|caravan|fietsendrager)' },
  { url: '/accessoires/spatborden-standaards/', de: 'schutzbleche-staender', name: 'Spatborden en standaards', rel: '(spatbord|spatborden|standaard|fietsstandaard|zijstandaard)', ex: '(auto|motor|scooter|kind)' },
  { url: '/accessoires/telefoonhouders/', de: 'handyhalter', name: 'Telefoonhouders', rel: '(telefoonhouder|smartphonehouder|telefoon houder)', ex: '(motor|auto|bureau)' },
  { url: '/accessoires/gereedschap-onderhoud/', de: 'werkzeug-pflege', name: 'Gereedschap en onderhoud', rel: '(gereedschap|multitool|bandenplakset|kettingolie|kettingspray|reiniger|fietspomp|pomp\\b)', ex: '(auto|motor|scooter|zwembad|tuin|compressor)' },
  { url: '/accessoires/regen-kleding/', de: 'regenschutz-bekleidung', name: 'Regenbescherming', rel: '(regenjas|regenpak|regenhoes|regenponcho|poncho|regenbroek|overschoen)', ex: '(motor|auto|baby|kinderwagen|tent)' },
  { url: '/accessoires/verlichting/', de: 'beleuchtung', name: 'Fietsverlichting', rel: '(fietsverlichting|verlichting|koplamp|achterlicht|fietslamp|fietslicht)', ex: '(motor|auto|helm|hoofdlamp|feest)' },
  { url: '/accessoires/zadels-sturen/', de: 'sattel-lenker', name: 'Zadels, sturen en grepen', rel: '(zadel|stuurgrepen|handvatten|fietsbel|zadelpen)', ex: '(motor|paard|tas|hoes|scooter)' },
  { url: '/accessoires/displays-elektronica/', de: 'gps-fahrradcomputer', name: 'Fietscomputers en GPS', rel: '(fietscomputer|gps fiets|fiets gps|snelheidsmeter fiets)', ex: '(auto|motor|horloge|hardlopen|golf|hond|boot)' },
  { url: '/accessoires/bidons-bidonhouders/', de: 'trinkflaschen-flaschenhalter', name: 'Bidons en bidonhouders', rel: '(bidon|bidonhouder|drinkfles fiets|bidons)', ex: '(auto|hond|baby|thermos|kamperen)' },
  { url: '/accessoires/pedalen/', de: 'pedale', name: 'Fietspedalen', rel: '(pedaal|pedalen|klikpedalen)', ex: '(auto|motor|scooter|trainer|prullenbak)' },
  { url: '/accessoires/pompen/', de: 'luftpumpen-inflatoren', name: 'Fietspompen', rel: '(fietspomp|voetpomp|handpomp|minipomp|bandenpomp|elektrische pomp)', ex: '(auto|motor|scooter|zwembad|voetbal)' },
  { url: '/accessoires/', de: null, name: 'Accessoires voor elektrische fietsen', rel: '(accessoire)', ex: '(motor|auto|scooter|keuken|telefoonhoes)' },
];
for (const a of ACC) {
  const rel = new RegExp(a.rel, 'i'), ex = new RegExp(a.ex, 'i'), bike = new RegExp(BIKE, 'i');
  const pool = bank.filter((r) => rel.test(r.keyword) && !ex.test(r.keyword) && bike.test(r.keyword) && !(GUARD.test(r.keyword) && !/helmet|lock|light|bell|trailer/.test(a.rel)) && !(cfg.RETAIL && cfg.RETAIL.test(r.keyword)) && !(cfg.JUNK && cfg.JUNK.test(r.keyword)) && !NOTSOLD.test(r.keyword) && !(a.url === '/accessoires/' && new RegExp(plan.brands, 'i').test(r.keyword)) && !used.has(nk(r.keyword)));
  const clean = pool.filter((r) => !/(tweedehands|gebruikt|review|test|vs|lease|gratis|huren)/i.test(r.keyword));
  const primary = clean.find((r) => r.intent === 'T') || clean.find((r) => r.intent === 'C') || clean[0] || null;
  if (primary) used.add(nk(primary.keyword));
  const sec = [], faq = [];
  for (const r of clean) { if (sec.length >= 5) break; if (!used.has(nk(r.keyword)) && (r.intent === 'T' || r.intent === 'C')) { sec.push(r); used.add(nk(r.keyword)); } }
  for (const r of clean) { if (faq.length >= 5) break; if (!used.has(nk(r.keyword))) { faq.push(r); used.add(nk(r.keyword)); } }
  const source = primary ? 'bank' : 'name';
  const prim = primary || { keyword: a.name.toLowerCase() + ' voor elektrische fietsen', intent: 'T', volume: 0, kd: null };
  entries.push({ display: primary ? display(primary.keyword, '') : a.name + ' voor elektrische fietsen', url: a.url, dePath: a.de ? '/zubehoer/' + a.de : '/zubehoer', name: a.name, type: 'accessory', source, primary: { ...prim, source }, secondary: sec, faq });
}
// ---- brands hub
{
  const rows = [];
  for (const r of bank) { if (/^(beste |top )?(elektrische fiets|e bike|ebike|e-bike|elektrische fietsen)(s)? merken$/.test(r.keyword) || /^(elektrische fiets|e bike|ebike|e-bike)(s)? merken$/.test(r.keyword) || /^merken (elektrische fietsen|e bikes?|ebikes?)$/.test(r.keyword) || /^fietsmerken$/.test(r.keyword)) { if (!used.has(nk(r.keyword))) rows.push(r); } }
  const primary = rows.find((r) => r.intent === 'C' || r.intent === 'T') || rows[0];
  if (primary) {
    const rest = rows.filter((r) => r !== primary);
    const sec = rest.filter((r) => r.intent === 'C' || r.intent === 'T').slice(0, 5);
    const faq = rest.filter((r) => !sec.includes(r)).slice(0, 5);
    entries.push({ display: display(primary.keyword, ''), url: '/merken/', dePath: '/marken', name: 'Merken', type: 'hub', source: 'bank', primary: { ...primary, source: 'bank' }, secondary: sec, faq });
  } else entries.push({ display: 'Merken elektrische fietsen', url: '/merken/', dePath: '/marken', name: 'Merken', type: 'hub', source: 'name', primary: { keyword: 'merken elektrische fietsen', intent: 'T', volume: 0, kd: null, source: 'name' }, secondary: [], faq: [] });
}
for (const e of entries) { const i = live.pages.findIndex((x) => x.url === e.url); if (i >= 0) live.pages[i] = e; else live.pages.push(e); }
fs.writeFileSync(`data/keywords/${lang}-live.json`, JSON.stringify(live, null, 1));
for (const e of entries) console.log(e.type.padEnd(9), e.url.padEnd(40), e.source.padEnd(5), '|', e.display, '|', e.primary.keyword, e.primary.volume + '/' + e.primary.intent, '| S', e.secondary.length, 'F', e.faq.length);
