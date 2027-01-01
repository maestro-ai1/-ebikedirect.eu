// Adds every landing page of .image-work/lp-select.json (produced by _lp-select.cjs) to data/keywords/<lg>.json and <lg>-live.json.
const fs = require('fs');
const SEL = JSON.parse(fs.readFileSync('.image-work/lp-select.json', 'utf8'));
const DE = { cheap: '/e-bikes/guenstig', fully: '/e-bikes/e-fully-mtb', light: '/e-bikes/leichte-carbon-e-bikes', wheel: '/e-bikes/radgroesse', crossbike: '/e-bikes/e-crossbikes' };
const P = { en: '/electric-bikes/', fr: '/velos-electriques/', nl: '/elektrische-fietsen/', es: '/bicicletas-electricas/', it: '/biciclette-elettriche/' };
const M = {
  en: { cheap: ['cheap-electric-bikes', 'Cheap electric bikes', 'Cheap electric bike'], fully: ['electric-mountain-bikes-full-suspension', 'Full-suspension electric mountain bikes', 'Electric full suspension MTB'], light: ['lightweight-electric-bikes', 'Lightweight electric bikes', 'Lightweight electric bike'], wheel: ['20-inch-electric-bikes', 'Electric bikes by wheel size', '20 inch electric bike'], crossbike: ['electric-cross-bikes', 'Electric cross bikes', 'Electric cross bike'] },
  fr: { cheap: ['velo-electrique-prix', 'Vélos électriques pas chers', 'Vélo électrique prix'], fully: ['vtt-electrique-tout-suspendu', 'VTT électriques tout suspendus', 'VTT électrique tout suspendu'], light: ['velo-electrique-leger', 'Vélos électriques légers', 'Vélo électrique léger'], wheel: ['velo-electrique-20-pouces', 'Vélos électriques par taille de roue', 'Vélo électrique 20 pouces'], crossbike: ['velo-electrique-cross', 'Vélos électriques cross', 'Vélo électrique cross'] },
  nl: { light: ['lichtgewicht-elektrische-fiets', 'Lichte elektrische fietsen', 'Lichtgewicht elektrische fiets'], wheel: ['elektrische-fiets-24-inch', 'Elektrische fietsen per wielmaat', 'Elektrische fiets 24 inch'], crossbike: ['elektrische-crossfiets', 'Elektrische crossfietsen', 'Elektrische crossfiets'] },
  es: { fully: ['bicicleta-electrica-doble-suspension', 'Bicicletas eléctricas de doble suspensión', 'Bicicleta eléctrica doble suspensión'], light: ['bicicletas-electricas-ligeras', 'Bicicletas eléctricas ligeras', 'Bicicletas eléctricas ligeras'], wheel: ['bicicleta-electrica-20-pulgadas', 'Bicicletas eléctricas por tamaño de rueda', 'Bicicleta eléctrica 20 pulgadas'], crossbike: ['bicicleta-cross-electrica', 'Bicicletas eléctricas cross', 'Bicicleta cross eléctrica'] },
  it: { fully: ['bici-elettrica-biammortizzata', 'Bici elettriche biammortizzate', 'Bici elettrica biammortizzata'], light: ['bici-elettrica-leggera', 'Bici elettriche leggere', 'Bici elettrica leggera'], wheel: ['bici-elettrica-20-pollici', 'Bici elettriche per misura delle ruote', 'Bici elettrica 20 pollici'], crossbike: ['biciclette-elettriche-cross', 'Bici elettriche cross', 'Biciclette elettriche cross'] },
};
const it = (i) => (/T/.test(i) ? 'T' : /C/.test(i) ? 'C' : 'I');
const kw = (r) => ({ keyword: r.keyword, intent: it(r.intent), volume: r.volume, kd: r.kd });
const created = [];
for (const [lg, pages] of Object.entries(M)) {
  for (const [tp, [slug, name, display]] of Object.entries(pages)) {
    const sel = SEL[lg][tp]; if (!sel || !sel.primary || sel.primary.volume < 100) { console.log('SKIP', lg, tp, sel ? 'primary volume ' + sel.primary.volume : 'no keyword'); continue; }
    const url = `${P[lg]}${slug}/`;
    for (const f of [`data/keywords/${lg}.json`, `data/keywords/${lg}-live.json`]) {
      const j = JSON.parse(fs.readFileSync(f, 'utf8'));
      if (j.pages.some((p) => p.url === url)) { console.log('exists', f, url); continue; }
      const live = f.endsWith('-live.json');
      const e = live ? { display, url, dePath: DE[tp], name, type: 'category', primary: kw(sel.primary), secondary: sel.secondary.map(kw), faq: sel.faq.map(kw) } : { url, type: 'category', name, primary: kw(sel.primary), secondary: sel.secondary.map(kw), faq: sel.faq.map(kw) };
      j.pages.push(e); fs.writeFileSync(f, JSON.stringify(j, null, live ? 1 : 2) + (live ? '' : '\n'));
    }
    created.push(`${lg} ${tp} ${url} | ${sel.primary.keyword} ${sel.primary.volume} | S${sel.secondary.length} F${sel.faq.length}`);
  }
}
console.log(created.join('\n'), '\ncreated', created.length);
