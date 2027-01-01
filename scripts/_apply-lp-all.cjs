// Writes the refreshed Semrush rows of .image-work/lp-all/lp-all-<lg>-0.csv into the market bank of that language (same rules as _apply-lp-*.cjs).
const fs = require('fs');
const BANK = { en: 'uk', fr: 'fr', nl: 'nl', es: 'es', it: 'it', pt: 'pt' };
const pl = (l) => { const o = []; let f = '', q = false; for (let i = 0; i < l.length; i++) { const c = l[i]; if (q) { if (c === '"') { if (l[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; } else if (c === '"') q = true; else if (c === ',') { o.push(f); f = ''; } else f += c; } o.push(f); return o; };
const NAMES = { T: 'Transactional', C: 'Commercial', N: 'Navigational', I: 'Informational' };
for (const [lg, dir] of Object.entries(BANK)) {
  const fresh = new Map();
  for (const l of fs.readFileSync(`.image-work/lp-all/lp-all-${lg}-0.csv`, 'utf8').split(/\r?\n/).slice(1)) { if (!l) continue; const p = pl(l); if (/Now/i.test(p[4])) fresh.set(p[0].toLowerCase(), { intent: p[1], vol: +p[2], kd: p[3] }); }
  const bankF = `C:/electric bikes europe/03-keywords/by-market/${dir}/${dir}_master_merged.csv`, keysF = `C:/electric bikes europe/03-keywords/by-market/${dir}/${dir}_refreshed_keys.json`;
  fs.copyFileSync(bankF, `C:/Users/UsER/AppData/Local/Temp/claude/s/876470544565/scratchpad/${dir}_master_merged.csv.bak2`);
  const lines = fs.readFileSync(bankF, 'utf8').split(/\r?\n/); const seen = new Set(); let upd = 0;
  for (let i = 1; i < lines.length; i++) { if (!lines[i]) continue; const p = pl(lines[i]); const f = fresh.get(p[0].toLowerCase()); if (!f) continue; seen.add(p[0].toLowerCase()); p[1] = f.intent.split('').map((c) => NAMES[c]).filter(Boolean).join(', ') || p[1]; p[2] = String(f.vol); p[3] = f.kd; upd++; lines[i] = p.map((x) => (/[",]/.test(x) ? '"' + x.replace(/"/g, '""') + '"' : x)).join(','); }
  let added = 0; for (const [k, f] of fresh) if (!seen.has(k)) { lines.push([/[",]/.test(k) ? '"' + k + '"' : k, '"' + f.intent.split('').map((c) => NAMES[c]).join(', ') + '"', f.vol, f.kd, '', 'lp-all-2027-01-01'].join(',')); added++; }
  fs.writeFileSync(bankF, lines.join('\n'));
  const old = fs.existsSync(keysF) ? JSON.parse(fs.readFileSync(keysF, 'utf8')) : []; fs.writeFileSync(keysF, JSON.stringify([...new Set([...old, ...fresh.keys()])]));
  console.log(lg, 'refreshed', fresh.size, 'updated', upd, 'added', added);
}
