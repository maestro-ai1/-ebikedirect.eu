const fs=require('fs');const B='C:/electric bikes europe/03-keywords/by-market/de/';
const REF=new Set(JSON.parse(fs.readFileSync(B+'de_refreshed_keys.json','utf8')));
const rows=fs.readFileSync(B+'de_master_merged.csv','utf8').split(/\r?\n/);
const J=JSON.parse(fs.readFileSync('data/keywords/products.json','utf8'));const P=J.products;
const map={'ktm-macina-urbanator-sx-400-wh-28-zoll':'ktm macina urbanator','ktm-macina-joy-400-wh-29-zoll':'ktm macina joy','orbea-urrun-20-630-wh-29-zoll':'orbea urrun e bike','orbea-rise-sl-m20-630w-630-wh-29-zoll':'orbea rise m20 kaufen','orbea-rise-sl-h30-540-wh-29-zoll':'orbea rise h30 e bike','qio-compact-cx5x-800-wh-20-zoll':'qio compact cx5x','qio-compact-px5-plus-800-wh-20-zoll':'qio compact px5','raymon-tourray-ultimate-800-800-wh-27-5-zoll':'raymon tourray ultimate','raymon-tourray-ultra-800-800-wh-27-5-zoll':'raymon tourray ultra','raymon-tarok-pro-700-wh-29':'raymon tarok kaufen','raymon-tarok-ultra-700-wh-29':'raymon tarok ultra kaufen','raymon-tavano-comp-800-wh-27-5-zoll':'raymon tavano','raymon-korak-pro-800-wh-29-zoll':'raymon korak'};
const pl=l=>{const o=[];let f='',q=false;for(let i=0;i<l.length;i++){const c=l[i];if(q){if(c==='"'){if(l[i+1]==='"'){f+='"';i++}else q=false}else f+=c}else if(c==='"')q=true;else if(c===','){o.push(f);f=''}else f+=c}o.push(f);return o};
for(const [s,k] of Object.entries(map)){const l=rows.find(x=>pl(x)[0].toLowerCase()===k);const p=l&&pl(l);if(!p||!REF.has(k)){console.log('SKIP',s,k);continue}
 const used=Object.entries(P).find(([x,e])=>x!==s&&e.primary.keyword===k);if(used){console.log('USED',k,used[0]);continue}
 const old=P[s].primary.keyword;P[s].primary={keyword:k,volume:+p[2],kd:+p[3],intent:'T',source:'bank'};console.log(s,'|',old,'=>',k,p[2],'KD',p[3]);}
fs.writeFileSync('data/keywords/products.json',JSON.stringify(J,null,2));
