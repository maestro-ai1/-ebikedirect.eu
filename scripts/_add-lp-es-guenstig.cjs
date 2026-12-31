// Adds the Spanish "cheap e-bikes" landing page (German original /e-bikes/guenstig) with keywords refreshed in Semrush db=es on 2026-12-31.
const fs = require('fs');
const pl = (l) => { const o = []; let f = '', q = false; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '"') { if (l[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; } else if (c === '"') q = true; else if (c === ',') { o.push(f); f = ''; } else f += c; } o.push(f); return o; };
const fresh = new Map();
for (const l of fs.readFileSync('.image-work/lp-es/lp-es-0.csv', 'utf8').split(/\r?\n/).slice(1)) { if (!l) continue; const p = pl(l); fresh.set(p[0].toLowerCase(), { intent: p[1], volume: +p[2], kd: +p[3] }); }
const kw = (k) => { const f = fresh.get(k); if (!f) throw new Error('not refreshed: ' + k); return { keyword: k, intent: f.intent, volume: f.volume, kd: f.kd }; };
const primary = kw('bicicleta electrica barata');
const secondary = ['bici eléctrica baratas', 'bicicletas eléctricas baratas', 'bici electrica precio', 'mejor bicicleta electrica calidad precio', 'precio bicicleta electrica'].map(kw);
const faq = ['bicicleta eléctrica barata y buena', 'bici electrica economica'].map(kw);
const url = '/bicicletas-electricas/bicicleta-electrica-barata/';
const name = 'Bicicletas eléctricas baratas';
for (const f of ['data/keywords/es.json', 'data/keywords/es-live.json']) {
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  if (j.pages.some((p) => p.url === url)) { console.log(f, 'already has the page'); continue; }
  const entry = f.endsWith('-live.json') ? { display: 'Bicicleta eléctrica barata', url, dePath: '/e-bikes/guenstig', name, type: 'category', primary, secondary, faq } : { url, type: 'category', name, primary, secondary, faq };
  j.pages.push(entry);
  fs.writeFileSync(f, JSON.stringify(j, null, f.endsWith('-live.json') ? 1 : 2) + (f.endsWith('-live.json') ? '' : '\n'));
  console.log(f, 'pages', j.pages.length);
}
console.log(JSON.stringify({ primary, secondary, faq }, null, 0));
