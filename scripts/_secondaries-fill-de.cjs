// Gives every English product 5 secondary keywords from a pool shared inside its model family (owner decision 2026-11-13).
// Pool = REFRESHED UK bank rows, Transactional/Commercial, KD <= 28 (<= 30 at volume >= 1000), volume >= 10, never the MAIN keyword of any page or product.
// STRICT TOKEN WHITELIST: every word of a secondary must be the brand, a word of this product's own name, a generic buying/bike word,
// or a word of the product's own category (accessory: its own type). So "cube kids bike" or "specialized turbo levo" can never land on another model.
// Tiers: A brand + own model word, B brand only (brand-level), C category/type only (no brand).
// usage: node scripts/_product-secondaries.cjs [--dry]   PEEK=slug,slug prints samples.
const fs = require('fs');
const { conflicts, unproven } = require('./_suspension.cjs');
const susOk = (slug, k) => !conflicts(slug, k.keyword) && !unproven(slug, k.keyword);
let REFAQ = new Set();
try { const l = process.argv.includes('de') ? 'de' : null; REFAQ = new Set(require('../.image-work/sus-changes.json').map((x) => x.lang + ' ' + x.slug)); } catch { /* no removal to repair */ }
const dry = process.argv.includes('--dry');
const lang = 'de';
const bd = 'de';
const root = 'C:/electric bikes europe';
const pl = (l) => { const o = []; let f = '', q = false; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '"') { if (l[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; } else if (c === '"') q = true; else if (c === ',') { o.push(f); f = ''; } else f += c; } o.push(f); return o; };
const IT = (x) => (/Transactional/.test(x) ? 'T' : /Commercial/.test(x) ? 'C' : /Navigational/.test(x) ? 'N' : /Informational/.test(x) ? 'I' : '-');
const nk = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').sort().join(' ');
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/&/g, ' ');
const toks = (s) => norm(s).split(/[^a-z0-9.]+/).filter(Boolean);
const REF = new Set(JSON.parse(fs.readFileSync(root + '/03-keywords/by-market/' + bd + '/' + bd + '_refreshed_keys.json', 'utf8')));
const plan = { guard: '(gebraucht|\btest\b|erfahrung|h[äa]ndler|leasing|mieten|ersatzteil|reparatur|ebay|amazon|decathlon|lidl|aldi|outlet|angebot|gutschein|rabatt|anleitung|gratis|kostenlos|selber bauen|nachr[üu]st|umbau|bms|akku (tausch|reparatur)|f[üu]hrerschein|versicherung|steuer|kennzeichen|\b20(19|2[0-5])\b|(puky|fischer|prophete|canyon|stevens|rose|zuendapp|z[üu]ndapp|isy|jeep|telefunken|bmw|bh bikes|vanmoof|cowboy|lapierre|moustache|fiido))' };
const GUARD = new RegExp(plan.guard, 'i');
// accessories: same guard but without the accessory-word group (lock, pump, light ...) and without kit, which are the accessory types themselves
const GUARD_ACC = new RegExp(plan.guard.slice(0, plan.guard.indexOf('|\\b(stem|')).replace('|\\bkit\\b|\\bkits\\b', '') + ')', 'i');
const BADX = lang === 'de' ? /(motorrad|roller|quad|kart|auto|motorcross|stiefel|decathlon|lidl|aldi|amazon|in meiner n[äa]he|gebraucht|bewertung|anleitung|cyclocross|bmx|rennrad)/ : lang === 'fr' ? /(moto|scooter|quad|kart|voiture|dirt|motard|bottes|decathlon|leclerc|carrefour|amazon|pres de chez moi|occasion|emploi|notice|avis|cyclocross|bmx|leboncoin|trottinette|intersport|feu vert|norauto|cdiscount|auchan|go sport|comparatif|comparaison|magasin|proximit|autour de moi|reparateur|atelier|(?<!kit )reparation (de )?velo)/ : /(motorcycle|scooter|quad|go kart|\bcar\b|dirt|motorbike|biker|boots|decathlon|halfords|tesco|argos|asda|amazon|near me|smyths|currys|second hand|used|jobs|manual|review|cyclocross|bmx)/;
const GENERIC = new Set((lang === 'de' ? 'e bike bikes ebike ebikes fahrrad fahrräder fahrrads rad räder elektro elektrofahrrad elektrofahrräder elektrofahrrädern pedelec pedelecs kaufen online shop preis preise günstig bestellen mit und für von der die das ein eine'.normalize('NFD').replace(/[̀-ͯ]/g, '') : lang === 'fr' ? 'bike bikes e ebike ebikes velo velos electrique electriques vae vtt vtc assistance pas cher prix acheter achat vente boutique magasin en ligne pour de du des d la le les un une et a avec' : 'bike bikes e ebike ebikes electric bicycle bicycles cycle cycles for sale price prices buy uk deals deal shop dealer online best cheap new pedelec pedelecs sales store a the with in of and').split(' '));
const CATW = lang === 'de' ? { 'E-MTB': 'mountainbike mtb emtb fully hardtail enduro trail'.split(' '), 'E-Trekking': 'trekking trekkingrad touren tour'.split(' '), 'E-City': 'city citybike urban stadt cityrad'.split(' '), 'Speed-Pedelec': 'speed 45 km h kmh s schnell'.split(' '), 'Cargo-E-Bike': 'cargo lastenrad lastenfahrrad familie'.split(' '), 'Falt-E-Bike': 'falt faltrad klapp klapprad'.split(' '), 'E-Gravel': 'gravel gravelbike'.split(' '), 'E-Kinder': 'kinder jugend jugendliche'.split(' ') } : lang === 'fr' ? { 'E-MTB': 'vtt tout suspendu semi rigide enduro fat montagne'.split(' '), 'E-Trekking': 'trekking randonnee voyage'.split(' '), 'E-City': 'ville urbain citadin vtc'.split(' '), 'Speed-Pedelec': 'speed 45 km h kmh rapide'.split(' '), 'Cargo-E-Bike': 'cargo biporteur triporteur longtail familial'.split(' '), 'Falt-E-Bike': 'pliant pliable pliage'.split(' '), 'E-Gravel': 'gravel route course'.split(' '), 'E-Kinder': 'enfant enfants junior ado adolescent'.split(' ') } : { 'E-MTB': 'mountain mtb emtb full suspension hardtail'.split(' '), 'E-Trekking': 'trekking touring long distance'.split(' '), 'E-City': 'city commuter urban commuting'.split(' '), 'Speed-Pedelec': 'speed 45 km h kmh mph fast'.split(' '), 'Cargo-E-Bike': 'cargo family load'.split(' '), 'Falt-E-Bike': 'folding fold compact'.split(' '), 'E-Gravel': 'gravel'.split(' '), 'E-Kinder': 'kids kid children child childs junior teen teens teenage youth'.split(' ') };
const ALLCATW = new Set(Object.values(CATW).flat());
const ACCT = lang === 'de' ? [[/schloss|abus|lock/i, 'schloss fahrradschloss abus|faltschloss kettenschloss buegelschloss'], [/pump/i, 'pumpe luftpumpe|fahrradpumpe'], [/handy|halter|phone/i, 'handyhalter smartphone|fahrrad lenker'], [/licht|lampe|leucht/i, 'licht lampe fahrradlicht|'], [/helm/i, 'helm fahrradhelm|'], [/tasche|bag/i, 'tasche fahrradtasche satteltasche|'], [/gep.cktr|rack/i, 'gepäckträger|'], [/schutzblech/i, 'schutzblech schutzbleche|'], [/klingel|glocke/i, 'klingel fahrradklingel|'], [/sitz|kindersitz/i, 'kindersitz|'], [/reinig|pflege|schmier|wachs|öl|oel/i, 'reiniger pflege kettenöl schmiermittel|'], [/flick|reparatur|werkzeug/i, 'werkzeug flickzeug|'], [/st.nder/i, 'ständer fahrradständer|'], [/pedal/i, 'pedale pedal|'], [/computer|gps|garmin|wahoo/i, 'fahrradcomputer gps|'], [/flasche|trink/i, 'trinkflasche flaschenhalter|'], [/regen|jacke|hose/i, 'regenjacke regenhose regenbekleidung|']] : lang === 'fr' ? [[/antivol|cadenas/i, 'antivol cadenas|u pliant chaine'], [/pompe/i, 'pompe|air'], [/support|telephone|smartphone/i, 'support telephone smartphone|velo guidon'], [/phare|lumiere|eclairage|feu|lampe/i, 'phare lumiere eclairage feu lampe|'], [/casque/i, 'casque|'], [/sacoche|panier|sac/i, 'sacoche panier sac|bagages'], [/porte.?bagage|remorque/i, 'porte bagages remorque|'], [/garde.?boue/i, 'garde boue|'], [/sonnette/i, 'sonnette|'], [/siege|sièges/i, 'siege|enfant'], [/nettoy|lubrif|huile|cire|degraiss|entretien/i, 'nettoyant lubrifiant huile cire degraissant entretien|chaine'], [/repar|crevaison|rustine/i, 'reparation crevaison kit|pneu'], [/bequille/i, 'bequille|']] : [[/lock|schloss/i, 'lock locks|folding chain frame'], [/pump|luftpumpe/i, 'pump pumps|air'], [/phone|handy/i, 'phone|mobile holder mount'], [/light|licht/i, 'light lights lamp|'], [/helm|helmet/i, 'helmet|'], [/bag|tasche/i, 'bag bags pannier panniers basket|'], [/rack|gep.cktr/i, 'rack carrier|luggage'], [/mudguard|schutzblech/i, 'mudguard mudguards fender|'], [/bell|klingel/i, 'bell|'], [/seat|sitz/i, 'seat|child'], [/clean|lube|wax|oil|reinig|schmier|ketten/i, 'cleaning clean lube lubricant wax degreaser oil|chain'], [/repair|flick|panne/i, 'repair puncture patch|kit tyre'], [/stand|st.nder/i, 'stand kickstand|']];
const changes = [];
const catSrc = fs.readdirSync('lib').filter((f) => /^catalog.*\.ts$/.test(f)).map((f) => fs.readFileSync('lib/' + f, 'utf8')).join('\n');
const blockFor = (slug) => { const i = catSrc.search(new RegExp('["\']?slug["\']?\\s*:\\s*["\']' + slug + '["\']')); if (i < 0) return ''; const rest = catSrc.slice(i + 10); const j = rest.search(/["']?slug["']?\s*:/); return rest.slice(0, j < 0 ? 4000 : j).toLowerCase(); };
// a keyword that states a bike property is only allowed when the catalogue entry of that bike states it too
const CLAIMS = [[/pas cher|cheap|g(ü|u)nstig|billig/, /(?!)/], [/enduro/, /enduro/], [/\bfat\b/, /\bfat/], [/belt|riemen|courroie/, /belt|riemen|carbon drive/], [/carbon/, /carbon/]];
const bank = [];
for (const l of fs.readFileSync(root + '/03-keywords/by-market/' + bd + '/' + bd + '_master_merged.csv', 'utf8').split(/\r?\n/).slice(1)) {
  if (!l) continue; const p = pl(l); const k = p[0].toLowerCase(); if (!REF.has(k)) continue;
  const kd = p[3] === '' ? null : +p[3]; const v = +p[2] || 0; const i = IT(p[1]);
  if (kd === null || v < 10 || !/^(T|C|I)$/.test(i) || kd > (v >= 1000 ? 30 : 28) || BADX.test(k)) continue;
  bank.push({ keyword: k, intent: i, volume: v, kd, t: toks(k), g1: GUARD.test(k), g2: GUARD_ACC.test(k) });
}
bank.sort((a, b) => b.volume - a.volume);
const pf = 'data/keywords/products.json';
const D = JSON.parse(fs.readFileSync(pf, 'utf8'));
const live = require('../data/keywords/de.json').pages;
const mains = new Set(); for (const f of (require('../data/keywords/families.json').families || [])) mains.add(nk(f.primary.keyword)); /* family pages own their main keyword */ for (const p of live) mains.add(nk(p.primary.keyword)); for (const e of Object.values(D.products)) mains.add(nk(e.primary.keyword));
let faqShort = 0;
const report = { short: [], full: 0 }; const cache = new Map();
for (const [slug, e] of Object.entries(D.products)) {
  const isAcc = e.category === 'Zubehör';
  const brand = toks(e.brand).filter((t) => t !== 'and');
  const nameT = new Set(toks(e.name));
  const distinct = [...nameT].filter((t) => !brand.includes(t) && !GENERIC.has(t) && !/^\d/.test(t) && !/^(wh|zoll|inch|pouces|pro|hybrid|turbo|sport|pro|comp|plus|race|hpc|slx|evo|elite|expert|team|one|sl|ex|st|advance|fe|gen|premium|performance|exc|slt|tm|at)$/.test(t) && t.length > 2);
  const accSpec = isAcc ? ((ACCT.find(([re]) => re.test(e.name.toLowerCase().replace(e.brand.toLowerCase(), '').replace(/fidlock/g, ''))) || [, '|'])[1]).split('|') : ['', ''];
  const fam = brand.join(' ') + '|' + distinct.slice(0, 2).join(' ') + '|' + e.category + '|' + accSpec[0];
  if (!cache.has(fam)) {
    const mainW = new Set(isAcc ? accSpec[0].split(' ').filter(Boolean) : []);
    const catw = new Set(isAcc ? [...accSpec[0].split(' '), ...accSpec[1].split(' ')].filter(Boolean) : (CATW[e.category] || []));
    const allowedBrand = new Set([...brand, ...GENERIC, ...catw]);
    const ownModel = new Set(distinct.slice(0, 2));
    const okTok = (t, withName) => allowedBrand.has(t) || (withName && ownModel.has(t)) || (withName && /^\d+(\.\d+)?$/.test(t) && nameT.has(t));
    const common = (b) => !(isAcc ? b.g2 : b.g1) && !mains.has(nk(b.keyword)) && !b.t.some((t) => ALLCATW.has(t) && !catw.has(t));
    const hasBrand = (b) => brand.every((x) => b.t.includes(x));
    const A = bank.filter((b) => common(b) && hasBrand(b) && b.t.some((t) => ownModel.has(t)) && b.t.every((t) => okTok(t, true)));
    const BIKEW = /^(velo|velos|vae|electrique|electriques|bike|bikes|bicycle|bicycles|cycle|cycles|ebike|ebikes|e|electric|pedelec|pedelecs)$/;
    const B = bank.filter((b) => common(b) && hasBrand(b) && !b.t.some((t) => ownModel.has(t)) && b.t.every((t) => okTok(t, false)) && (isAcc ? b.t.some((t) => mainW.has(t)) : b.t.some((t) => BIKEW.test(t))));
    const C = bank.filter((b) => common(b) && !brand.some((x) => b.t.includes(x)) && b.t.every((t) => GENERIC.has(t) || catw.has(t)) && (isAcc ? (b.t.some((t) => mainW.has(t)) && !b.t.some((t) => /^(e|ebike|ebikes|electric|electrique|electriques|vae|pedelec|pedelecs)$/.test(t))) : (b.t.some((t) => catw.has(t)) && b.t.some((t) => /^(e|ebike|ebikes|electric|electrique|electriques|vae|emtb|pedelec|pedelecs)$/.test(t)))));
    const seen = new Set(); const pool = [];
    for (const arr of [A, B, C]) for (const b of arr) { const k = nk(b.keyword); if (seen.has(k)) continue; seen.add(k); pool.push({ keyword: b.keyword, intent: b.intent, volume: b.volume, kd: b.kd }); }
    cache.set(fam, pool);
  }
  const poolAll = cache.get(fam).filter((k) => susOk(slug, k));
  const slugNum = ' ' + slug.replace(/-/g, ' ').replace(/(\d) (\d)/g, '$1.$2') + ' ' + slug.replace(/-/g, ' ') + ' '; /* a secondary naming a number that is not in this product slug points at another trim (giant stance 1 on stance e+ 2) */ const numOk = (kw) => (kw.match(/(?<![\w.])\d[\d.,]*(?![\w])/g) || []).every((n) => slugNum.includes(' ' + n.replace(',', '.') + ' ') || slugNum.includes(' ' + n.replace(',', ' ') + ' '));
  const have = e.secondary || [];
  const refaq = REFAQ.has(lang + ' ' + slug) && (e.faq || []).length < 5;
  if (have.length >= 5 && !refaq) { report.full++; continue; }
  const slugNum2 = ' ' + slug.replace(/-/g, ' ').replace(/(\d) (\d)/g, '$1.$2') + ' ' + slug.replace(/-/g, ' ') + ' ';
  const numOk2 = (kw) => (kw.match(/(?<![\w.])\d[\d.,]*(?![\w])/g) || []).every((n) => slugNum2.includes(' ' + n.replace(',', '.') + ' ') || slugNum2.includes(' ' + n.replace(',', ' ') + ' '));
  const blob = blockFor(slug) + ' ' + e.name.toLowerCase() + ' ' + slug;
  const claimOk = (kw) => CLAIMS.every(([re, proof]) => !re.test(kw) || proof.test(blob));
  const ok = (k) => (e.category === 'E-MTB' || !k.keyword.includes('trail bike')) && numOk2(k.keyword) && claimOk(k.keyword) && !mains.has(nk(k.keyword));
  const seenK = new Set(have.map((k) => nk(k.keyword)));
  const add = [];
  for (const k of poolAll) { if (have.length + add.length >= 5) break; if ((k.intent !== 'T' && k.intent !== 'C') || !ok(k) || seenK.has(nk(k.keyword))) continue; seenK.add(nk(k.keyword)); add.push(k); }
  if (add.length) { e.secondary = [...have, ...add]; changes.push({ slug, name: e.name, category: e.category, primary: e.primary.keyword, before: have.length, added: add }); }
  if (refaq || (add.length && !(e.faq || []).length)) { for (const k of e.secondary) seenK.add(nk(k.keyword)); const keepF = e.faq || []; for (const k of keepF) seenK.add(nk(k.keyword)); const brandFirst = (k) => !brand.some((x) => k.keyword.split(' ').includes(x)) || k.keyword.startsWith(brand[0] + ' '); e.faq = [...keepF, ...poolAll.filter((k) => !seenK.has(nk(k.keyword)) && ok(k) && brandFirst(k))].slice(0, 5); }
  if ((e.secondary || []).length >= 5) report.full++; else report.short.push(slug + ' ' + (e.secondary || []).length);
}
console.log('FAQ keywords short (<5):', faqShort);
console.log('products', Object.keys(D.products).length, '| with 5 secondaries', report.full, '| short', report.short.length, '| families', cache.size);
for (const s of (process.env.PEEK || '').split(',').filter(Boolean)) { const e = D.products[s]; if (e) console.log(s, '|', e.primary.keyword, '=>', e.secondary.map((k) => k.keyword + ' ' + k.intent + k.volume).join('; ')); }
const zero = Object.values(D.products).filter((e) => !(e.secondary || []).length);
console.log('changed', changes.length, '| still zero', zero.length);
fs.writeFileSync('.image-work/fill-changes-' + lang + '.json', JSON.stringify(changes, null, 1));
if (!dry) { fs.copyFileSync(pf, pf.replace('.json', '.pre-fill.json')); fs.writeFileSync(pf, JSON.stringify(D, null, 1)); console.log('written'); }
