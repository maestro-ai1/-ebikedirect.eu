// Add-only: German secondaries that describe a PROVEN fact of the bike (motor, wheel size, step-through frame, weight, category).
// Terms come from the refreshed German bank (T/C, KD <= 28). usage: node scripts/_secondaries-attr-de.cjs [--dry]
const fs = require('fs');
const { conflicts, unproven } = require('./_suspension.cjs');
const dry = process.argv.includes('--dry');
const root = 'C:/electric bikes europe/03-keywords/by-market/de/';
const REF = new Set(JSON.parse(fs.readFileSync(root + 'de_refreshed_keys.json', 'utf8')));
const bank = new Map();
for (const l of fs.readFileSync(root + 'de_master_merged.csv', 'utf8').split(/\r?\n/)) {
  const m = l.match(/^"?([^",]+)"?,("[^"]*"|[^,]*),(\d+),(\d+)/); if (!m || !REF.has(m[1])) continue;
  const intent = /Transactional/.test(m[2]) ? 'T' : /Commercial/.test(m[2]) ? 'C' : null;
  if (intent && +m[4] <= 28) bank.set(m[1], { keyword: m[1], intent, volume: +m[3], kd: +m[4] });
}
const src = fs.readdirSync('lib').filter((f) => /^catalog.*\.ts$/.test(f)).map((f) => fs.readFileSync('lib/' + f, 'utf8')).join('\n');
const block = (slug) => { const i = src.search(new RegExp('["\']?slug["\']?\\s*:\\s*["\']' + slug + '["\']')); if (i < 0) return ''; const rest = src.slice(i + 10); const j = rest.search(/["']?slug["']?\s*:/); return rest.slice(0, j < 0 ? 4000 : j).toLowerCase(); };
const facts = (slug, e) => {
  const b = block(slug); const id = (slug + ' ' + e.name).toLowerCase();
  const motor = (b.match(/["']?motor["']?\s*:\s*["']([^"'\n]*)/) || [, ''])[1];
  const hub = /hinterrad|nabenmotor|hub|frontmotor|vorderrad/.test(b);
  const wheel = (slug.match(/-(20|24|26|27-5|28|29)-zoll/) || b.match(/laufradgr[^\n]{0,8}?["']\s*:\s*["'](20|26|28|29) ?(?:zoll|")/) || [])[1];
  const kg = +(b.match(/weightkg["']?\s*:\s*([\d.]+)/) || [, 0])[1];
  return {
    cat: e.category,
    bosch: /bosch/.test(motor), shimano: /shimano/.test(motor),
    mid: !hub && (/mittelmotor/.test(b) || /bosch (performance|active|cargo)|shimano (ep|steps|e\d)|yamaha pw|brose|fazua|\btq\b/.test(motor)),
    wheel, light: kg > 0 && kg <= 18,
    damen: /\b(wave|trapez|tiefeinsteiger|damen|lowstep|low-step|low step|stepthru|step-thru|easy entry)\b/.test(id),
  };
};
const city = (f) => f.cat === 'E-City'; const bike = (f) => f.cat !== 'Zubehör';
const RULES = [
  ['ebike fully', (f, s) => f.cat === 'E-MTB' && !conflicts(s, 'ebike fully') && !unproven(s, 'ebike fully')],
  ['ebike damen', (f) => bike(f) && f.damen], ['damen e bike kaufen', (f) => bike(f) && f.damen],
  ['leichtes e bike damen', (f) => f.light && f.damen], ['damen ebike mit mittelmotor', (f) => f.damen && f.mid],
  ['city e bike damen', (f) => city(f) && f.damen], ['e bike damen 28 zoll', (f) => f.damen && f.wheel === '28'],
  ['leichtes e bike', (f) => bike(f) && f.light], ['e bike leicht', (f) => bike(f) && f.light],
  ['e bike mittelmotor', (f) => bike(f) && f.mid], ['ebike bosch mittelmotor', (f) => f.mid && f.bosch],
  ['shimano e bike', (f) => bike(f) && f.shimano], ['shimano motoren e bike', (f) => bike(f) && f.shimano],
  ['e bike 20 zoll', (f) => bike(f) && f.wheel === '20'], ['e bike 28 zoll', (f) => bike(f) && f.wheel === '28'], ['e bike 29 zoll', (f) => bike(f) && f.wheel === '29'],
  ['lastenfahrrad e bike', (f) => f.cat === 'Cargo-E-Bike'], ['e-bike lastenräder', (f) => f.cat === 'Cargo-E-Bike'],
  ['e bike klapprad 20 zoll', (f) => f.cat === 'Falt-E-Bike' && f.wheel === '20'], ['e bike faltbar', (f) => f.cat === 'Falt-E-Bike'],
  ['gravel bike e bike', (f) => f.cat === 'E-Gravel'], ['ebike gravel', (f) => f.cat === 'E-Gravel'],
  ['e bike 45 kmh', (f) => f.cat === 'Speed-Pedelec'], ['speed pedelec kaufen', (f) => f.cat === 'Speed-Pedelec'],
  ['urban e bike', city], ['stadt e bike', city],
];
const missing = RULES.map((r) => r[0]).filter((k) => !bank.has(k)); if (missing.length) console.log('not in refreshed bank:', missing.join(', '));
const pf = 'data/keywords/products.json';
const D = JSON.parse(fs.readFileSync(pf, 'utf8'));
const mains = new Set([...require('../data/keywords/de.json').pages, ...(require('../data/keywords/families.json').families || [])].map((p) => p.primary.keyword));
for (const e of Object.values(D.products)) mains.add(e.primary.keyword);
const dist = () => { const n = {}; for (const e of Object.values(D.products)) { const c = (e.secondary || []).length; n[c] = (n[c] || 0) + 1; } return JSON.stringify(n); };
console.log('before', dist());
let changed = 0; const used = {};
for (const [slug, e] of Object.entries(D.products)) {
  const have = e.secondary || []; if (have.length >= 5) continue;
  const f = facts(slug, e);
  const add = RULES.filter(([k, ok]) => bank.has(k) && !mains.has(k) && !have.some((h) => h.keyword === k) && ok(f, slug)).map(([k]) => bank.get(k)).sort((a, b) => b.volume - a.volume).slice(0, 5 - have.length);
  if (!add.length) continue;
  e.secondary = [...have, ...add]; changed++;
  for (const a of add) used[a.keyword] = (used[a.keyword] || 0) + 1;
}
console.log('after ', dist(), '| pages changed', changed);
console.log(JSON.stringify(used));
for (const s of (process.env.PEEK || '').split(',').filter(Boolean)) console.log(s, D.products[s].secondary.map((k) => k.keyword).join('; '));
if (!dry) { fs.copyFileSync(pf, pf.replace('.json', '.pre-attr.json')); fs.writeFileSync(pf, JSON.stringify(D, null, 1)); console.log('written'); }
