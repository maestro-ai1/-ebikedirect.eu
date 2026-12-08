// German batches 6-9: apply the reviewed family-keyword matches. Trim-only words (SLX, EXC, Comp, Turbo, Advanced, Line, Miss) are rejected.
const fs = require('fs');
const cp = require('child_process');
const REJECT = new Set(['cube slx', 'cube exc', 'specialized turbo', 'specialized comp', 'giant advanced', 'brompton line', 'gazelle miss', 'kettler comfort fahrrad', 'bulls urban']);
const OVERRIDE = { 'bulls-urban-grinder-evo-sx': 'bulls urban grinder', 'kalkhoff-entice-5-advance-plus': 'kalkhoff e bike entice 5' };
let src = fs.readFileSync('scripts/_de-product-primaries-relax.cjs', 'utf8').replace('log.slice(0, 25)', 'log');
fs.writeFileSync('scripts/_tmp-relax.cjs', src);
const out = cp.execSync('node scripts/_tmp-relax.cjs --dry').toString();
fs.unlinkSync('scripts/_tmp-relax.cjs');
const P = JSON.parse(fs.readFileSync('data/keywords/products.json', 'utf8'));
const fam = JSON.stringify(require('../data/keywords/families.json')).toLowerCase();
const B = 'C:/electric bikes europe/03-keywords/by-market/de/';
const rows = new Map(fs.readFileSync(B + 'de_master_merged.csv', 'utf8').split(/\r?\n/).map((l) => { const m = l.match(/^"?([^",]+)"?,("[^"]*"|[^,]*),(\d*),(\d*)/); return m ? [m[1].toLowerCase(), m] : [l, null]; }));
let n = 0;
for (const line of out.split('\n')) {
  const m = line.match(/^\s+(\S+) \| .* => (.+) ([TC])(\d+)\s*$/);
  if (!m) continue;
  const slug = m[1];
  const k = OVERRIDE[slug] || m[2];
  const r = rows.get(k);
  const taken = Object.entries(P.products).some(([s, e]) => s !== slug && e.primary.keyword === k) || fam.includes(`"keyword":"${k}"`);
  if (REJECT.has(k) || taken || !r || !/Transactional/.test(r[2])) { console.log('skip', k, taken ? '(already used)' : ''); continue; }
  const old = P.products[slug].primary.keyword;
  P.products[slug].primary = { keyword: k, volume: +r[3], kd: +r[4], intent: 'T', source: 'bank' };
  console.log(slug, '|', old, '=>', k, r[3], 'KD', r[4]);
  n++;
}
const prim = new Set(Object.values(P.products).map((e) => e.primary.keyword));
for (const e of Object.values(P.products)) for (const f of ['secondary', 'faq']) e[f] = (e[f] || []).filter((x) => !prim.has(x.keyword));
fs.copyFileSync('data/keywords/products.json', 'data/keywords/products.pre-familyG.json');
fs.writeFileSync('data/keywords/products.json', JSON.stringify(P, null, 1));
console.log('assigned', n);
