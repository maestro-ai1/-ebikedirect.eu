const P=require('../data/keywords/products.json').products;
const syn=/^(kaufen|preis|preise|guenstig|günstig|bestellen|online|shop|test|e|bike|ebike)$/;
const toks=s=>s.toLowerCase().split(/[^a-z0-9äöüß+]+/).filter(Boolean).filter(t=>!syn.test(t));
const ent=Object.entries(P).map(([slug,e])=>({slug,k:e.primary.keyword,v:e.primary.volume,src:e.primary.source,t:new Set(toks(e.primary.keyword))}));
const out=[];
for(let i=0;i<ent.length;i++)for(let j=i+1;j<ent.length;j++){const a=ent[i],b=ent[j];if(!a.t.size||!b.t.size)continue;
 const inter=[...a.t].filter(x=>b.t.has(x)).length;
 if(inter===a.t.size&&inter===b.t.size)out.push([a,b]);}
console.log(out.length);
for(const [a,b] of out)console.log(a.slug,'|',a.k,a.v,a.src,'\n  ',b.slug,'|',b.k,b.v,b.src);
