// Add-only fill of home, hub, category, brand, family and accessory pages that store fewer than five secondaries (DE, EN, FR).
// Source: REFRESHED bank rows only, Transactional or Commercial, KD <= 28 (<= 30 at volume >= 1000), volume >= 10.
// Never a MAIN keyword of any URL, never a keyword another non-product page already stores. A page keyword may also be a shared product secondary (brand and category head terms).
// STRICT TOKEN WHITELIST per page: every word must belong to the page's own brand / family / category / accessory type or be a plain buying word.
// Needs the gate result of the last run (.image-work/gate-results.json) for the list of short pages. usage: node scripts/_pages-fill.cjs [--dry]
const fs = require('fs');
const dry = process.argv.includes('--dry');
const root = 'C:/electric bikes europe';
const pl = (l) => { const o = []; let f = '', q = false; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '"') { if (l[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; } else if (c === '"') q = true; else if (c === ',') { o.push(f); f = ''; } else f += c; } o.push(f); return o; };
const IT = (x) => (/Transactional/.test(x) ? 'T' : /Commercial/.test(x) ? 'C' : '-');
const norm = (s) => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, ' ');
const toks = (s) => norm(s).split(/[^a-z0-9]+/).filter(Boolean);
const nk = (s) => toks(s).sort().join(' ');
const W = (s) => norm(s).split(/\s+/).filter(Boolean);
const J = (f) => JSON.parse(fs.readFileSync('data/keywords/' + f + '.json', 'utf8'));

const L = {
  de: {
    bank: 'de', live: 'de', prods: 'products',
    generic: 'e bike bikes ebike ebikes fahrrad fahrräder rad räder elektro elektrofahrrad elektrofahrräder pedelec pedelecs kaufen online shop preis preise bestellen mit und für von der die das ein',
    bad: /(gebraucht|test|erfahrung|händler|haendler|leasing|mieten|ersatzteil|reparatur|ebay|amazon|decathlon|lidl|aldi|outlet|angebot|gutschein|rabatt|günstig|guenstig|billig|reduziert|sale|anleitung|gratis|kostenlos|nachrüst|umbau|versicherung|führerschein|kennzeichen|motorrad|roller|quad|auto|20(19|2[0-5]))/,
    cat: { 'E-MTB': 'mountainbike mtb emtb mountain', 'E-Trekking': 'trekking trekkingrad touren', 'E-City': 'city citybike cityrad stadt', 'Cargo-E-Bike': 'cargo lastenrad lastenfahrrad lasten', 'Falt-E-Bike': 'falt faltrad klapprad klapp klappbar faltbar faltbares', 'E-Gravel': 'gravel gravelbike rennrad', 'E-Kinder': 'kinder jugend', 'Speed-Pedelec': 'speed s 45 km h kmh schnell' },
    acc: { schloesser: 'schloss fahrradschloss faltschloss kettenschloss bügelschloss', helme: 'helm fahrradhelm helme fahrradhelme', 'taschen-koerbe': 'tasche taschen fahrradtasche satteltasche gepäcktasche', 'gepaecktraeger-anhaenger': 'gepäckträger fahrradgepäckträger', 'schutzbleche-staender': 'schutzblech schutzbleche ständer fahrradständer', handyhalter: 'handyhalter handyhalterung smartphone handy halter halterung', 'werkzeug-pflege': 'werkzeug fahrradwerkzeug flickzeug multitool reiniger fahrradreiniger pflege kettenöl kettenreiniger', 'regenschutz-bekleidung': 'regenjacke regenhose regenponcho regencape regenkleidung', beleuchtung: 'licht fahrradlicht beleuchtung fahrradbeleuchtung lampe fahrradlampe', 'sattel-lenker': 'klingel fahrradklingel glocke fahrradglocke', 'gps-fahrradcomputer': 'fahrradcomputer gps navi fahrradnavi tacho', 'trinkflaschen-flaschenhalter': 'trinkflasche fahrradtrinkflasche flaschenhalter fahrrad', pedale: 'pedale pedal fahrradpedale klickpedale', 'luftpumpen-inflatoren': 'luftpumpe fahrradpumpe pumpe standpumpe minipumpe kompressor' },
    extra: 'damen herren tiefeinsteiger',
    hubAcc: 'zubehör fahrradzubehör',
  },
  en: {
    bank: 'uk', live: 'en-live', prods: 'en-products',
    generic: 'bike bikes e ebike ebikes electric bicycle bicycles cycle cycles for sale price prices buy uk online shop pedelec pedelecs the a with and of',
    bad: /(used|second hand|review|manual|near me|amazon|halfords|argos|tesco|decathlon|asda|currys|smyths|cheap|deal|discount|offer|motorcycle|motorbike|scooter|quad|\bcar\b|jobs|finance|hire|rental|repair|insurance|20(19|2[0-5]))/,
    cat: { 'E-MTB': 'mountain mtb emtb', 'E-Trekking': 'trekking touring', 'E-City': 'city commuter urban commuting', 'Cargo-E-Bike': 'cargo', 'Falt-E-Bike': 'folding foldable fold', 'E-Gravel': 'gravel', 'E-Kinder': 'kids kid children childs child junior', 'Speed-Pedelec': 'speed 45 km h mph fast' },
    acc: { schloesser: 'lock locks bicycle', helme: 'helmet helmets', 'taschen-koerbe': 'bag bags pannier panniers saddle', 'gepaecktraeger-anhaenger': 'rack racks carrier pannier rear front', 'schutzbleche-staender': 'mudguard mudguards fender kickstand stand', handyhalter: 'phone mobile holder mount', 'werkzeug-pflege': 'tool tools repair kit multitool cleaner cleaning lube lubricant degreaser chain', 'regenschutz-bekleidung': 'rain jacket trousers poncho waterproof cape cycling', beleuchtung: 'light lights lamp', 'sattel-lenker': 'bell bells', 'gps-fahrradcomputer': 'computer computers gps cycling', 'trinkflaschen-flaschenhalter': 'bottle bottles water cage cages holder', pedale: 'pedal pedals clipless flat', 'luftpumpen-inflatoren': 'pump pumps track mini inflator electric air tyre' },
    extra: 'ladies womens mens men women',
    hubAcc: 'accessories accessory',
  },
  fr: {
    bank: 'fr', live: 'fr-live', prods: 'fr-products',
    generic: 'bike bikes e ebike velo velos electrique electriques vae assistance prix acheter achat vente boutique en ligne pour de du des d la le les un une a avec',
    bad: /(occasion|avis|test|notice|leboncoin|decathlon|leclerc|carrefour|amazon|intersport|norauto|cdiscount|pas cher|promo|solde|destockage|moto|scooter|trottinette|voiture|location|reparat|assurance|aide|subvention|magasin|pres de|20(19|2[0-5]))/,
    cat: { 'E-MTB': 'vtt montagne', 'E-Trekking': 'trekking randonnee vtc voyage', 'E-City': 'ville urbain citadin vtc', 'Cargo-E-Bike': 'cargo biporteur triporteur longtail familial', 'Falt-E-Bike': 'pliant pliable pliants', 'E-Gravel': 'gravel route course', 'E-Kinder': 'enfant enfants junior ado', 'Speed-Pedelec': 'speed speedbike 45 km h kmh rapide pedelec' },
    acc: { schloesser: 'antivol antivols cadenas', helme: 'casque casques', 'taschen-koerbe': 'sacoche sacoches sac bagages selle', 'gepaecktraeger-anhaenger': 'porte bagages bagage arriere avant', 'schutzbleche-staender': 'garde boue bequille', handyhalter: 'support telephone smartphone portable guidon', 'werkzeug-pflege': 'outil outils kit reparation multi nettoyant lubrifiant huile degraissant entretien chaine', 'regenschutz-bekleidung': 'veste pantalon poncho cape pluie impermeable cycliste', beleuchtung: 'eclairage lumiere phare feu lampe', 'sattel-lenker': 'sonnette sonnettes', 'gps-fahrradcomputer': 'compteur gps ordinateur', 'trinkflaschen-flaschenhalter': 'bidon bidons gourde gourdes porte', pedale: 'pedale pedales automatiques plates', 'luftpumpen-inflatoren': 'pompe pompes gonfleur pied electrique mini' },
    extra: 'femme homme',
    hubAcc: 'accessoire accessoires',
  },
};

const mapped = fs.readFileSync('lib/mapped-pages.ts', 'utf8');
const defs = {};
for (const m of mapped.matchAll(/\{ path: '([^']+)', type: '(\w+)'([^}]*)\}/g)) { const o = { path: m[1], type: m[2] }; for (const x of m[3].matchAll(/(category|brand|accessory|filter): '([^']+)'/g)) o[x[1]] = x[2]; defs[o.path] = o; }
const gate = require('../.image-work/gate-results.json');
const short = gate.results.filter((x) => !x.ok && x.type !== 'product' && x.rule.startsWith('M6 ')).map((x) => x.url);

const prodsDe = Object.values(J('products').products);
const allBrands = [...new Set(prodsDe.map((p) => p.brand))].filter(Boolean);
const brandSlug = (b) => norm(b).trim().replace(/[^a-z0-9]+/g, '-').replace(/-+$/, '');
const fam = J('families');
const log = [], added = [];

for (const [lang, c] of Object.entries(L)) {
  const live = J(c.live);
  const prods = J(c.prods).products;
  const REF = new Set(JSON.parse(fs.readFileSync(root + '/03-keywords/by-market/' + c.bank + '/' + c.bank + '_refreshed_keys.json', 'utf8')));
  const bank = [];
  for (const l of fs.readFileSync(root + '/03-keywords/by-market/' + c.bank + '/' + c.bank + '_master_merged.csv', 'utf8').split(/\r?\n/).slice(1)) {
    if (!l) continue; const p = pl(l); const k = p[0].toLowerCase(); if (!REF.has(k)) continue;
    const kd = p[3] === '' ? null : +p[3]; const v = +p[2] || 0; const i = IT(p[1]);
    if (kd === null || i === '-' || v < 10 || kd > (v >= 1000 ? 30 : 28) || c.bad.test(k) || c.bad.test(norm(k))) continue;
    bank.push({ keyword: k, intent: i, volume: v, kd, t: toks(k) });
  }
  bank.sort((a, b) => (a.intent === b.intent ? b.volume - a.volume : a.intent === 'T' ? -1 : 1));
  const pages = [];
  for (const p of live.pages) { const path = (lang === 'de' ? p.url : '/' + lang + p.url).replace(/(.)\/$/, '$1'); pages.push({ path, e: p, dePath: ((lang === 'de' ? p.url : p.dePath) || '').replace(/(.)\/$/, '$1') }); }
  if (lang === 'de') for (const f of fam.families) pages.push({ path: f.path, e: f, dePath: f.path, family: f });
  const used = new Set();
  for (const p of pages) for (const k of [p.e.primary, ...(p.e.secondary || []), ...(p.e.faq || [])]) if (k && !k.heldNowBy) used.add(nk(k.keyword));
  for (const e of Object.values(prods)) used.add(nk(e.primary.keyword));
  const productUse = new Set(); for (const e of Object.values(prods)) for (const k of [...(e.secondary || []), ...(e.faq || [])]) productUse.add(nk(k.keyword));
  const generic = new Set(W(c.generic));
  const allCat = new Set(Object.values(c.cat).flatMap(W));
  const brandToks = new Map(allBrands.map((b) => [b, toks(b).filter((t) => !['and', 'und', 'e', 'motor'].includes(t))]));
  const anyBrand = new Set([...brandToks.values()].flat());
  const bikeWord = lang === 'de' ? /^(ebike|ebikes|e|elektro|elektrofahrrad|elektrofahrrader|pedelec|pedelecs|emtb|lastenrad|lastenfahrrad|faltrad|klapprad|mtb|mountainbike|citybike|gravelbike|trekkingrad|cityrad|bike|bikes|fahrrad|rad)$/ : lang === 'fr' ? /^(velo|velos|vae|vtt|vtc|ebike|bike|biporteur|triporteur|speedbike|gravel)$/ : /^(bike|bikes|ebike|ebikes|bicycle|bicycles|cycle|cycles|emtb|pedelec|pedelecs)$/;
  const electric = lang === 'de' ? /(^| )(e|ebike|ebikes|elektro\w*|pedelecs?|emtb)( |$)/ : lang === 'fr' ? /(^| )(electriques?|vae|e|ebike)( |$)/ : /(^| )(electric|e|ebikes?|emtb|pedelecs?)( |$)/;
  for (const path of short.filter((u) => (lang === 'de' ? !/^\/(en|fr)\//.test(u) : u.startsWith('/' + lang + '/')))) {
    const p = pages.find((x) => x.path === (path.replace(/(.)\/$/, '$1')));
    if (!p) { log.push(lang + ' ' + path + ' NOT FOUND'); continue; }
    const d = defs[p.dePath] || (p.family ? { type: 'family', brand: p.family.brand } : p.dePath === '/' || path === '/' ? { type: 'home' } : {});
    let test;
    if (d.type === 'family') {
      const bt = brandToks.get(d.brand) || toks(d.brand); const model = toks(p.e.name).filter((t) => !bt.includes(t));
      const cats = new Set(prodsDe.filter((x) => x.brand === d.brand && new RegExp(p.family.match).test(x.name)).map((x) => x.category));
      const cw = new Set([...cats].flatMap((k) => W(c.cat[k] || '')));
      test = (b) => bt.every((t) => b.t.includes(t)) && model.every((t) => b.t.includes(t)) && b.t.every((t) => bt.includes(t) || model.includes(t) || generic.has(t) || cw.has(t));
    } else if (d.type === 'brand' || d.brand || p.e.type === 'brand' || String(p.dePath).startsWith('/marken/')) {
      const name = d.brand || allBrands.find((b) => p.dePath.endsWith('/' + brandSlug(b))) || p.e.name;
      const bt = brandToks.get(name) || toks(name);
      const cats = new Set(prodsDe.filter((x) => x.brand === name).map((x) => x.category));
      const motor = /bosch|yamaha|shimano/i.test(name);
      const cw = new Set([...cats].flatMap((k) => W(c.cat[k] || '')));
      const mw = new Set(motor ? W('motor mittelmotor antrieb motors moteur moteurs') : []);
      test = (b) => bt.every((t) => b.t.includes(t)) && b.t.every((t) => bt.includes(t) || generic.has(t) || cw.has(t) || mw.has(t)) && (b.t.some((t) => bikeWord.test(t) || mw.has(t))) && electric.test(norm(b.keyword));
    } else if (d.accessory) {
      const aw = new Set(W(c.acc[d.accessory] || ''));
      const own = prodsDe.filter((x) => x.category === 'Zubehör');
      const g = new Set([...generic].filter((t) => !/^(e|ebikes?|elektro\w*|pedelecs?|electric|electriques?|vae)$/.test(t)));
      const core = lang === 'en' ? { 'taschen-koerbe': /bag|pannier/, 'gepaecktraeger-anhaenger': /rack|carrier/, handyhalter: /holder|mount/, 'werkzeug-pflege': /tool|repair|clean|lube|lubricant|degreaser/, beleuchtung: /light|lamp/, 'trinkflaschen-flaschenhalter': /bottle|cage/, 'luftpumpen-inflatoren': /pump|inflator/, 'regenschutz-bekleidung': /rain|waterproof|poncho|cape/, 'gps-fahrradcomputer': /computer|gps/ }[d.accessory] : lang === 'fr' ? { 'taschen-koerbe': /sacoche|sac/, 'gepaecktraeger-anhaenger': /bagage/, handyhalter: /support/, 'werkzeug-pflege': /outil|reparation|nettoyant|lubrifiant|degraissant|huile/, beleuchtung: /eclairage|lumiere|phare|feu|lampe/, 'trinkflaschen-flaschenhalter': /bidon|gourde/, 'luftpumpen-inflatoren': /pompe|gonfleur/, 'regenschutz-bekleidung': /pluie|impermeable|poncho/, 'gps-fahrradcomputer': /compteur|gps/ }[d.accessory] : null;
      const bikeCtx = lang === 'de' ? /fahrrad|e bike|ebike|\brad\b|\bbike/ : lang === 'fr' ? /velo|vtt|cycliste|vae/ : /bike|bicycle|cycl/;
      const hasCore = (k) => (core ? core.test(norm(k)) : [...aw].some((t) => norm(k).split(/[^a-z0-9]+/).includes(t)));
      test = (b) => hasCore(b.keyword) && b.t.every((t) => aw.has(t) || g.has(t) || /^(e|ebike|electric|electrique|velo|bike|bicycle|cycle|cycling)$/.test(t)) && (bikeCtx.test(norm(b.keyword)) || (lang === 'de' && b.t.some((t) => t.startsWith('fahrrad')))) && own.length > 0;
    } else if (/^\/zubehoer$/.test(p.dePath)) {
      const hw = new Set(W(c.hubAcc));
      test = (b) => b.t.some((t) => hw.has(t)) && b.t.every((t) => hw.has(t) || generic.has(t));
    } else if (d.category) {
      const cw = new Set(W(c.cat[d.category]));
      const ex = new Set(/E-(MTB|Trekking|City)/.test(d.category) ? W(c.extra) : []);
      test = (b) => b.t.some((t) => cw.has(t)) && b.t.every((t) => cw.has(t) || generic.has(t) || ex.has(t)) && (electric.test(norm(b.keyword)) || d.category === 'Speed-Pedelec') && !b.t.some((t) => anyBrand.has(t) && !cw.has(t));
    } else if (d.type === 'home' || p.dePath === '/e-bikes') {
      test = (b) => b.t.every((t) => generic.has(t)) && electric.test(norm(b.keyword)) && b.t.some((t) => bikeWord.test(t) && !/^e$/.test(t));
    } else { log.push(lang + ' ' + path + ' no rule (' + p.dePath + ')'); continue; }
    const have = p.e.secondary || [];
    const mine = new Set([p.e.primary, ...have, ...(p.e.faq || [])].filter(Boolean).map((k) => nk(k.keyword)));
    const cand = bank.filter((b) => test(b) && !used.has(nk(b.keyword)) && !mine.has(nk(b.keyword)));
    if (process.env.WHY && process.env.WHY.split(',').includes(path)) { const core = p.dePath.split('/').pop().split('-')[0]; console.log('WHY', path, 'passing', bank.filter(test).length, 'taken', bank.filter(test).filter((b) => used.has(nk(b.keyword))).length, '| near:', bank.filter((b) => !test(b) && !used.has(nk(b.keyword)) && new RegExp(process.env.NEAR).test(norm(b.keyword))).sort((x, y) => y.volume - x.volume).slice(0, 40).map((b) => b.keyword + ' ' + b.volume).join('; ')); }
    // keywords nobody stores come first, shared product secondaries after
    cand.sort((a, b) => Number(productUse.has(nk(a.keyword))) - Number(productUse.has(nk(b.keyword))));
    const add = [];
    for (const b of cand) { if (have.length + add.length >= 5) break; const k = nk(b.keyword); if (used.has(k)) continue; used.add(k); add.push({ keyword: b.keyword, intent: b.intent, volume: b.volume, kd: b.kd, shared: productUse.has(k) }); }
    p.e.secondary = [...have, ...add.map(({ shared, ...k }) => k)];
    added.push({ lang, path, before: have.length, add, after: p.e.secondary.length });
  }
  if (!dry) { const f = 'data/keywords/' + c.live + '.json'; fs.copyFileSync(f, f.replace('.json', '.pre-pagesfill.json')); fs.writeFileSync(f, JSON.stringify(live, null, 1)); }
}
if (!dry) { fs.copyFileSync('data/keywords/families.json', 'data/keywords/families.pre-pagesfill.json'); fs.writeFileSync('data/keywords/families.json', JSON.stringify(fam, null, 1)); }
fs.writeFileSync('.image-work/pages-fill.json', JSON.stringify(added, null, 1));
for (const a of added) console.log(a.path, a.before + '->' + a.after, a.add.map((k) => k.keyword + ' ' + k.intent + k.volume + (k.shared ? '*' : '')).join('; '));
console.log(log.join('\n'));
console.log('short pages', short.length, '| pages gaining', added.filter((a) => a.add.length).length, '| keywords', added.reduce((n, a) => n + a.add.length, 0), '| reaching five', added.filter((a) => a.after >= 5).length, dry ? '(dry)' : 'written');
