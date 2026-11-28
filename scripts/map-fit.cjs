// STOCK-FIT REMAP (owner 2026-11-28): on the pages below, every stored keyword that does not fit the goods the page really sells (or names a brand the shop does not sell) is removed,
// and the freed slots are refilled from the REFRESHED bank: primary = highest-volume Transactional that fits, a Commercial one when it has 2x or more the volume or when no Transactional exists;
// 5 secondaries = next Transactional/Commercial; 5 FAQ = next fitting keywords of any intent. KD <= 28 (30 at volume 1,000+). A keyword that is the primary of another page is never used.
// usage: node scripts/map-fit.cjs [--dry]   (backups *.pre-fitmap, change log .image-work/map-fit-log.json)
const fs = require('fs');
const dry = process.argv.includes('--dry');
const root = 'C:/electric bikes europe/03-keywords/by-market/';
const pl = (l) => { const o = []; let s = '', q = false; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '"') { if (l[i + 1] === '"') { s += '"'; i++; } else q = false; } else s += c; } else if (c === '"') q = true; else if (c === ',') { o.push(s); s = ''; } else s += c; } o.push(s); return o; };
const nk = (x) => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').split(/[^a-z0-9äöüß]+/).filter(Boolean).sort().join(' ');
const OTHER = /(puky|fischer|isy|canyon|prophete|bmw|zuendapp|zündapp|jeep|telefunken|coboc|stevens|bh bikes|woom|decathlon|btwin|rose |poc|uvex|giro|lupine|busch|ortlieb|vaude|klickfix|reisenthel|uebler|übler|thule|hebie|eufab|trelock|kryptonite|alpina|evoc|kask|lazer|smith|mips|sidi|oakley|racktime|topeak|sqlab|ergon|schwalbe|continental|maxxis|mavic|sram|fox|rockshox|tchibo|lidl|aldi|ebay|amazon|testsieger|test|gebraucht|kinderfahrrad|rennrad|road bike|mtb|fullface|full face|downhill|bmx|motorrad)/i;
// per page: lg, bank dir, file, page url (as stored in the file), fit regex (goods the page sells), no regex (goods it does not sell), minimum volume
const CFG = [
  { lg: 'de', url: '/zubehoer/helme/', fit: /helm/, no: /(abus|rennr(a|ä)d|kinder|mtb|fullface|visier|ski|motorrad|test)/, floor: 100 },
  { lg: 'de', url: '/zubehoer/gepaecktraeger-anhaenger/', fit: /(gepäckträger|gepaeck|kindersitz)/, no: /(anhänger|anhaenger|fahrradträger|heckträger|dachträger|kupplung|auto)/, floor: 100 },
  { lg: 'de', url: '/zubehoer/taschen-koerbe/', fit: /(tasche|packtasche|satteltasche|hüfttasche|rucksack)/, no: /(korb|körbe|lenkertasche|kinder)/, floor: 100 },
  { lg: 'de', url: '/zubehoer/beleuchtung/', fit: /(licht|lampe|beleucht|scheinwerfer|rücklicht)/, no: /(rennrad|blinkend|dynamo)/, floor: 100 },
  { lg: 'de', url: '/zubehoer/schutzbleche-staender/', fit: /(ständer|staender|schutzblech|seitenständer)/, no: /(eufab|kinder|wohnwagen|boden|wand|decke|doppel|mehrfach|stütz)/, floor: 100 },
  { lg: 'de', url: '/zubehoer/schloesser/', fit: /(schloss|schlösser)/, no: /(trelock|kinder|airbus)/, floor: 100 },
  { lg: 'de', url: '/zubehoer/sattel-lenker/', fit: /klingel/, no: /(kinder|elektrisch)/, floor: 100 },
  { lg: 'de', url: '/zubehoer/trinkflaschen-flaschenhalter/', fit: /(flasche|flaschenhalter|trinkflasche)/, no: /(kinder|thermo)/, floor: 100 },
  { lg: 'de', url: '/zubehoer/pedale/', fit: /pedal/, no: /(rennr(a|ä)d|spd|shimano)/, floor: 100 },
  { lg: 'de', url: '/zubehoer/luftpumpen-inflatoren/', fit: /(pumpe|inflator|luftpumpe)/, no: /(stand|kinder|akku)/, floor: 100 },
  { lg: 'de', url: '/zubehoer/werkzeug-pflege/', fit: /(werkzeug|multitool|flickzeug|reparatur|wachs|öl|schmier|reinig|pflege|lube)/, no: /(pumpe|inflator|kinder)/, floor: 100 },
  { lg: 'de', url: '/zubehoer/handyhalter/', fit: /(handyhalter|handyhalterung|smartphone)/, no: /(auto|kfz|motorrad)/, floor: 100 },
  { lg: 'de', url: '/zubehoer/', fit: /zubehör/, no: /(thule|träger|kinder)/, floor: 100 },
  { lg: 'fr', url: '/accessoires/sacoches-paniers/', fit: /(sacoche|sac )/, no: /(panier|enfant)/, floor: 10 },
  { lg: 'fr', url: '/accessoires/porte-bagages/', fit: /(porte[- ]?bagage|siège enfant|siege enfant)/, no: /(remorque|voiture|attelage)/, floor: 10 },
  { lg: 'fr', url: '/accessoires/selles-guidons/', fit: /(sonnette|avertisseur|klaxon)/, no: /(selle|poignée|poignee|enfant)/, floor: 10 },
  { lg: 'en', url: '/accessories/bags-baskets/', fit: /(bag|pannier|rucksack)/, no: /(basket|kids)/, floor: 50 },
  { lg: 'en', url: '/accessories/racks-trailers/', fit: /(rack|carrier|child seat|baby seat)/, no: /(trailer|car |hitch|roof|tow)/, floor: 50 },
  { lg: 'en', url: '/accessories/saddles-handlebars/', fit: /bell/, no: /(saddle|grip|kids)/, floor: 50 },
  { lg: 'en', url: '/accessories/helmets/', fit: /helmet/, no: /(road|kids|mtb|full face|mips|ski|motorcycle|female|male|women|womens|mens|ladies|girls|boys)/, floor: 50 }
];

// WHITELIST (owner 2026-11-28): every word of a keyword must be a generic product/modifier word, contain the page's own product stem, or be a word of a product the shop sells in this group.
const GROUP = { '/zubehoer/helme/': 'helme', '/zubehoer/gepaecktraeger-anhaenger/': 'gepaecktraeger-anhaenger', '/zubehoer/taschen-koerbe/': 'taschen-koerbe', '/zubehoer/beleuchtung/': 'beleuchtung', '/zubehoer/schutzbleche-staender/': 'schutzbleche-staender', '/zubehoer/schloesser/': 'schloesser', '/zubehoer/sattel-lenker/': 'sattel-lenker', '/zubehoer/trinkflaschen-flaschenhalter/': 'trinkflaschen-flaschenhalter', '/zubehoer/pedale/': 'pedale', '/zubehoer/luftpumpen-inflatoren/': 'luftpumpen-inflatoren', '/zubehoer/werkzeug-pflege/': 'werkzeug-pflege', '/zubehoer/handyhalter/': 'handyhalter', '/zubehoer/': 'werkzeug-pflege', '/accessoires/sacoches-paniers/': 'taschen-koerbe', '/accessoires/porte-bagages/': 'gepaecktraeger-anhaenger', '/accessoires/selles-guidons/': 'sattel-lenker', '/accessories/bags-baskets/': 'taschen-koerbe', '/accessories/racks-trailers/': 'gepaecktraeger-anhaenger', '/accessories/saddles-handlebars/': 'sattel-lenker', '/accessories/helmets/': 'helme' };
const prodTokens = {};
for (const f of fs.readdirSync('lib').filter((x) => /^catalog-.*.ts$/.test(x))) { const t = fs.readFileSync('lib/' + f, 'utf8'); const i = t.indexOf('= ['); if (i < 0) continue; let arr; try { arr = JSON.parse(t.slice(i + 2, t.lastIndexOf(']') + 1)); } catch { continue; } for (const p of arr) if (p.category === 'Zubehör' && p.accessory) { const set = (prodTokens[p.accessory] = prodTokens[p.accessory] || new Set()); (p.brand + ' ' + p.name).toLowerCase().split(/[^a-zäöüß0-9]+/).filter((w) => w.length > 2).forEach((w) => set.add(w)); } }
const GENERIC = {
  de: 'fahrrad fahrräder fahrrads rad räder e bike bikes ebike ebikes pedelec elektro elektrisch elektrische elektrischer für fuer mit und ohne set led usb klein kleine kleiner groß große beste bester besten günstig günstige günstiger preis kaufen online shop laut leise vorne hinten vorderer hinterer rahmen damen herren universal wasserdicht faltbar falt mini stark lange kurz alarm code zahlen kette ketten gepäck am an auf in im zum zur der die das den von vom nach akku batterie solar usb-c city trekking gravel cargo lasten pannen schnell tubeless schnellspanner halterung halter'.split(' '),
  fr: 'vélo velo vélos velos électrique electrique électriques pour avec et sans de du des la le les en à a pas cher prix acheter achat meilleur meilleure petit petite grand grande kit set led usb avant arrière arriere homme femme enfant universel étanche etanche pliable porte vtt route ville gravel cargo'.split(' '),
  en: 'bike bikes bicycle bicycles cycle cycles ebike e electric for with and without set led usb small large best cheap cheaper price buy online shop loud front rear mens womens women men uk universal waterproof folding mini pannier panniers luggage child baby'.split(' ')
};
const STEM = { '/zubehoer/helme/': ['helm'], '/zubehoer/gepaecktraeger-anhaenger/': ['träger', 'traeger', 'kindersitz'], '/zubehoer/taschen-koerbe/': ['tasche', 'rucksack'], '/zubehoer/beleuchtung/': ['licht', 'lampe', 'leucht', 'scheinwerfer'], '/zubehoer/schutzbleche-staender/': ['ständer', 'staender', 'schutzblech'], '/zubehoer/schloesser/': ['schloss', 'schlösser', 'schloesser'], '/zubehoer/sattel-lenker/': ['klingel'], '/zubehoer/trinkflaschen-flaschenhalter/': ['flasche'], '/zubehoer/pedale/': ['pedal'], '/zubehoer/luftpumpen-inflatoren/': ['pump', 'inflator'], '/zubehoer/werkzeug-pflege/': ['werkzeug', 'multitool', 'flickzeug', 'reparatur', 'wachs', 'öl', 'schmier', 'reinig', 'pflege'], '/zubehoer/handyhalter/': ['handy', 'smartphone', 'halter'], '/zubehoer/': ['zubehör'], '/accessoires/sacoches-paniers/': ['sacoche', 'sac'], '/accessoires/porte-bagages/': ['bagage', 'siège', 'siege'], '/accessoires/selles-guidons/': ['sonnette'], '/accessories/bags-baskets/': ['bag', 'pannier', 'rucksack'], '/accessories/racks-trailers/': ['rack', 'carrier', 'seat'], '/accessories/saddles-handlebars/': ['bell'], '/accessories/helmets/': ['helmet'] };
const vocabOK = (lg, kw, cfg) => {
  const stems = STEM[cfg.url] || []; const own = prodTokens[GROUP[cfg.url]] || new Set(); const gen = new Set(GENERIC[lg]);
  return kw.toLowerCase().normalize('NFC').split(/[^a-zäöüßéèêàçôûîœ0-9]+/).filter(Boolean).every((w) => /^d+$/.test(w) || gen.has(w) || stems.some((st) => w.includes(st)) || own.has(w));
};
const FILE = { de: ['data/keywords/de.json', 'de', 'de_master_merged.csv'], fr: ['data/keywords/fr-live.json', 'fr', 'fr_master_merged.csv'], en: ['data/keywords/en-live.json', 'uk', 'uk_master_merged.csv'] };
const IT = (x) => (/Transactional/.test(x) ? 'T' : /Commercial/.test(x) ? 'C' : /Navigational/.test(x) ? 'N' : /Informational/.test(x) ? 'I' : '-');
const kdOk = (v, kd) => kd == null || kd <= (v >= 1000 ? 30 : 28);
const log = [];
for (const lg of ['de', 'fr', 'en']) {
  const [pf, bank, csv] = FILE[lg];
  const J = JSON.parse(fs.readFileSync(pf, 'utf8')); const pages = Array.isArray(J.pages) ? J.pages : Object.values(J.pages);
  const ref = new Set(JSON.parse(fs.readFileSync(root + bank + '/' + bank + '_refreshed_keys.json', 'utf8')));
  const rows = [];
  for (const l of fs.readFileSync(root + bank + '/' + csv, 'utf8').split(/\r?\n/).slice(1)) { if (!l) continue; const p = pl(l); const k = p[0].toLowerCase(); if (!ref.has(k)) continue; rows.push({ keyword: k, intent: IT(p[1]), volume: +p[2] || 0, kd: p[3] === '' ? null : +p[3] }); }
  const primaries = new Set(pages.map((p) => p.primary && nk(p.primary.keyword)).filter(Boolean));
  const PF = { de: 'data/keywords/products.json', fr: 'data/keywords/fr-products.json', en: 'data/keywords/en-products.json' };
  const prodPrimary = new Set(), prodAny = new Set();
  for (const e of Object.values(JSON.parse(fs.readFileSync(PF[lg], 'utf8')).products)) { if (e.primary && e.primary.keyword) { prodPrimary.add(nk(e.primary.keyword)); prodAny.add(nk(e.primary.keyword)); } for (const k of [...(e.secondary || []), ...(e.faq || [])]) if (k && k.keyword) prodAny.add(nk(k.keyword)); }
  const fresh = new Map(rows.map((r) => [r.keyword, r]));
  const upd = (k) => { if (!k) return k; const f = fresh.get(k.keyword.toLowerCase()); return f ? { keyword: k.keyword, volume: f.volume, kd: f.kd, intent: f.intent } : k; };
  const owner = new Map(); for (const pg of pages) for (const k of [pg.primary, ...(pg.secondary || []), ...(pg.faq || [])]) if (k && k.keyword) { const key = nk(k.keyword); (owner.get(key) || owner.set(key, new Set()).get(key)).add(pg.url); }
  for (const cfg of CFG.filter((c) => c.lg === lg)) {
    const p = pages.find((x) => x.url === cfg.url); if (!p) { console.log('page missing', lg, cfg.url); continue; }
    const COMPARE = /(beste|bester|besten|testsieger|vergleich|meilleur|meilleure|best|top|ranking)/i;
    const fits = (k) => !COMPARE.test(k.toLowerCase()) && cfg.fit.test(k.toLowerCase()) && !cfg.no.test(k.toLowerCase()) && !OTHER.test(k.toLowerCase()) && vocabOK(lg, k, cfg);
    const keep = (k) => k && k.keyword && fits(k.keyword) && k.volume >= 1;
    const before = { primary: p.primary && p.primary.keyword, sec: (p.secondary || []).map((k) => k.keyword), faq: (p.faq || []).map((k) => k.keyword) };
    const keepP = (k) => keep(k) && !prodPrimary.has(nk(k.keyword)); const keepS = (k) => keep(k) && !prodPrimary.has(nk(k.keyword));
    let pri = keepP(p.primary) ? upd(p.primary) : null; let sec = (p.secondary || []).filter(keepS).map(upd); let faq = (p.faq || []).filter(keepS).map(upd);
    const used = new Set([pri, ...sec, ...faq].filter(Boolean).map((k) => nk(k.keyword)));
    const pool = rows.filter((r) => fits(r.keyword) && r.volume >= cfg.floor && kdOk(r.volume, r.kd) && !used.has(nk(r.keyword)) && ![...(owner.get(nk(r.keyword)) || [])].some((u) => u !== cfg.url) && !prodPrimary.has(nk(r.keyword))).sort((a, b) => b.volume - a.volume);
    const tc = pool.filter((r) => r.intent === 'T' || r.intent === 'C'); const T = tc.filter((r) => r.intent === 'T'), C = tc.filter((r) => r.intent === 'C');
    const all = [pri && { ...pri }, ...sec, ...tc.map((r) => ({ keyword: r.keyword, volume: r.volume, kd: r.kd, intent: r.intent }))].filter(Boolean);
    // choose the primary among (kept primary + kept secondaries + pool): highest T, a C with 2x or more replaces it
    const cand = [...(pri ? [pri] : []), ...sec, ...faq, ...tc.map((r) => ({ keyword: r.keyword, volume: r.volume, kd: r.kd, intent: r.intent }))].filter((k) => (k.intent === 'T' || k.intent === 'C') && kdOk(k.volume, k.kd) && !prodPrimary.has(nk(k.keyword)));
    const bT = cand.filter((k) => k.intent === 'T').sort((a, b) => b.volume - a.volume)[0], bC = cand.filter((k) => k.intent === 'C').sort((a, b) => b.volume - a.volume)[0];
    const okP = (k) => k && !prodPrimary.has(nk(k.keyword)); const bTp = cand.filter((k) => k.intent === 'T' && okP(k)).sort((a, b) => b.volume - a.volume)[0], bCp = cand.filter((k) => k.intent === 'C' && okP(k)).sort((a, b) => b.volume - a.volume)[0];
    let newPri = bTp || bCp; if (bTp && bCp && bCp.volume >= 2 * bTp.volume) newPri = bCp;
    if (!newPri) { console.log('NO FITTING T/C KEYWORD for', lg, cfg.url, '(kept as is)'); continue; }
    const rest = cand.filter((k) => nk(k.keyword) !== nk(newPri.keyword)).sort((a, b) => b.volume - a.volume);
    const seen = new Set([nk(newPri.keyword)]); const newSec = [];
    for (const k of rest) { if (newSec.length >= 5) break; if (seen.has(nk(k.keyword))) continue; seen.add(nk(k.keyword)); newSec.push({ keyword: k.keyword, volume: k.volume, kd: k.kd, intent: k.intent }); }
    const faqPool = [...faq, ...pool.filter((r) => !(r.intent === 'T' || r.intent === 'C') || true).map((r) => ({ keyword: r.keyword, volume: r.volume, kd: r.kd, intent: r.intent }))].sort((a, b) => b.volume - a.volume);
    const newFaq = []; for (const k of faqPool) { if (newFaq.length >= 5) break; if (seen.has(nk(k.keyword))) continue; seen.add(nk(k.keyword)); newFaq.push({ keyword: k.keyword, volume: k.volume, kd: k.kd, intent: k.intent }); }
    const entry = { lg, url: cfg.url, before, after: { primary: `${newPri.keyword} ${newPri.intent} ${newPri.volume} KD${newPri.kd}`, sec: newSec.map((k) => `${k.keyword} ${k.intent}${k.volume}`), faq: newFaq.map((k) => `${k.keyword} ${k.intent || '-'}${k.volume}`) } };
    log.push(entry);
    console.log(`\n${lg} ${cfg.url}\n  was: ${before.primary} | sec ${before.sec.length}\n  PRIMARY ${entry.after.primary}\n  sec(${newSec.length}) ${entry.after.sec.join(' ; ')}\n  faq(${newFaq.length}) ${entry.after.faq.join(' ; ')}`);
    if (!dry) { p.primary = { keyword: newPri.keyword, volume: newPri.volume, kd: newPri.kd, intent: newPri.intent, source: 'bank' }; p.secondary = newSec; p.faq = newFaq; if (p.display !== undefined) p.display = newPri.keyword.charAt(0).toUpperCase() + newPri.keyword.slice(1); }
  }
  if (!dry) {
    fs.copyFileSync(pf, pf + '.pre-fitmap'); fs.writeFileSync(pf, JSON.stringify(J, null, 1));
    // a keyword that is now a page primary must not stay on any product (one keyword = one primary URL): dropped from the product's secondary / FAQ
    const prim = new Set(pages.map((p) => p.primary && nk(p.primary.keyword)).filter(Boolean)); const PJ = JSON.parse(fs.readFileSync(PF[lg], 'utf8')); let dropped = 0, touched = 0;
    for (const e of Object.values(PJ.products)) { let t = false; for (const r of ['secondary', 'faq']) { const before = (e[r] || []).length; e[r] = (e[r] || []).filter((k) => !(k && prim.has(nk(k.keyword)))); if (e[r].length !== before) { dropped += before - e[r].length; t = true; } } if (t) touched++; }
    if (dropped) { fs.copyFileSync(PF[lg], PF[lg] + '.pre-fitmap'); fs.writeFileSync(PF[lg], JSON.stringify(PJ, null, 1)); }
    console.log(lg, 'products touched', touched, '| keywords dropped from products (now page primaries)', dropped);
  }
}
if (!dry) fs.writeFileSync('.image-work/map-fit-log.json', JSON.stringify(log, null, 1));
console.log(dry ? '\ndry run, nothing written' : '\nwritten; backups .pre-fitmap');
