// Candidate terms for the landing pages (crossbike, fully, light/carbon, wheel size, cheap) per language, taken from the market bank.
// Output: .image-work/lp-all-<lg>.json {chunks:[[terms]]} plus .image-work/lp-all-<lg>-topics.json {term: topic}
const fs = require('fs');
const BANK = { en: 'uk', fr: 'fr', nl: 'nl', es: 'es', it: 'it', pt: 'pt' };
const E = '(e-?bike|ebike|e bike|electric|elektrisch|electrique|eletric|elettric|electrica|elektrische|elektrisk|pedelec|pedalata)';
const T = {
  en: { crossbike: /cross/, fully: /(full.?suspension|dual.?suspension|fully)/, light: /(carbon|lightweight|light )/, wheel: /\b(20|24|26|16)\s?(inch|in\b|")/ , cheap: /(cheap|affordable|budget|price|cost)/ },
  fr: { crossbike: /cross/, fully: /(tout suspendu|tout-suspendu|double suspension|suspension int)/, light: /(carbone|l[eé]ger|leger)/, wheel: /\b(20|24|26|16)\s?(pouces|")/, cheap: /(pas cher|prix|abordable|budget|co[uû]t)/ },
  nl: { crossbike: /cross/, fully: /(fully|volgeveerd|dubbel geveerd|full suspension)/, light: /(carbon|licht)/, wheel: /\b(20|24|26|16)\s?(inch|")/, cheap: /x^/ },
  es: { crossbike: /cross/, fully: /(doble suspensi|suspensi[oó]n total|doble amortig|full suspension)/, light: /(carbono|ligera|ligero)/, wheel: /\b(20|24|26|16)\s?(pulgadas|")/, cheap: /x^/ },
  it: { crossbike: /cross/, fully: /(biammortizzat|full suspension|doppia sospensione)/, light: /(carbonio|leggera|leggero)/, wheel: /\b(20|24|26|16)\s?(pollici|")/, cheap: /x^/ },
  pt: { crossbike: /cross/, fully: /(suspens[aã]o total|dupla suspens[aã]o|suspens[aã]o dupla|full suspension)/, light: /(carbono|leve|leves)/, wheel: /\b(20|24|26|16)\s?(polegadas|")/, cheap: /x^/ },
};
const BAD = /(motocross|moto|scooter|kit|conversion|battery|batterie|bateria|batteria|accu|motor |second hand|usad|usat|tweedehands|occasion|lidl|decathlon|kinder|kids|child|enfant|bambin|ni[nñ]o|crian|jeep|skate|hoverboard|trotinette|monopattin|patinete|trottinette|step )/;
const nz = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const pl = (l) => { const o = []; let f = '', q = false; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '"') { if (l[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; } else if (c === '"') q = true; else if (c === ',') { o.push(f); f = ''; } else f += c; } o.push(f); return o; };
for (const [lg, dir] of Object.entries(BANK)) {
  const f = `C:/electric bikes europe/03-keywords/by-market/${dir}/${dir}_master_merged.csv`;
  const L = fs.readFileSync(f, 'utf8').split(/\r?\n/).slice(1).filter(Boolean).map(pl);
  const picks = []; const topic = {};
  for (const [tp, re] of Object.entries(T[lg])) {
    const rows = L.filter((p) => { const k = nz(p[0]); return re.test(k) && new RegExp(E).test(k) && !BAD.test(k) && +p[2] >= (lg === 'pt' ? 10 : 30); }).sort((a, b) => +b[2] - +a[2]).slice(0, 22);
    for (const r of rows) { if (!topic[r[0]]) { topic[r[0]] = tp; picks.push(r[0]); } }
  }
  const terms = picks.slice(0, 100);
  fs.writeFileSync(`.image-work/lp-all-${lg}.json`, JSON.stringify({ chunks: [terms] }));
  fs.writeFileSync(`.image-work/lp-all-${lg}-topics.json`, JSON.stringify(topic));
  const by = {}; terms.forEach((t) => (by[topic[t]] = (by[topic[t]] || 0) + 1));
  console.log(lg, terms.length, JSON.stringify(by));
}
