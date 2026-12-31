// Adds the Italian price/cheap e-bikes landing page (German original /e-bikes/guenstig) with keywords refreshed in Semrush db=it on 2026-12-31.
const fs = require('fs');
const pl = (l) => { const o = []; let f = '', q = false; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '"') { if (l[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; } else if (c === '"') q = true; else if (c === ',') { o.push(f); f = ''; } else f += c; } o.push(f); return o; };
const fresh = new Map();
for (const l of fs.readFileSync('.image-work/lp-it/lp-it-0.csv', 'utf8').split(/\r?\n/).slice(1)) { if (!l) continue; const p = pl(l); fresh.set(p[0].toLowerCase(), { intent: p[1], volume: +p[2], kd: +p[3] }); }
const kw = (k) => { const f = fresh.get(k); if (!f) throw new Error('not refreshed: ' + k); return { keyword: k, intent: f.intent, volume: f.volume, kd: f.kd }; };
const primary = kw('prezzi delle biciclette elettriche');
const secondary = ['prezzo delle biciclette elettriche', 'prezzi delle bici elettriche', 'bici elettrica a poco prezzo', 'miglior bici elettrica qualità prezzo', 'prezzi bici elettriche'].map(kw);
const faq = ['bici elettrica costo', 'bicicletta elettrica costo'].map(kw);
const url = '/biciclette-elettriche/prezzi-biciclette-elettriche/';
const name = 'Bici elettriche economiche';
for (const f of ['data/keywords/it.json', 'data/keywords/it-live.json']) {
  const j = JSON.parse(fs.readFileSync(f, 'utf8'));
  if (j.pages.some((p) => p.url === url)) { console.log(f, 'already has the page'); continue; }
  const entry = f.endsWith('-live.json') ? { display: 'Prezzi delle biciclette elettriche', url, dePath: '/e-bikes/guenstig', name, type: 'category', primary, secondary, faq } : { url, type: 'category', name, primary, secondary, faq };
  j.pages.push(entry);
  fs.writeFileSync(f, JSON.stringify(j, null, f.endsWith('-live.json') ? 1 : 2) + (f.endsWith('-live.json') ? '' : '\n'));
  console.log(f, 'pages', j.pages.length);
}
console.log(JSON.stringify({ primary, secondary, faq }, null, 0));
