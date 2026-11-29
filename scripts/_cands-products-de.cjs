// German model-family candidates for Semrush Bulk Analysis (Update metrics): for every product whose primary is still the product name (no bank keyword),
// brand + model words (2 and 3 words) x plain / e bike / kaufen / preis. Biggest families first, refreshed keywords skipped.  usage: node scripts/_cands-products-de.cjs
const fs = require('fs');
const REF = new Set(JSON.parse(fs.readFileSync('C:/electric bikes europe/03-keywords/by-market/de/de_refreshed_keys.json', 'utf8')));
const prods = require('../data/keywords/products.json').products;
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/&/g, ' ').replace(/\+/g, ' plus ');
const toks = (s) => norm(s).split(/[^a-z0-9.]+/).filter(Boolean);
const DROP = /^(wh|zoll|inch|\d{3,4}|27\.5|27|28|29|26|24|20|16|fe|gen|mit|und|and)$/;
const out = []; const add = (k) => { if (k.length < 80 && !REF.has(k) && !out.includes(k)) out.push(k); };
const fam = new Map();
for (const e of Object.values(prods)) {
  if (e.primary.source === 'bank' || e.category === 'Zubehör') continue;
  const brand = toks(e.brand).filter((x) => x !== 'and');
  const model = toks(e.name).filter((t) => !brand.includes(t) && !DROP.test(t));
  if (!model.length) continue;
  const key = brand.join(' ') + '|' + model.slice(0, 2).join(' ');
  const f = fam.get(key) || { b: brand.join(' '), m2: model.slice(0, 2).join(' '), m3s: new Set(), n: 0 };
  f.n++; f.m3s.add(model.slice(0, 3).join(' ')); fam.set(key, f);
}
for (const f of [...fam.values()].sort((a, b) => b.n - a.n)) for (const m of new Set([f.m2, ...f.m3s])) { add(`${f.b} ${m}`); add(`${f.b} ${m} e bike`); add(`${f.b} ${m} kaufen`); add(`${f.b} ${m} preis`); }
const chunks = []; for (let i = 0; i < out.length; i += 100) chunks.push(out.slice(i, i + 100));
fs.writeFileSync('.image-work/de-cands-products.json', JSON.stringify({ chunks }));
console.log('families', fam.size, '| candidates', out.length, '| chunks', chunks.length);
