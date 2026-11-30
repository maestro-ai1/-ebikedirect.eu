const fs=require('fs');const B='C:/electric bikes europe/03-keywords/by-market/de/';
const REF=new Set(JSON.parse(fs.readFileSync(B+'de_refreshed_keys.json','utf8')));
const P=require('../data/keywords/products.json').products;
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss').replace(/&/g,' ').replace(/\+/g,' plus ');
const toks=s=>norm(s).split(/[^a-z0-9.]+/).filter(Boolean);
const GENERIC=new Set(['e','bike','ebike','elektro','mit','und','fahrrad','pedelec','diamant','herren','damen','kinder']);
const SKIP=/^(wh|zoll|inch|pouces|pro|hybrid|turbo|sport|comp|plus|race|hpc|slx|evo|elite|expert|team|one|sl|ex|st|advance|fe|gen|premium|performance|exc|slt|tm|at)$/;
const fams=new Map();
for(const e of Object.values(P)){if(e.category==='Zubehör')continue;const brand=toks(e.brand).filter(t=>t!=='and');const d=[...new Set(toks(e.name))].filter(t=>!brand.includes(t)&&!GENERIC.has(t)&&!/^\d/.test(t)&&!SKIP.test(t)&&t.length>2);
 const key=brand.join(' ')+'|'+d.slice(0,2).join(' ');const f=fams.get(key)||{brand:brand.join(' '),model:d.slice(0,2).join(' '),n:0,nameBased:0};f.n++;if(e.primary.source!=='bank')f.nameBased++;fams.set(key,f);}
const c=new Set();let used=0;
for(const f of fams.values()){if(!f.nameBased||!f.model)continue;used++;const b=`${f.brand} ${f.model}`;const b1=`${f.brand} ${f.model.split(' ')[0]}`;
 for(const s of ['','kaufen','preis','e bike'])c.add((b+' '+s).trim()); c.add(b1);}
const out=[...c].filter(k=>!REF.has(k));
const chunks=[];for(let i=0;i<out.length;i+=100)chunks.push(out.slice(i,i+100));
fs.writeFileSync('.image-work/de-fam.json',JSON.stringify({chunks}));
console.log('families',fams.size,'with name-based',used,'candidates',c.size,'new',out.length,'chunks',chunks.length);
