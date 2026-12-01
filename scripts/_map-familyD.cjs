const fs=require('fs');const B='C:/electric bikes europe/03-keywords/by-market/de/';
const REF=new Set(JSON.parse(fs.readFileSync(B+'de_refreshed_keys.json','utf8')));
const rows=fs.readFileSync(B+'de_master_merged.csv','utf8').split(/\r?\n/);
const J=JSON.parse(fs.readFileSync('data/keywords/products.json','utf8'));const P=J.products;
const map={'hercules-nos-fs-4-1-800-wh-29':'hercules nos e bike','kalkhoff-endeavour-l-move-400-wh-29-zoll':'kalkhoff endeavour move','kalkhoff-endeavour-l-season-400-wh-29-zoll':'kalkhoff endeavour season','kalkhoff-endeavour-l-touring-400-wh-29-zoll':'kalkhoff endeavour touring','kalkhoff-image-3-excite-600-wh-27-5-zoll':'kalkhoff image excite','kalkhoff-image-5-plus-move-kiox-300-800-wh':'kalkhoff image move','kettler-e-traveller-gold-px5-rt-600-wh-28-zoll':'kettler traveller gold','kettler-e-comfort-px5-rt-800-wh-26-zoll':'kettler comfort e bike'};
const pl=l=>{const o=[];let f='',q=false;for(let i=0;i<l.length;i++){const c=l[i];if(q){if(c==='"'){if(l[i+1]==='"'){f+='"';i++}else q=false}else f+=c}else if(c==='"')q=true;else if(c===','){o.push(f);f=''}else f+=c}o.push(f);return o};
for(const [s,k] of Object.entries(map)){const l=rows.find(x=>pl(x)[0].toLowerCase()===k);const p=l&&pl(l);if(!p||!REF.has(k)){console.log('SKIP',s,k);continue}
 const used=Object.entries(P).find(([x,e])=>x!==s&&e.primary.keyword===k);if(used){console.log('USED',k,used[0]);continue}
 const old=P[s].primary.keyword;P[s].primary={keyword:k,volume:+p[2],kd:+p[3],intent:'T',source:'bank'};console.log(s,'|',old,'=>',k,p[2],'KD',p[3]);}
fs.writeFileSync('data/keywords/products.json',JSON.stringify(J,null,2));
