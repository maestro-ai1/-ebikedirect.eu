// English / French product primaries from the REFRESHED bank (same idea as _de-product-primaries-relax.cjs).
// A bike without a bank primary gets the biggest Transactional keyword naming its brand + one of its model words; every other word must be in the bike name.
// One keyword = one URL. usage: node scripts/_l10n-product-primaries.cjs en|fr [--dry]
const fs = require('fs');
const lang = process.argv[2];
if (!/^(en|fr|nl|es|it|pt)$/.test(lang)) throw new Error('en, fr or nl');
const dry = process.argv.includes('--dry');
const mk = lang === 'en' ? 'uk' : lang;
const root = 'C:/electric bikes europe/03-keywords/by-market/' + mk + '/' + mk;
const pl = (l) => { const o = []; let f = '', q = false; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '"') { if (l[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; } else if (c === '"') q = true; else if (c === ',') { o.push(f); f = ''; } else f += c; } o.push(f); return o; };
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/&/g, ' ').replace(/\+/g, ' plus ');
const toks = (s) => norm(s).split(/[^a-z0-9.]+/).filter(Boolean);
const SYN = lang === 'en' ? /^(buy|price|prices|sale|for|uk|deals|deal|shop|online|cheap)$/ : lang === 'pt' ? /^(comprar|compra|preco|preço|precos|preços|promocao|promoção|barata|baratas|online|loja|venda|encomendar)$/ : lang === 'it' ? /^(comprare|acquistare|acquisto|prezzo|prezzi|offerta|offerte|economica|economiche|online|negozio|vendita)$/ : lang === 'es' ? /^(comprar|compra|precio|precios|oferta|ofertas|barata|baratas|online|tienda)$/ : lang === 'nl' ? /^(kopen|koop|prijs|prijzen|aanbieding|aanbiedingen|goedkoop|online|webshop|winkel)$/ : /^(acheter|achat|prix|vente|pas|cher|boutique)$/;
const nk = (s) => toks(s).filter((t) => !SYN.test(t)).sort().join(' ');
const GUARD = lang === 'pt' ? /(usada|usado|usadas|usados|opiniao|opinioes|opinião|opiniões|teste|\btest\b|bateria|carregador|pecas|peças|manual|\b20(19|2[0-5])\b|crianca|criança|decathlon|olx|worten|amazon|aluguer|leasing|tamanho|peso|autonomia|cor\b|\bvs\b|caracteristicas|características)/ : lang === 'it' ? /(usata|usato|usate|usati|recensioni|recensione|\btest\b|batteria|caricabatterie|ricambi|manuale|\b20(19|2[0-5])\b|bambin|decathlon|subito|amazon|noleggio|leasing|misura|peso|autonomia|colore|\bvs\b|caratteristiche)/ : lang === 'es' ? /(segunda mano|opiniones|\btest\b|bateria|cargador|repuesto|manual|\b20(19|2[0-5])\b|ni[nñ]o|decathlon|wallapop|milanuncios|amazon|alquiler|renting|talla|peso|autonomia|color|\bvs\b|caracteristicas)/ : lang === 'nl' ? /(tweedehands|2e hands|gebruikt|review|test\b|accu\b|lader|onderdelen|handleiding|\b20(19|2[0-5])\b|kinder|decathlon|marktplaats|bol\.com|amazon|huren|verhuur|lease|maat\b|gewicht|bereik|kleur|vergelijk|\bvs\b|specificaties|anwb|verzekeren|verzekering)/ : lang === 'en'
  ? /(used|second hand|review|\btest\b|battery|charger|spare|parts|manual|\b20(19|2[0-5])\b|kids|halfords|amazon|ebay|decathlon|lease|rental|hire|size|weight|range|colou?r|recall|problems|\bvs\b|spec)/
  : /(occasion|\bavis\b|\btest\b|batterie|chargeur|notice|piece|\b20(19|2[0-5])\b|enfant|decathlon|leboncoin|amazon|taille|poids|autonomie|location|reparation|probleme|\bvs\b|fiche)/;
const VOC = new Set((lang === 'pt' ? 'e bike bikes ebike ebikes bicicleta bicicletas eletrica eletricas elétrica elétricas comprar preco preço promocao promoção' : lang === 'it' ? 'e bike bikes ebike ebikes bici bicicletta biciclette elettrica elettriche comprare acquistare prezzo offerta' : lang === 'es' ? 'e bike bikes ebike ebikes bicicleta bicicletas bici bicis electrica electricas comprar precio oferta' : lang === 'nl' ? 'e bike bikes ebike ebikes fiets fietsen elektrisch elektrische kopen koop prijs aanbieding' : lang === 'en' ? 'e bike bikes ebike ebikes electric bicycle buy price prices for sale uk' : 'e bike bikes ebike velo velos electrique electriques vae vtt vtc acheter achat prix').split(' '));
const GEN = new Set('plus pro wh zoll gen sport one sl race ex fe lite sx st abs move advance hybrid e bike turbo comp advanced line miss slx exc expert elite team tm at urban comfort electric city mountain trail cross tour street evo'.split(' '));
const REJECT = new Set(['giant bikes defy', 'specialized s works']); /* reviewed: odd heading, or a trim line shared across models */
const REF = new Set(JSON.parse(fs.readFileSync(root + '_refreshed_keys.json', 'utf8')));
const bank = [];
for (const l of fs.readFileSync(root + '_master_merged.csv', 'utf8').split(/\r?\n/).slice(1)) {
  if (!l) continue; const p = pl(l); const k = p[0].toLowerCase(); if (!REF.has(k)) continue;
  const v = +p[2] || 0; const kd = p[3] === '' ? null : +p[3];
  if (kd === null || v < 10 || !/Transactional/.test(p[1]) || kd > (v >= 1000 ? 30 : 28) || GUARD.test(norm(k)) || REJECT.has(k)) continue;
  bank.push({ keyword: k, intent: 'T', volume: v, kd, t: toks(k) });
}
const pf = 'data/keywords/' + lang + '-products.json';
const P = JSON.parse(fs.readFileSync(pf, 'utf8'));
const prods = P.products;
const de = JSON.parse(fs.readFileSync('data/keywords/products.json', 'utf8')).products;
const live = require('../data/keywords/' + lang + '-live.json');
const used = new Set();
(function walk(o) { if (!o || typeof o !== 'object') return; if (typeof o.keyword === 'string') used.add(nk(o.keyword)); for (const v of Object.values(o)) walk(v); })(live);
for (const e of Object.values(prods)) if (e.primary.source === 'bank') used.add(nk(e.primary.keyword));
const todo = Object.entries(prods).filter(([s, e]) => e.primary.source !== 'bank' && (e.category || de[s]?.category) !== 'Zubehör').map(([slug, e]) => {
  const bt = toks(e.brand || de[slug].brand).filter((t) => t !== 'und'); const nt = toks(de[slug]?.name || e.name);
  return { slug, e, bt, nt: new Set(nt), model: new Set(nt.filter((t) => !bt.includes(t) && !/^\d+(\.\d+)?$/.test(t) && !GEN.has(t) && t.length > 2)) };
});
const cands = new Map();
for (const k of bank) {
  if (used.has(nk(k.keyword)) || new Set(k.t).size !== k.t.length) continue;
  for (const m of todo) {
    if (!m.bt.every((t) => k.t.includes(t))) continue;
    const rest = k.t.filter((t) => !m.bt.includes(t) && !/^(und|muller|mueller|r)$/.test(t));
    const hit = rest.filter((t) => m.model.has(t));
    if (!hit.length || !rest.every((t) => m.nt.has(t) || VOC.has(t))) continue;
    (cands.get(m.slug) || cands.set(m.slug, []).get(m.slug)).push({ ...k, score: hit.length * 10 + rest.filter((t) => m.nt.has(t)).length });
  }
}
const owner = new Map();
for (const [slug, list] of cands) for (const c of list) { const cur = owner.get(c.keyword); if (!cur || c.score > cur.score) owner.set(c.keyword, { slug, score: c.score }); }
const log = [];
for (const m of todo) {
  const pick = (cands.get(m.slug) || []).filter((c) => owner.get(c.keyword).slug === m.slug && !used.has(nk(c.keyword))).sort((a, b) => b.volume - a.volume || b.score - a.score)[0];
  if (!pick) continue;
  log.push(m.slug + ' => ' + pick.keyword + ' ' + pick.volume + ' KD' + pick.kd);
  m.e.primary = { keyword: pick.keyword, volume: pick.volume, kd: pick.kd, intent: 'T', source: 'bank' };
  used.add(nk(pick.keyword));
}
const prim = new Set(Object.values(prods).map((e) => nk(e.primary.keyword)));
for (const e of Object.values(prods)) for (const f of ['secondary', 'faq']) if (e[f]) e[f] = e[f].filter((k) => !prim.has(nk(k.keyword)));
console.log(lang, 'without bank primary:', todo.length, '| assigned:', log.length);
log.forEach((x) => console.log(' ', x));
if (!dry) { fs.copyFileSync(pf, pf.replace('.json', '.pre-primaries.json')); fs.writeFileSync(pf, JSON.stringify(P, null, 1)); console.log('written'); }
