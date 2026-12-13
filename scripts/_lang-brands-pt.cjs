// English (UK database) batch 2 selection: brand pages (every stocked brand + 3 motor makers), accessory group pages and the brands hub.
// Brand pages take clean brand + category keywords only (brand token + bike vocabulary, no model names, no other brand, no guard words).
// usage: node scripts/_lang-brands-en.cjs   -> adds the pages to data/keywords/en-live.json
const fs = require('fs');
const lang = 'pt';
const root = 'C:/electric bikes europe';
const plan = require('./_lang-plan.cjs')[lang];
const prodMap = require('../data/keywords/products.json').products;
const live = JSON.parse(fs.readFileSync(`data/keywords/${lang}-live.json`, 'utf8'));
live.pages = live.pages.filter((p) => !/^\/(marcas|acessorios)\//.test(p.url));
const nk = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim().split(' ').sort().join(' ');
const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const pl = (l) => { const o = []; let f = '', q = false; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '"') { if (l[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; } else if (c === '"') q = true; else if (c === ',') { o.push(f); f = ''; } else f += c; } o.push(f); return o; };
const IT = (x) => (/Transactional/.test(x) ? 'T' : /Commercial/.test(x) ? 'C' : /Navigational/.test(x) ? 'N' : /Informational/.test(x) ? 'I' : '-');
const GUARD = new RegExp(plan.guard, 'i');
const cfg = require(root + '/02-site-architecture/cfg_pt.js');
const REF = process.env.REFRESHED_ONLY ? new Set(JSON.parse(fs.readFileSync('C:/electric bikes europe/03-keywords/by-market/pt/pt_refreshed_keys.json', 'utf8'))) : null;
const bank = [];
for (const l of fs.readFileSync(`${root}/03-keywords/by-market/${plan.bankDir}/${plan.bankDir}_master_merged.csv`, 'utf8').split(/\r?\n/).slice(1)) {
  if (!l) continue; const p = pl(l); const kd = p[3] === '' ? null : +p[3]; const vol = +p[2] || 0;
  if (kd === null || kd > (process.env.KD30 && vol >= 1000 ? 30 : 28) || vol < Math.min(plan.floor, 10)) continue;
  if (REF && !REF.has(p[0].toLowerCase())) continue;
  bank.push({ keyword: p[0].toLowerCase(), intent: IT(p[1]), volume: vol, kd });
}
bank.sort((a, b) => b.volume - a.volume);
const used = new Set();
for (const p of live.pages) for (const k of [p.primary, ...p.secondary, ...p.faq]) if (k) used.add(nk(k.keyword));
const VOC = new RegExp('^(' + plan.vocab + ')$', 'i');
const BADTAIL = new Set(['para', 'com', 'em', 'de', 'o', 'a', 'os', 'as', 'e', 'um', 'uma', 'da', 'do']);
const NOTSOLD = new RegExp(plan.notSold, 'i');
const brands = [...new Set(Object.values(prodMap).filter((p) => p.category !== 'Zubehör').map((p) => p.brand))].sort();
const slug = (b) => b.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/&/g, ' und ').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const display = (kw, brandName) => {
  let s = kw.replace(/\bktm\b/, 'KTM').replace(/\bqio\b/, 'QiO').replace(/\bmtb\b/, 'MTB').replace(/\bemtb\b/, 'eMTB');
  const bn = brandName.replace(/^(Bosch|Shimano|Yamaha) .*$/, '$1');
  if (/riese/i.test(bn)) s = s.replace(/riese (and |&)?m(ü|u)ller/i, 'Riese & Müller');
  else if (bn) s = s.replace(new RegExp('\\b' + norm(bn).replace(/[&.]/g, '').replace(/\s+/g, ' ') + '\\b', 'i'), bn);
  return cap(s);
};
const entries = [];
const brandDefs = brands.map((b) => ({ name: b, url: `/marcas/${slug(b)}/`, dePath: `/marken/${slug(b)}`, toks: norm(b).replace(/&/g, ' ').split(/[^a-z0-9]+/).filter(Boolean).filter((x) => x !== 'und'), extra: '' }));
brandDefs.push({ name: 'Bosch motoren', brandName: 'Bosch', url: '/marcas/bosch/', dePath: '/marken/bosch', toks: ['bosch'], extra: 'motor|motoren|middenmotor|systeem|performance|line|cx|active|smart|accu|kiox|nyon|purion|cargo|speed|sx|gen|gen4|gen5' });
brandDefs.push({ name: 'Shimano STEPS', brandName: 'Shimano', url: '/marcas/shimano/', dePath: '/marken/shimano', toks: ['shimano'], extra: 'steps|ep8|ep801|motor|motoren|middenmotor|accu|e6100|e7000|e8000' });
brandDefs.push({ name: 'Yamaha motoren', brandName: 'Yamaha', url: '/marcas/yamaha-motor/', dePath: '/marken/yamaha-motor', toks: ['yamaha'], extra: 'motor|motoren|middenmotor|accu|pw|pwx|syncdrive' });
const otherBrandRe = (self) => new RegExp('\\b(' + brands.concat(['bosch', 'shimano', 'yamaha', 'nakamura', 'decathlon', 'raleigh', 'carrera', 'sparta', 'batavus', 'qwic', 'cortina', 'koga']).filter((b) => !self.toks.includes(norm(b).split(/[^a-z0-9]+/)[0])).map((b) => norm(b).replace(/[&]/g, ' ').trim().split(/\s+/)[0]).filter((x) => x && x !== 'und').join('|') + ')\\b', 'i');
for (const d of brandDefs) {
  const bn = d.brandName || d.name;
  const others = otherBrandRe(d);
  const extraRe = d.extra ? new RegExp('^(' + d.extra + ')$', 'i') : null;
  const pool = bank.filter((r) => {
    if (GUARD.test(r.keyword) || (cfg.RETAIL && cfg.RETAIL.test(r.keyword)) || (cfg.JUNK && cfg.JUNK.test(r.keyword) && !/kettler/.test(r.keyword)) || NOTSOLD.test(r.keyword)) return false;
    if (used.has(nk(r.keyword))) return false;
    const k = norm(r.keyword); const tk = k.split(/[^a-z0-9]+/).filter(Boolean);
    if (new Set(tk).size !== tk.length) return false;
    if (BADTAIL.has(tk[tk.length - 1])) return false;
    if (!d.toks.every((t) => tk.includes(t) || (t === 'muller' && tk.includes('mueller')))) return false;
    if (others.test(k.replace(new RegExp(d.toks.join('|'), 'g'), ' '))) return false;
    return tk.every((t) => d.toks.includes(t) || VOC.test(t) || (extraRe && extraRe.test(t)) || (/riese/i.test(bn) && /^(muller|mueller|riese)$/.test(t)));
  });
  const tcAll = pool.filter((r) => r.intent === 'T' || r.intent === 'C').sort((a, b) => b.volume - a.volume); const bT = tcAll.find((r) => r.intent === 'T'); const bestTC = tcAll.length ? (bT && bT.volume * 2 >= tcAll[0].volume ? bT : tcAll[0]) : null;
  const bestN = pool.find((r) => r.intent === 'N');
  let primary = (bestTC && bestN && bestN.volume >= bestTC.volume * 2 && bestN.volume >= 500) ? bestN : (bestTC || pool[0] || null);
  let source = 'bank';
  if (!primary) { primary = { keyword: norm(bn).replace(/&/g, ' ').replace(/\s+/g, ' ').trim() + ' bicicleta elétrica', intent: 'T', volume: 0, kd: null }; source = 'name'; }
  else used.add(nk(primary.keyword));
  const sec = [], faq = [];
  if (source === 'bank') {
    for (const r of pool) { if (sec.length >= 5) break; if (!used.has(nk(r.keyword)) && (r.intent === 'T' || r.intent === 'C')) { sec.push(r); used.add(nk(r.keyword)); } }
    for (const r of pool) { if (faq.length >= 5) break; if (!used.has(nk(r.keyword))) { faq.push(r); used.add(nk(r.keyword)); } }
  }
  const disp = source === 'name' ? bn + ' bicicleta elétrica' : display(primary.keyword, bn);
  entries.push({ display: disp, url: d.url, dePath: d.dePath, name: d.name, type: 'brand', source, primary: { ...primary, source }, secondary: sec, faq });
}
// ---- accessory groups
const BIKE = '(bicicleta|bicicletas|ebike|e-bike|el[eé]tric)';
const ACC = [
  { url: '/acessorios/cadeados/', de: 'schloesser', name: 'Cadeados para bicicleta', rel: '(cadeado|cadeados|antirroubo)', ex: '(mota|porta|casa|scooter|alarme|mala)' },
  { url: '/acessorios/capacetes/', de: 'helme', name: 'Capacetes para bicicleta', rel: '(capacete|capacetes)', ex: '(mota|scooter|esqui|crian|camara|bluetooth|trotinete)' },
  { url: '/acessorios/bolsas-cestos/', de: 'taschen-koerbe', name: 'Bolsas e cestos', rel: '(bolsa|bolsas|cesto|cestos|alforge|alforges)', ex: '(mota|cao|crian|mochila|compras)' },
  { url: '/acessorios/porta-bagagens-reboques/', de: 'gepaecktraeger-anhaenger', name: 'Porta-bagagens e reboques', rel: '(porta bagagens|porta-bagagens|reboque|reboques|cadeirinha)', ex: '(carro|tejadilho|engate|mota|caravana)' },
  { url: '/acessorios/guarda-lamas-descansos/', de: 'schutzbleche-staender', name: 'Guarda-lamas e descansos', rel: '(guarda lamas|guarda-lamas|descanso|descansos)', ex: '(carro|mota|scooter|crian)' },
  { url: '/acessorios/suporte-telemovel/', de: 'handyhalter', name: 'Suportes para telemóvel', rel: '(suporte telemovel|suporte telemóvel|suporte telefone|suporte smartphone)', ex: '(mota|carro|secretaria)' },
  { url: '/acessorios/ferramentas-manutencao/', de: 'werkzeug-pflege', name: 'Ferramentas e manutenção', rel: '(ferramentas|multiferramenta|kit reparacao|kit reparação|lubrificante|limpeza|bomba|enchedor|remendo)', ex: '(carro|mota|scooter|piscina|jardim|compressor)' },
  { url: '/acessorios/chuva-roupa/', de: 'regenschutz-bekleidung', name: 'Chuva e vestuário', rel: '(impermeavel|impermeável|poncho|cobre sapatos|casaco chuva|capa chuva)', ex: '(mota|carro|bebe|carrinho|tenda)' },
  { url: '/acessorios/luzes/', de: 'beleuchtung', name: 'Luzes para bicicleta', rel: '(luz|luzes|farol|farolim|iluminacao|iluminação)', ex: '(mota|carro|capacete|frontal|festa)' },
  { url: '/acessorios/selins-guiadores/', de: 'sattel-lenker', name: 'Selins e guiadores', rel: '(selim|selins|guiador|guiadores|avanço)', ex: '(mota|cavalo|bolsa|capa|scooter)' },
  { url: '/acessorios/ciclocomputadores-gps/', de: 'gps-fahrradcomputer', name: 'Ciclocomputadores e GPS', rel: '(ciclocomputador|gps bicicleta|velocimetro|velocímetro|conta quilometros)', ex: '(carro|mota|relogio|corrida|golf|cao|barco)' },
  { url: '/acessorios/pedais/', de: 'pedale', name: 'Pedais para bicicleta', rel: '(pedal|pedais)', ex: '(carro|mota|scooter|trainer|cesto|sem pedais|balance|crian)' },
  { url: '/acessorios/', de: null, name: 'Acessórios para bicicletas elétricas', rel: '(acessorios|acessórios|acessorio|acessório)', ex: '(mota|carro|scooter|cozinha|capa telemovel)' },
];
for (const a of ACC) {
  const rel = new RegExp(a.rel, 'i'), ex = new RegExp(a.ex, 'i'), bike = new RegExp(BIKE, 'i');
  const pool = bank.filter((r) => rel.test(r.keyword) && !ex.test(r.keyword) && bike.test(r.keyword) && !(GUARD.test(r.keyword) && !/helmet|lock|light|bell|trailer/.test(a.rel)) && !(cfg.RETAIL && cfg.RETAIL.test(r.keyword)) && !(cfg.JUNK && cfg.JUNK.test(r.keyword)) && !NOTSOLD.test(r.keyword) && !(a.url === '/acessorios/' && new RegExp(plan.brands, 'i').test(r.keyword)) && !used.has(nk(r.keyword)));
  const clean = pool.filter((r) => !/(usad|opini|review|test|vs|aluguer|leasing|gratis)/i.test(r.keyword));
  const primary = clean.find((r) => r.intent === 'T') || clean.find((r) => r.intent === 'C') || clean[0] || null;
  if (primary) used.add(nk(primary.keyword));
  const sec = [], faq = [];
  for (const r of clean) { if (sec.length >= 5) break; if (!used.has(nk(r.keyword)) && (r.intent === 'T' || r.intent === 'C')) { sec.push(r); used.add(nk(r.keyword)); } }
  for (const r of clean) { if (faq.length >= 5) break; if (!used.has(nk(r.keyword))) { faq.push(r); used.add(nk(r.keyword)); } }
  const source = primary ? 'bank' : 'name';
  const prim = primary || { keyword: a.name.toLowerCase(), intent: 'T', volume: 0, kd: null };
  entries.push({ display: primary ? display(primary.keyword, '') : a.name, url: a.url, dePath: a.de ? '/zubehoer/' + a.de : '/zubehoer', name: a.name, type: 'accessory', source, primary: { ...prim, source }, secondary: sec, faq });
}
// ---- brands hub
{
  const rows=[];
  for (const r of bank) { if (/^(melhores |top )?marcas (de )?(bicicletas?|e ?bikes?|ebike)( el[eé]tricas?)?$|^marcas (de )?(bicicletas?|e ?bikes?) el[eé]tricas?$|^fabricantes (de )?bicicletas el[eé]tricas$/.test(r.keyword)) { if (!used.has(nk(r.keyword)) && (r.intent==='C'||r.intent==='T')) rows.push(r); } }
  const primary = rows[0];
  if (primary) {
    const rest = rows.slice(1);
    entries.push({ display: display(primary.keyword, ''), url: '/marcas/', dePath: '/marken', name: 'Marcas', type: 'hub', source: 'bank', primary: { ...primary, source: 'bank' }, secondary: rest.slice(0,5), faq: [] });
  } else entries.push({ display: 'Marcas de bicicletas elétricas', url: '/marcas/', dePath: '/marken', name: 'Marcas', type: 'hub', source: 'name', primary: { keyword: 'marcas de bicicletas elétricas', intent: 'T', volume: 0, kd: null, source: 'name' }, secondary: [], faq: [] });
}
for (const e of entries) { const i = live.pages.findIndex((x) => x.url === e.url); if (i >= 0) live.pages[i] = e; else live.pages.push(e); }
fs.writeFileSync(`data/keywords/${lang}-live.json`, JSON.stringify(live, null, 1));
for (const e of entries) console.log(e.type.padEnd(9), e.url.padEnd(40), e.source.padEnd(5), '|', e.display, '|', e.primary.keyword, e.primary.volume + '/' + e.primary.intent, '| S', e.secondary.length, 'F', e.faq.length);
