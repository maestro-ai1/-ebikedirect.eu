// Golden Keyword Rule exception record for German pages whose primary is not Transactional (gate rule M2): a Commercial primary is valid when no Transactional alternative exists or the primary has 2x or more its volume
// (rule P5); a Navigational brand primary is valid only when clearly (2x) bigger than the best fitting Transactional keyword that carries the brand. Writes/merges data/keywords/m2-de.json; prints pages where a T alternative is close
// (those must get the T keyword as primary instead).  usage: node scripts/_m2-de.cjs
const fs = require('fs');
const root = 'C:/electric bikes europe/03-keywords/by-market/de/';
const pl = (l) => { const o = []; let s = '', q = false; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '"') { if (l[i + 1] === '"') { s += '"'; i++; } else q = false; } else s += c; } else if (c === '"') q = true; else if (c === ',') { o.push(s); s = ''; } else s += c; } o.push(s); return o; };
const nk = (x) => x.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/e[-\s]?bike/g, 'e bike').split(/[^a-z0-9]+/).filter(Boolean).sort().join(' ');
const ref = new Set(JSON.parse(fs.readFileSync(root + 'de_refreshed_keys.json', 'utf8')));
const rows = [];
for (const l of fs.readFileSync(root + 'de_master_merged.csv', 'utf8').split(/\r?\n/).slice(1)) { if (!l) continue; const p = pl(l); const k = p[0].toLowerCase(); if (!ref.has(k) || !/Transactional/.test(p[1])) continue; const v = +p[2] || 0, kd = p[3] === '' ? null : +p[3]; if (v >= 50 && (kd == null || kd <= (v >= 1000 ? 30 : 28))) rows.push({ k, v, kd }); }
const j = JSON.parse(fs.readFileSync('data/keywords/de.json', 'utf8')); const pages = Array.isArray(j.pages) ? j.pages : Object.values(j.pages);
const prim = new Set(pages.map((p) => p.primary && nk(p.primary.keyword)).filter(Boolean));
const GUARD = /(gebraucht|test|erfahrung|händler|haendler|leasing|mieten|ersatzteil|reparatur|kinder|ebay|amazon|decathlon|lidl|aldi|outlet|angebot)/i;
const live = new Set(fs.readFileSync('.image-work/sm-de-pages.xml', 'utf8').match(/<loc>[^<]*<\/loc>/g).map((x) => x.replace(/<\/?loc>/g, '').replace('https://ebikedirect.eu', '').replace(/\/$/, '') || '/'));
const prev = fs.existsSync('data/keywords/m2-de.json') ? JSON.parse(fs.readFileSync('data/keywords/m2-de.json', 'utf8')) : {}; const out = { ...(prev.accepted || {}) }; for (const k of Object.keys(prev)) if (k !== 'accepted' && k !== 'rejected') out[k] = prev[k]; const rejected = {};
for (const p of pages) {
  const url = p.url.replace(/\/$/, '') || '/'; if (!live.has(url) || !p.primary) continue;
  const it = p.primary.intent; if (it === 'T') { delete out[url]; continue; }
  const pv = +p.primary.volume || 0; let best = null;
  const brand = /^\/marken\/([^/]+)$/.exec(url);
  if (brand) { const tok = (p.name || brand[1]).toLowerCase().split(/[^a-zäöü]+/)[0]; const GEN = new Set('e bike bikes ebike ebikes fahrrad fahrräder fahrrads rad räder kaufen online shop damen herren elektro elektrofahrrad elektrofahrräder mountainbike trekking city gravel fully hardtail günstig preis neu motor motoren'.split(' ')); best = rows.filter((r) => r.k.includes(tok) && !GUARD.test(r.k) && !prim.has(nk(r.k)) && r.k.split(/[^a-zäöüß0-9]+/).filter(Boolean).every((w) => w === tok || GEN.has(w))).sort((a, b) => b.v - a.v)[0]; }
  else { best = [...(p.secondary || []), ...(p.faq || [])].filter((k) => k.intent === 'T' && ref.has(k.keyword.toLowerCase())).map((k) => ({ k: k.keyword, v: +k.volume || 0 })).sort((a, b) => b.v - a.v)[0]; }
  const rec = { page: p, primary: p.primary.keyword, intent: it, volume: pv, bestT: best ? best.k : null, tVolume: best ? best.v : 0, ratio: best && best.v ? +(pv / best.v).toFixed(1) : null };
  if (!best || pv >= 2 * best.v) out[url] = rec; else { rejected[url] = rec; delete out[url]; }
}
// model-family pages (data/keywords/families.json): same rule, best T/C alternative among the stored secondary/FAQ keywords
{ const fj = JSON.parse(fs.readFileSync('data/keywords/families.json', 'utf8')); const fam = Array.isArray(fj.families) ? fj.families : Array.isArray(fj.pages) ? fj.pages : Object.values(fj.families || fj.pages || fj);
  for (const p of fam) { const url = (p.url || p.path || '').replace(/\/$/, ''); if (!url || !p.primary || p.primary.intent === 'T') continue; const pv = +p.primary.volume || 0;
    const best = [...(p.secondary || []), ...(p.faq || [])].filter((k) => k.intent === 'T' || k.intent === 'C').map((k) => ({ k: k.keyword, v: +k.volume || 0 })).sort((a, b) => b.v - a.v)[0];
    const rec = { primary: p.primary.keyword, intent: p.primary.intent, volume: pv, bestT: best ? best.k : null, tVolume: best ? best.v : 0, ratio: best && best.v ? +(pv / best.v).toFixed(1) : null, exception: 'model-family page: the model name is the page keyword; the best Transactional or Commercial alternative is far smaller' };
    if (!best || pv >= 2 * best.v) out[url] = rec; else console.log('  FAMILY T-close:', url, rec.primary, pv, 'vs', best.k, best.v); } }
if (out['/']) out[''] = out['/']; // the gate looks the home page up as an empty path
for (const o of [out, rejected]) for (const r of Object.values(o)) delete r.page;
fs.writeFileSync('data/keywords/m2-de.json', JSON.stringify({ accepted: out, rejected }, null, 1));
if (process.argv.includes('--apply')) {
  fs.copyFileSync('data/keywords/de.json', 'data/keywords/de.json.pre-m2');
  for (const [url, r] of Object.entries(rejected)) {
    const p = pages.find((x) => ((x.url.replace(/\/$/, '')) || '/') === url); const old = p.primary; const t = rows.find((x) => x.k === r.bestT);
    const slot = (p.secondary || []).findIndex((k) => (k.intent === 'N' || k.intent === 'I')) >= 0 ? 'secondary' : 'faq';
    const arr = p[slot] = p[slot] || []; const gi = arr.findIndex((k) => k.keyword.toLowerCase() === r.bestT);
    const oldEntry = { keyword: old.keyword, volume: old.volume, kd: old.kd, intent: old.intent };
    if (gi >= 0) arr[gi] = oldEntry; else { arr.sort((a, b) => (b.volume || 0) - (a.volume || 0)); if (arr.length >= 5) arr.pop(); arr.push(oldEntry); }
    p.primary = { keyword: t.k, volume: t.v, kd: t.kd, intent: 'T', source: 'bank' }; if (p.display !== undefined) p.display = t.k.charAt(0).toUpperCase() + t.k.slice(1);
    console.log('  swapped', url, ':', old.keyword, old.intent, old.volume, '=>', t.k, 'T', t.v);
  }
  fs.writeFileSync('data/keywords/de.json', JSON.stringify(j, null, 1));
}
console.log('accepted', Object.keys(out).length, '| T alternative close (primary should be the T keyword):', Object.keys(rejected).length);
for (const [u, r] of Object.entries(rejected)) console.log('  ', u, '|', r.primary, r.intent, r.volume, '| best T:', r.bestT, r.tVolume);
