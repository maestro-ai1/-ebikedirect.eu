import itProducts from '@/data/keywords/it-products.json';
import { PRODUCTS } from '@/lib/products';
import type { Product } from '@/lib/types';
import { optLabel } from '@/lib/l10n-opts';
import { frRelated } from '@/lib/l10n-product';
import { topicBlocks } from '@/lib/topics';

// Italian (IT database) product pages: keywords (data/keywords/it-products.json), title, description, specs and copy, all built from catalogue data.
// Nothing is invented: every sentence comes from a spec value, the price, or shop terms the owner confirmed. No VAT wording.
export interface ItKw { keyword: string; volume: number; kd: number | null; intent: string }
export interface ItEntry { primary: ItKw & { source: string }; secondary: ItKw[]; faq: ItKw[] }

const MAP = (itProducts as unknown as { products: Record<string, ItEntry> }).products;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const DISP: Record<string, string> = { emtb: 'eMTB', mtb: 'MTB', ktm: 'KTM', qio: 'QiO', abus: 'ABUS', bmx: 'BMX' };
/** "cube reaction pro" -> "Cube reaction pro": the keyword as it is written in a title or heading. */
export const itDisplay = (kw: string) => {
  const w = kw.split(' ').map((x) => DISP[x] || x);
  return DISP[kw.split(' ')[0]] ? w.join(' ') : cap(w.join(' '));
};

export function itEntry(p: Product): ItEntry {
  const e = MAP[p.slug];
  if (e) return e;
  return { primary: { keyword: `comprare ${p.name.toLowerCase()}`, volume: 0, kd: null, intent: 'T', source: 'name' }, secondary: [], faq: [] };
}

const fmt = (n: number) => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n).replace(/\s+/g, ' ');
const fmt2 = (n: number) => new Intl.NumberFormat('it-IT', { style: 'currency', currency: 'EUR' }).format(n).replace(/\s+/g, ' ');

export const IT_CATEGORY_LABEL: Record<string, string> = { 'E-MTB': 'Mountain bike elettrica', 'E-Trekking': 'Bici elettrica trekking', 'E-City': 'Bici elettrica city', 'Speed-Pedelec': 'Speed pedelec', 'Cargo-E-Bike': 'Cargo bike elettrica', 'Falt-E-Bike': 'Bici elettrica pieghevole', 'E-Gravel': 'Bici elettrica gravel', 'E-Kinder': 'Bici elettrica per bambini', 'Zubehör': 'Accessorio' };
const CAT_NOUN: Record<string, string> = { 'E-MTB': 'mountain bike elettrica', 'E-Trekking': 'bici elettrica trekking', 'E-City': 'bici elettrica city', 'Speed-Pedelec': 'speed pedelec', 'Cargo-E-Bike': 'cargo bike elettrica', 'Falt-E-Bike': 'bici elettrica pieghevole', 'E-Gravel': 'bici elettrica gravel', 'E-Kinder': 'bici elettrica per bambini' };

const CATEGORY_TEXT: Record<string, string> = {
  'E-MTB': 'Le mountain bike elettriche uniscono un potente motore centrale a un telaio robusto e a sospensioni per sentieri, sterrati e salite ripide. Contano soprattutto una coppia elevata, una batteria capiente e freni affidabili. I modelli a doppia sospensione offrono più comfort e controllo sul terreno sconnesso; le front sono più leggere e richiedono meno manutenzione.',
  'E-Trekking': 'Le biciclette elettriche da trekking sono pensate per percorrere lunghe distanze su strada e piste ciclabili. Di serie hanno spesso portapacchi, parafanghi e luci, una posizione eretta e una batteria capiente per una grande autonomia. Vanno bene sia per andare al lavoro ogni giorno sia per le gite del fine settimana.',
  'E-City': 'Le biciclette elettriche city rendono più facile l’uso quotidiano in città: posizione eretta, parafanghi, luci e spesso un telaio basso per salire e scendere con facilità. Puntano su comfort, sicurezza e poca manutenzione, e vanno bene per andare al lavoro, fare la spesa o passeggiare.',
  'Speed-Pedelec': 'Le speed pedelec assistono fino a 45 km/h e in molti paesi sono considerate ciclomotori. Di norma richiedono targa, una patente adeguata e il casco, quindi conviene verificare la normativa del luogo in cui si circola. È il modo più rapido di coprire lunghi tragitti verso il lavoro con la forza delle gambe e un motore.',
  'Cargo-E-Bike': 'Le cargo bike elettriche trasportano bambini, spesa o merci con l’aiuto del motore. Il passo lungo e il telaio stabile danno un buon equilibrio, e il motore sostiene il peso. Nella vita di tutti i giorni sostituiscono spesso la seconda auto sui tragitti brevi.',
  'Falt-E-Bike': 'Le biciclette elettriche pieghevoli si ripiegano in un ingombro ridotto ed entrano in treno, nel bagagliaio o in un appartamento. Le ruote piccole e il telaio compatto le rendono pratiche in città, e il motore aiuta in salita e con il vento contrario.',
  'E-Kinder': 'Le biciclette elettriche per bambini e ragazzi hanno un telaio più piccolo, ruote più piccole e un motore con partenza dolce, così i giovani ciclisti circolano in sicurezza con assistenza già dall’età scolare. Un peso contenuto, freni affidabili e la giusta taglia del telaio sono essenziali. La batteria è di solito più piccola che nelle bici per adulti, quindi la bici resta leggera.',
  'E-Gravel': 'Le biciclette elettriche gravel e da corsa uniscono un telaio leggero a un manubrio da corsa, pneumatici da stretti a medi e un motore compatto. Sono più veloci e sportive di una trekking e vanno bene su asfalto, sterrati e uscite lunghe. Molti modelli hanno una batteria piccola e leggera per mantenere la sensazione di una bici da corsa classica.',
};
const WHO_TEXT: Record<string, string> = {
  'E-MTB': 'Il modello è adatto a chi vuole più capacità in salita e giornate più lunghe in natura senza rinunciare al piacere di pedalare.',
  'E-Trekking': 'Il modello è adatto a chi va al lavoro in bici e ai cicloturisti che vogliono comfort, capacità di carico e grande autonomia sui lunghi tragitti.',
  'E-City': 'Il modello è adatto a chi vuole arrivare comodo, sicuro e senza sudare, in città e nei dintorni.',
  'Speed-Pedelec': 'Il modello è adatto a chi va al lavoro e vuole percorrere lunghe distanze con rapidità e rispetta i requisiti di legge per le speed pedelec dove circola.',
  'Cargo-E-Bike': 'Il modello è adatto a famiglie e professionisti che vogliono trasportare bambini o carichi in bici in sicurezza.',
  'Falt-E-Bike': 'Il modello è adatto a chi combina treno, auto e bici e ha poco spazio per riporla.',
  'E-Kinder': 'Il modello è adatto a bambini e ragazzi che vogliono pedalare con assistenza e in sicurezza, e ai genitori attenti a peso, freni e taglia del telaio.',
  'E-Gravel': 'Il modello è adatto a ciclisti sportivi che vogliono arrivare più lontano su asfalto e sterrati, con aiuto in salita e con vento contrario.',
};

// ---------- specs: German catalogue values translated word by word; a value that still contains German is left out of the Italian page
const SPEC_LABEL: Record<string, string> = { Motor: 'Motore', Akku: 'Batteria', Display: 'Display', Schaltung: 'Cambio', Bremsen: 'Freni', Rahmen: 'Telaio', Gabel: 'Forcella', Reifen: 'Pneumatici', 'Laufradgröße': 'Misura ruote', Drehmoment: 'Coppia motore', Gewicht: 'Peso', Reichweite: 'Autonomia', Antrieb: 'Trasmissione', Federweg: 'Escursione sospensioni', Geschwindigkeit: 'Velocità', Sensor: 'Sensore', Bedieneinheit: 'Unità di controllo', App: 'App', 'Gepäckträger': 'Portapacchi', Vorbau: 'Attacco manubrio', Transport: 'Trasporto', 'Passend für': 'Compatibile con', Material: 'Materiale', Farbe: 'Colore', 'Größe': 'Taglia', 'Länge': 'Lunghezza', Inhalt: 'Contenuto', Volumen: 'Volume' };
const RULES: [RegExp, string][] = [
  [/\balle Modelle\b/gi, 'tutti i modelli'], [/\bGravel Reifen\b/gi, 'pneumatici gravel'], [/\bReifen\b/gi, 'pneumatici'],
  [/&quot;|&ldquo;|&rdquo;/g, '"'], [/&amp;/g, '&'], [/&#39;|&rsquo;/g, '’'],
  [/Stufenlose Getriebe-Nabenschaltung/gi, 'cambio al mozzo continuo'], [/Stufenlose/gi, 'continuo'], [/Getriebeschaltung/gi, 'cambio a ingranaggi'], [/Nabenschaltung/gi, 'cambio al mozzo'], [/Kettenschaltung/gi, 'cambio a catena'],
  [/(\d+)[- ]Gang/gi, '$1 rapporti'], [/(\d+) Gänge/gi, '$1 rapporti'], [/mit Riemenantrieb/gi, 'con trasmissione a cinghia'], [/Riemenantrieb/gi, 'trasmissione a cinghia'], [/\(Freilauf\)/gi, '(ruota libera)'], [/\(Rücktrittbremse\)/gi, '(freno a contropedale)'], [/Rücktrittbremse/gi, 'freno a contropedale'],
  [/hydraulische Scheibenbremse/gi, 'freno a disco idraulico'], [/hydraulische Felgenbremse/gi, 'freno a pattini idraulico'], [/Scheibenbremse/gi, 'freno a disco'], [/Felgenbremse/gi, 'freno a pattini'], [/hydraulische/gi, 'idraulici'], [/(\d)\/(\d)[- ]Kolben/gi, '$1/$2 pistoncini'], [/(\d)[- ]Kolben/gi, '$1 pistoncini'],
  [/Mittelmotor/gi, 'motore centrale'], [/Hinterradmotor/gi, 'motore nel mozzo posteriore'], [/Frontmotor/gi, 'motore nel mozzo anteriore'],
  [/mit integrierten Display/gi, 'con display integrato'], [/Farb ?-?Display/gi, 'display a colori'], [/mit Schiebehilfe/gi, 'con aiuto alla spinta'], [/Schiebehilfe/gi, 'aiuto alla spinta'], [/inklusive Mini Remote/gi, 'incluso mini telecomando'],
  [/\(mit Update bis zu (\d+) Nm\)/gi, '(con aggiornamento fino a $1 Nm)'], [/bis zu/gi, 'fino a'], [/\bbis\b/gi, 'fino a'],
  [/Starrgabel/gi, 'forcella rigida'], [/Federgabel/gi, 'forcella ammortizzata'], [/Federweg/gi, 'escursione'], [/\bZoll\b/gi, 'pollici'], [/Steckachse/gi, 'perno passante'], [/Stahlfeder/gi, 'molla in acciaio'], [/Spiralfeder/gi, 'molla elicoidale'], [/Teleskop/gi, 'telescopica'], [/\bLuft\b/gi, 'aria'],
  [/\bohne Akku\b/gi, 'senza batteria'], [/\bmit Akku\b/gi, 'con batteria'], [/\bohne\b/gi, 'senza'], [/\bTiefeinsteiger\b/gi, 'telaio basso'], [/\bDiamant\b/gi, 'telaio a diamante'], [/\bFully\b/gi, 'doppia sospensione'], [/\bTrapez\b/gi, 'telaio a trapezio'],
  [/Lithium[- ]?Ionen/gi, 'ioni di litio'], [/\bStahl\b/gi, 'acciaio'], [/Pannenschutz/gi, 'protezione antiforatura'], [/herausnehmbar(er|e|en)?/gi, 'estraibile'],
  [/\babsenkbar\b/gi, 'con escursione regolabile'], [/Diamantrahmen/gi, 'telaio a diamante'], [/Trapezrahmen/gi, 'telaio a trapezio'], [/Tiefeinstiegsrahmen/gi, 'telaio basso'],
  [/\bAluminium\b/gi, 'alluminio'], [/\bmit\b/gi, 'con'], [/\bund\b/gi, 'e'], [/\binklusive\b/gi, 'incluso'],
];
const GERMAN_LEFT = /([äöüß]|\b(der|die|das|ein|eine|für|nicht|auch|oder|zum|zur|beim|werden|wird|ist|sind|integriert|integrierter|integrierten|Akku|Bremsen|Schaltung|Rahmen|Gepäckträger|Schutzblech|Seitenständer|Aufnahme|Achsaufnahme|Anhänger|Auslieferung|kompatibel|universell|Fahrrad|Mischung|hinten|vorne|Schaft|Fach|Dämpfer)\b|[A-Za-z]{4,}(ung|keit|heit|lich)\b)/;
export function itSpecValue(v: string): string | null {
  let s = v;
  for (const [re, r] of RULES) s = s.replace(re, r);
  s = s.replace(/\s+/g, ' ').trim();
  if (GERMAN_LEFT.test(s)) return null;
  return s.charAt(0).toUpperCase() + s.slice(1);
}
export function itSpecs(p: Product): [string, string][] {
  const out: [string, string][] = [];
  for (const [k, v] of Object.entries(p.specs || {})) {
    const label = SPEC_LABEL[k];
    const val = label ? itSpecValue(v) : null;
    if (label && val) out.push([label, val]);
  }
  return out;
}

const nz = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
/** H1: the product name; when the main keyword is not part of the name, the keyword leads: "Cube nuroad race: Cube Nuroad Hybrid ...". */
export function itH1(p: Product): string {
  const e = itEntry(p);
  if (e.primary.source !== 'bank') return p.name;
  return nz(p.name).includes(nz(e.primary.keyword)) ? p.name : `${itDisplay(e.primary.keyword)}: ${p.name}`;
}

// ---------- title and description
export function itTitle(p: Product): string {
  const e = itEntry(p);
  const lead = e.primary.source === 'bank' && !p.name.toLowerCase().startsWith(e.primary.keyword.toLowerCase()) ? itDisplay(e.primary.keyword) : '';
  const tries = lead ? [`${lead} | ebikedirect.eu`] : [];
  const name = [`${p.name}: acquista | ebikedirect.eu`, `${p.name} | ebikedirect.eu`];
  return [...tries, ...name].find((t) => t.length <= 60) || p.name.slice(0, 60);
}
export function itDescription(p: Product): string {
  const e = itEntry(p);
  const kwLead = e.primary.source === 'bank' && !p.name.toLowerCase().startsWith(e.primary.keyword.toLowerCase()) ? itDisplay(e.primary.keyword) : '';
  const lead = kwLead ? kwLead + ': ' + p.name : p.name;
  const wh = p.batteryStandardWh > 0 ? `, batteria da ${p.batteryStandardWh} Wh` : '';
  const motor = itSpecValue(p.motor) || p.motor.split(' ').slice(0, 3).join(' ');
  const price = fmt(p.price);
  const tries = p.category === 'Zubehör'
    ? [`${lead} a ${price}. Acquisto online, 2 anni di garanzia, 30 giorni per il reso, consegna con spedizioniere.`, `${lead} a ${price}. Acquisto online con 2 anni di garanzia e 30 giorni per il reso.`]
    : [`${lead}, ${motor}${wh}. ${price}, 2 anni di garanzia, consegna con spedizioniere.`, `${lead}${wh}. ${price}, 2 anni di garanzia, 30 giorni per il reso, consegna con spedizioniere.`, `${lead} a ${price}. 2 anni di garanzia, 30 giorni per il reso, consegna con spedizioniere.`];
  let t = tries.find((x) => x.length >= 110 && x.length <= 158) || tries[tries.length - 1];
  if (t.length > 158) t = t.slice(0, 157).replace(/\s+\S*$/, '') + '.';
  if (t.length < 110) t += ' Paghi con carta, bonifico o cripto.';
  return t;
}

// ---------- page content
export interface ItSection { h2: string; blocks: { h3?: string; text: string }[] }
const wc = (s: string) => s.split(/\s+/).filter(Boolean).length;
const frames = (p: Product) => (p.options.frameSizes.length > 1 && p.options.frameSizes.every((x) => x.length < 25) ? `È disponibile nelle taglie del telaio ${p.options.frameSizes.map((x) => optLabel('it', x)).join(', ')}.` : 'La forma e la taglia del telaio le concordiamo con Lei durante la verifica dell’ordine.');

export function buildItContent(p: Product): { lead: string; sections: ItSection[]; faqs: { q: string; a: string }[]; words: number; specs: [string, string][] } {
  const e = itEntry(p);
  const isAcc = p.category === 'Zubehör';
  const noun = isAcc ? 'accessorio' : (CAT_NOUN[p.category] || 'bicicletta elettrica');
  const focus = e.primary.source === 'bank' ? itDisplay(e.primary.keyword) : p.name;
  const specs = itSpecs(p);
  const price = fmt(p.price), crypto = fmt2(p.price * 0.9);
  const wh = p.batteryStandardWh;
  const motor = itSpecValue(p.motor) || p.motor;
  const kwIn = e.primary.source !== 'bank' || nz(p.name).includes(nz(e.primary.keyword));
  const lead0 = isAcc
    ? `${p.name} di ${p.brand}: un accessorio per biciclette elettriche a ${price}. Consegna con spedizioniere, 2 anni di garanzia e 30 giorni per il reso.`
    : `${p.name} di ${p.brand}: una ${noun} con ${motor}${wh ? ` e una batteria da ${wh} Wh` : ''}${p.rangeKm > 0 ? `, autonomia secondo il produttore fino a ${p.rangeKm} km` : ''}. Prezzo: ${price}, consegna con spedizioniere, 2 anni di garanzia.`;
  const lead = kwIn ? lead0 : `${focus}: ${lead0}`;
  const peers = PRODUCTS.filter((x) => x.category === p.category && x.slug !== p.slug);
  const avg = peers.length ? peers.reduce((t, x) => t + x.price, 0) / peers.length : p.price;
  const cheaper = peers.filter((x) => x.price < p.price).length;
  const withWh = peers.filter((x) => x.batteryStandardWh > 0);
  const bigger = withWh.filter((x) => x.batteryStandardWh > wh).length;
  const sections: ItSection[] = [];
  sections.push({
    h2: `${p.name}: panoramica`,
    blocks: [
      { text: `${focus} su ebikedirect.eu: ${isAcc ? `${p.name} di ${p.brand} è un accessorio per biciclette elettriche a ${price}, spedito con spedizioniere e 2 anni di garanzia.` : `questa ${noun} di ${p.brand} monta ${motor}${wh ? ` e una batteria da ${wh} Wh` : ''}. Costa ${price}, con 2 anni di garanzia e 30 giorni per il reso.`}` },
      ...(isAcc ? [] : [{ text: CATEGORY_TEXT[p.category] || '' }, { text: WHO_TEXT[p.category] || '' }]),
    ].filter((b) => b.text),
  });
  if (specs.length) sections.push({ h2: 'Dotazione nel dettaglio', blocks: specs.map(([k, v]) => ({ h3: k, text: `${k}: ${v}.` })) });
  if (!isAcc) {
    sections.push({
      h2: 'In sintesi',
      blocks: [{ text: `Marchio: ${p.brand}. Categoria: ${IT_CATEGORY_LABEL[p.category] || p.category}. Motore: ${motor}.${wh ? ` Batteria: ${wh} Wh.` : ''}${p.torqueNm > 0 ? ` Coppia motore: fino a ${p.torqueNm} Nm.` : ''}${p.weightKg > 0 ? ` Peso: ${p.weightKg} kg.` : ''} Prezzo: ${price}, 2 anni di garanzia, consegna con spedizioniere su appuntamento. ${frames(p)}` }],
    });
  }
  const secs = e.secondary.slice(0, 5).map((s) => s.keyword);
  if (secs.length) {
    const facts = isAcc
      ? [`${p.name} costa ${price}.`, `L’articolo è di ${p.brand}.`, `Si paga con bonifico bancario, carta, Apple Pay, Google Pay o cripto; in cripto il prezzo è ${crypto} (10 % di sconto).`, '2 anni di garanzia e 30 giorni per il reso.', 'La consegna avviene con spedizioniere; costi e tempi si vedono alla conclusione dell’acquisto.']
      : [`Costa ${price}; si può pagare con bonifico bancario, carta, Apple Pay, Google Pay o cripto (${crypto} con il 10 % di sconto).`, `Il motore è un ${motor}${p.torqueNm > 0 ? ` con una coppia fino a ${p.torqueNm} Nm` : ''}.`, wh ? `La batteria ha una capacità di ${wh} Wh${p.rangeKm > 0 ? `, e il produttore indica un’autonomia fino a ${p.rangeKm} km` : ''}.` : 'La capacità della batteria è indicata nelle specifiche qui sopra.', frames(p), 'Consegna con spedizioniere e sponda idraulica, 2 anni di garanzia e 30 giorni per il reso.'];
    const keys = isAcc ? (['price', 'brands', 'range', 'cheapest', 'delivery'] as const) : (['price', 'motor', 'battery', 'frame', 'delivery'] as const);
    const labels = isAcc ? ['Prezzo', 'Marchio', 'Pagamento', 'Garanzia e reso', 'Consegna'] : ['Prezzo', 'Motore', 'Batteria', 'Taglie del telaio', 'Consegna e garanzia'];
    sections.push({ h2: 'Prezzo, motore, batteria e consegna', blocks: topicBlocks(secs, facts.map((text, i) => ({ key: keys[i], label: labels[i], text })), 'it', isAcc ? [p.brand] : [p.brand, p.name]) });
  }
  if (!isAcc && peers.length >= 3) {
    const diff = ((p.price - avg) / avg) * 100;
    const pos = `In questa categoria il negozio offre altri ${peers.length} modelli. Con ${price}, questa bici è ${Math.abs(Math.round(diff)) < 3 ? 'vicina alla media' : diff > 0 ? `circa il ${Math.round(diff)} % sopra la media` : `circa il ${Math.abs(Math.round(diff))} % sotto la media`} di ${fmt(avg)}; ${cheaper} di questi modelli costano meno.`;
    const bat = wh > 0 && withWh.length >= 3 ? ` La batteria da ${wh} Wh è ${bigger === 0 ? 'la più grande' : bigger < withWh.length / 3 ? 'una delle più grandi' : bigger < (withWh.length * 2) / 3 ? 'di dimensioni medie' : 'piuttosto compatta'} della categoria; ${bigger} modelli hanno una capacità maggiore.` : '';
    sections.push({ h2: 'Prezzo e batteria a confronto', blocks: [{ text: pos + bat }] });
  }
  sections.push({
    h2: 'Prezzo, pagamento, consegna e garanzia',
    blocks: [{ text: `Il prezzo è ${price}. Si paga con bonifico bancario, carta, Apple Pay o Google Pay e i dati di pagamento arrivano via e-mail dopo l’ordine; in cripto il prezzo è ${crypto} (10 % di sconto). ${p.price < 1000 ? 'Si aggiunge un costo fisso di trasporto di 49 €; da un ordine di 1.000 € la consegna è gratuita.' : 'Per questo importo d’ordine la consegna è gratuita.'} L’articolo viene consegnato con spedizioniere su appuntamento. Si applicano 2 anni di garanzia e 30 giorni per il reso.` }],
  });
  const faqKw = e.faq.slice(0, 5).map((f) => f.keyword);
  const base = isAcc
    ? [
      { q: `Quanto costa ${p.name}?`, a: `${p.name} costa ${price}. Pagando in cripto il prezzo è ${crypto} (10 % di sconto).` },
      { q: 'Questo articolo va bene per qualsiasi bicicletta elettrica?', a: 'Dipende dalle misure di montaggio. Prima di ordinare controlli diametro, fissaggio e spazio sulla sua bici; per dubbi scriva a sales@ebikedirect.eu.' },
      { q: 'Di che marchio è l’articolo?', a: `L’articolo è di ${p.brand}.` },
      { q: 'Quali garanzie e quale diritto di reso si applicano?', a: 'Si applicano 2 anni di garanzia e 30 giorni per il reso.' },
      { q: 'Come si paga l’articolo?', a: `Si paga con bonifico bancario, carta, Apple Pay, Google Pay o cripto, e i dati di pagamento arrivano via e-mail dopo l’ordine. Con la cripto risparmia il 10 %, cioè ${fmt2(p.price * 0.1)} su questo articolo.` },
    ]
    : [
      { q: 'Quanto costa questa bicicletta?', a: `${price}${p.price < 1000 ? ', più il costo fisso di trasporto di 49 € per ordini inferiori a 1.000 €' : ', consegna gratuita'}. Pagando in cripto il prezzo è ${crypto}.` },
      { q: 'Che motore monta questa bicicletta?', a: `${motor}${p.torqueNm > 0 ? `, con una coppia fino a ${p.torqueNm} Nm` : ''}. Il motore spinge una ${noun}${wh ? ` con batteria da ${wh} Wh` : ''} di ${p.brand}.` },
      { q: 'Che capacità ha la batteria?', a: wh ? `La batteria ha una capacità di ${wh} Wh${p.rangeKm > 0 ? `, e il produttore indica un’autonomia fino a ${p.rangeKm} km` : ''}.` : 'La capacità della batteria è indicata nelle specifiche.' },
      { q: 'In quali taglie è disponibile questa bicicletta?', a: frames(p) },
      { q: 'Questa bicicletta è disponibile subito?', a: 'Sì, è in magazzino. Viene consegnata con spedizioniere e sponda idraulica su appuntamento; si applicano 2 anni di garanzia e 30 giorni per il reso.' },
    ];
  const faqs = base.map((f, i) => (faqKw[i] ? { q: `${itDisplay(faqKw[i])}: ${f.q}`, a: f.a } : f));
  const words = sections.reduce((t, s) => t + wc(s.h2) + s.blocks.reduce((b, bl) => b + wc(bl.text) + (bl.h3 ? wc(bl.h3) : 0), 0), 0) + faqs.reduce((t, f) => t + wc(f.q) + wc(f.a), 0);
  return { lead, sections, faqs, words, specs };
}

export const itRelated = frRelated;
