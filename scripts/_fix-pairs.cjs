const fs=require('fs');const F='data/keywords/products.json';const j=JSON.parse(fs.readFileSync(F,'utf8'));const P=j.products;
function nameKw(slug){const t=slug.split('-');const o=[];for(let i=0;i<t.length;i++){const a=t[i],b=t[i+1],c=t[i+2];
 if(/^\d+$/.test(a)&&b==='5'&&c==='zoll'){o.push(a+',5');i++;continue;}
 if(/^\d{1,2}$/.test(a)&&/^\d$/.test(b||'')&&!(c==='zoll')){o.push(a+'.'+b);i++;continue;}
 o.push(a);}return o.join(' ')+' kaufen';}
const name=(kw)=>({keyword:kw,volume:0,kd:null,intent:'T',source:'name'});
const log=[];
function swap(plain,variant){const bank=P[variant].primary;const old=P[plain].primary.keyword;P[plain].primary={...bank};const kw=nameKw(variant);P[variant].primary=name(kw);log.push([plain,old,'->',bank.keyword,'bank '+bank.volume],[variant,bank.keyword,'->',kw]);}
swap('cannondale-moterra-4','cannondale-moterra-4-plus');
swap('haibike-adventr-4-600-wh-27-5-zoll','haibike-adventr-4-low-600-wh-27-5-zoll');
swap('haibike-adventr-8-5-800-wh-27-5-zoll','haibike-adventr-8-5-low-800-wh-27-5-zoll');
swap('bulls-sonic-sx-1','bulls-sonic-am-sx-1');
const losers=`focus-jam2-6-8-600-wh-29-zoll gazelle-miss-grace-c7-400-wh-28-zoll gazelle-miss-grace-c7-plus-rt-400-wh-28-zoll ghost-e-asx-abs-low-eq-800-wh-27-5-zoll kalkhoff-image-3-advance-540-wh-27-5-zoll kalkhoff-entice-7-advance-plus-800-wh-27-5-zoll kalkhoff-image-3-excite-600-wh-27-5-zoll kalkhoff-entice-5-advance-plus kettler-e-comfort-p5-rt-545-wh-26-zoll cube-compact-hybrid-540 giant-trance-advanced-eplus-1 gazelle-grenoble-c5-600-wh-28-zoll gazelle-avignon-c380-plus-800-wh-28-zoll`.split(' ');
for(const s of losers){const e=P[s];if(!e){console.log('MISSING',s);continue;}const o=e.primary.keyword;const kw=nameKw(s);e.primary=name(kw);log.push([s,o,'->',kw]);}
fs.writeFileSync(F,JSON.stringify(j,null,2));
for(const l of log)console.log(l.join(' | '));
