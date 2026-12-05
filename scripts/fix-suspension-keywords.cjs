// Removes keywords that contradict a bike's suspension type (data/keywords/suspension.json).
// A hardtail never carries a full-suspension keyword and a full-suspension bike never carries a hardtail keyword.
// usage: node scripts/fix-suspension-keywords.cjs [--dry]
const fs = require('fs');
const dry = process.argv.includes('--dry');
const { conflicts } = require('./_suspension.cjs');
const log = [];
for (const [lang, f] of [['de', 'products'], ['en', 'en-products'], ['fr', 'fr-products']]) {
  const file = 'data/keywords/' + f + '.json';
  const raw = fs.readFileSync(file, 'utf8');
  const D = JSON.parse(raw);
  for (const [slug, e] of Object.entries(D.products)) {
    if (conflicts(slug, e.primary.keyword)) log.push({ lang, slug, name: e.name, where: 'primary', removed: [e.primary], kept: true });
    for (const where of ['secondary', 'faq']) {
      const bad = (e[where] || []).filter((k) => conflicts(slug, k.keyword));
      if (!bad.length) continue;
      log.push({ lang, slug, name: e.name, where, removed: bad, before: e[where].map((k) => k.keyword) });
      e[where] = e[where].filter((k) => !conflicts(slug, k.keyword));
    }
  }
  if (!dry) { fs.copyFileSync(file, file.replace('.json', '.pre-suspension.json')); fs.writeFileSync(file, JSON.stringify(D, null, 1) + (raw.endsWith('\n') ? '\n' : '')); }
}
const sum = {};
for (const x of log) { const k = x.lang + ' ' + x.where; sum[k] = sum[k] || { products: 0, keywords: 0 }; sum[k].products++; sum[k].keywords += x.removed.length; }
console.log(sum);
console.log(log.filter((x) => x.where === 'primary').map((x) => x.lang + ' ' + x.slug + ' :: ' + x.removed[0].keyword + ' ' + x.removed[0].volume).join('\n'));
fs.writeFileSync('.image-work/sus-changes.json', JSON.stringify(log, null, 1));
