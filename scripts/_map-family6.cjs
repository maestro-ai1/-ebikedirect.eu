const fs=require('fs');const B='C:/electric bikes europe/03-keywords/by-market/de/';
const REF=new Set(JSON.parse(fs.readFileSync(B+'de_refreshed_keys.json','utf8')));
const rows=fs.readFileSync(B+'de_master_merged.csv','utf8').split(/\r?\n/);
const J=JSON.parse(fs.readFileSync('data/keywords/products.json','utf8'));const P=J.products;
const map={'cube-touring-hybrid-one-600':'cube touring','cube-fold-hybrid-540':'cube fold','cube-kathmandu-hybrid-slx-800':'cube kathmandu ebike','cube-cargo-hybrid-comfort-pro-family-800':'cube cargo bike','ktm-macina-lycan-892-800-wh-29-zoll':'ktm lycan','conway-cairon-suv-4-0-800-wh-27-5-zoll':'conway e bike cairon'};
const pl=l=>{const o=[];let f='',q=false;for(let i=0;i<l.length;i++){const c=l[i];if(q){if(c==='"'){if(l[i+1]==='"'){f+='"';i++}else q=false}else f+=c}else if(c==='"')q=true;else if(c===','){o.push(f);f=''}else f+=c}o.push(f);return o};
for(const [s,k] of Object.entries(map)){const l=rows.find(x=>pl(x)[0].toLowerCase()===k);const p=l&&pl(l);if(!p||!REF.has(k)){console.log('SKIP',s,k);continue}
 const used=Object.entries(P).find(([x,e])=>x!==s&&e.primary.keyword===k);if(used){console.log('USED',k,used[0]);continue}
 const old=P[s].primary.keyword;P[s].primary={keyword:k,volume:+p[2],kd:+p[3],intent:'T',source:'bank'};console.log(s,'|',old,'=>',k,p[2],'KD',p[3]);}
fs.writeFileSync('data/keywords/products.json',JSON.stringify(J,null,2));
