import nlProducts from '@/data/keywords/nl-products.json';
import { PRODUCTS } from '@/lib/products';
import type { Product } from '@/lib/types';
import { optLabel } from '@/lib/l10n-opts';
import { frRelated } from '@/lib/l10n-product';
import { topicBlocks } from '@/lib/topics';

// Dutch (NL database) product pages: keywords (data/keywords/nl-products.json), title, description, specs and copy, all built from catalogue data.
// Nothing is invented: every sentence comes from a spec value, the price, or shop terms the owner confirmed. No VAT wording.
export interface NlKw { keyword: string; volume: number; kd: number | null; intent: string }
export interface NlEntry { primary: NlKw & { source: string }; secondary: NlKw[]; faq: NlKw[] }

const MAP = (nlProducts as unknown as { products: Record<string, NlEntry> }).products;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const DISP: Record<string, string> = { emtb: 'eMTB', mtb: 'MTB', ktm: 'KTM', qio: 'QiO', abus: 'ABUS', bmx: 'BMX' };
/** "cube reaction pro" -> "Cube reaction pro": the keyword as it is written in a title or heading. */
export const nlDisplay = (kw: string) => {
  const w = kw.split(' ').map((x) => DISP[x] || x);
  return DISP[kw.split(' ')[0]] ? w.join(' ') : cap(w.join(' '));
};

export function nlEntry(p: Product): NlEntry {
  const e = MAP[p.slug];
  if (e) return e;
  return { primary: { keyword: `${p.name.toLowerCase()} kopen`, volume: 0, kd: null, intent: 'T', source: 'name' }, secondary: [], faq: [] };
}

const fmt = (n: number) => new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n).replace(/\s+/g, ' ');
const fmt2 = (n: number) => new Intl.NumberFormat('nl-NL', { style: 'currency', currency: 'EUR' }).format(n).replace(/\s+/g, ' ');

export const NL_CATEGORY_LABEL: Record<string, string> = { 'E-MTB': 'Elektrische mountainbike', 'E-Trekking': 'Elektrische trekkingfiets', 'E-City': 'Elektrische stadsfiets', 'Speed-Pedelec': 'Speed pedelec', 'Cargo-E-Bike': 'Elektrische bakfiets', 'Falt-E-Bike': 'Elektrische vouwfiets', 'E-Gravel': 'Elektrische gravelbike', 'E-Kinder': 'Elektrische kinderfiets', 'Zubehör': 'Accessoire' };
const CAT_NOUN: Record<string, string> = { 'E-MTB': 'elektrische mountainbike', 'E-Trekking': 'elektrische trekkingfiets', 'E-City': 'elektrische stadsfiets', 'Speed-Pedelec': 'speed pedelec', 'Cargo-E-Bike': 'elektrische bakfiets', 'Falt-E-Bike': 'elektrische vouwfiets', 'E-Gravel': 'elektrische gravelbike', 'E-Kinder': 'elektrische fiets voor kinderen' };

const CATEGORY_TEXT: Record<string, string> = {
  'E-MTB': 'Elektrische mountainbikes combineren een krachtige middenmotor met een robuust frame en vering voor paden, onverharde wegen en steile klimmen. Een hoog koppel, een grote accu en sterke remmen zijn het belangrijkst. Modellen met volledige vering geven meer comfort en controle op ruw terrein; hardtails zijn lichter en vragen minder onderhoud.',
  'E-Trekking': 'Elektrische trekkingfietsen zijn gemaakt voor lange afstanden over wegen en fietspaden. Ze hebben meestal standaard een drager, spatborden en verlichting, een rechtopzittende houding en een grote accu voor een groot bereik. Ze passen bij het dagelijkse woon-werkverkeer en bij fietstochten in het weekend.',
  'E-City': 'Elektrische stadsfietsen maken het dagelijks fietsen in de stad makkelijker: rechtopzittende houding, spatborden, verlichting en vaak een lage instap om gemakkelijk op en af te stappen. Ze richten zich op comfort, veiligheid en weinig onderhoud en passen bij woon-werkverkeer, boodschappen en ritjes voor het plezier.',
  'Speed-Pedelec': 'Speed pedelecs ondersteunen tot 45 km/u en worden in veel landen als bromfiets beschouwd. Meestal zijn een kenteken, een passend rijbewijs en een helm nodig, dus controleer de regels die gelden waar u rijdt. Het is de snelste manier om langere woon-werkafstanden met beenspierkracht en een motor af te leggen.',
  'Cargo-E-Bike': 'Elektrische bakfietsen vervoeren kinderen, boodschappen of lading met hulp van de motor. De lange wielbasis en het stabiele frame zorgen voor een goede balans en de motor neemt het gewicht voor zijn rekening. In het dagelijks gebruik vervangen ze vaak een tweede auto bij korte ritten.',
  'Falt-E-Bike': 'Elektrische vouwfietsen vouwen op tot een klein pakket en passen in de trein, in een kofferbak of in een appartement. Kleine wielen en een compact frame maken ze handig in de stad en de motor helpt op heuvels en tegen de wind.',
  'E-Kinder': 'Elektrische fietsen voor kinderen en tieners hebben een kleiner frame, kleinere wielen en een motor met een zachte start, zodat jonge fietsers vanaf de schoolleeftijd veilig met ondersteuning kunnen rijden. Een laag gewicht, betrouwbare remmen en de juiste framemaat zijn essentieel. De accu is meestal kleiner dan bij fietsen voor volwassenen, waardoor de fiets licht blijft.',
  'E-Gravel': 'Elektrische racefietsen en gravelbikes combineren een licht frame met een racestuur, smalle tot middelbrede banden en een compacte motor. Ze zijn sneller en sportiever dan een trekkingfiets en passen bij asfalt, onverharde wegen en lange ritten. Veel modellen hebben een kleine, lichte accu om het gevoel van een klassieke racefiets te behouden.',
};
const WHO_TEXT: Record<string, string> = {
  'E-MTB': 'Het model past bij fietsers die meer klimvermogen en langere dagen in het terrein willen, zonder het plezier van het fietsen te verliezen.',
  'E-Trekking': 'Het model past bij forensen en fietstoeristen die comfort, bagagecapaciteit en een groot bereik willen voor lange afstanden.',
  'E-City': 'Het model past bij iedereen die comfortabel, veilig en zonder te zweten wil aankomen, in de stad en aan de rand ervan.',
  'Speed-Pedelec': 'Het model past bij forensen die snel over langere afstanden willen rijden en die voldoen aan de wettelijke eisen voor speed pedelecs waar zij rijden.',
  'Cargo-E-Bike': 'Het model past bij gezinnen en professionals die kinderen of lading veilig per fiets willen vervoeren.',
  'Falt-E-Bike': 'Het model past bij mensen die trein, auto en fiets combineren en weinig ruimte hebben om een fiets te stallen.',
  'E-Kinder': 'Het model past bij kinderen en tieners die veilig met ondersteuning willen rijden, en bij ouders die letten op gewicht, remmen en de juiste framemaat.',
  'E-Gravel': 'Het model past bij sportieve fietsers die verder willen komen op asfalt en onverharde wegen, met hulp bij klimmen en tegen de wind.',
};

// ---------- specs: German catalogue values translated word by word; a value that still contains German is left out of the Dutch page
const SPEC_LABEL: Record<string, string> = { Motor: 'Motor', Akku: 'Accu', Display: 'Display', Schaltung: 'Versnelling', Bremsen: 'Remmen', Rahmen: 'Frame', Gabel: 'Voorvork', Reifen: 'Banden', 'Laufradgröße': 'Wielmaat', Drehmoment: 'Koppel', Gewicht: 'Gewicht', Reichweite: 'Bereik', Antrieb: 'Aandrijving', Federweg: 'Veerweg', Geschwindigkeit: 'Snelheid', Sensor: 'Sensor', Bedieneinheit: 'Bedieningseenheid', App: 'App', 'Gepäckträger': 'Drager', Vorbau: 'Stuurpen', Transport: 'Transport', 'Passend für': 'Past op', Material: 'Materiaal', Farbe: 'Kleur', 'Größe': 'Maat', 'Länge': 'Lengte', Inhalt: 'Inhoud', Volumen: 'Volume', Lieferumfang: 'Inhoud van de verpakking' };
const RULES: [RegExp, string][] = [
  [/\balle Modelle\b/gi, 'alle modellen'], [/\bGravel Reifen\b/gi, 'gravelbanden'], [/\bReifen\b/gi, 'banden'],
  [/&quot;|&ldquo;|&rdquo;/g, '"'], [/&amp;/g, '&'], [/&#39;|&rsquo;/g, '’'],
  [/Stufenlose Getriebe-Nabenschaltung/gi, 'traploze naafversnelling'], [/Stufenlose/gi, 'traploze'], [/Getriebeschaltung/gi, 'versnellingsbak'], [/Nabenschaltung/gi, 'naafversnelling'], [/Kettenschaltung/gi, 'derailleur'],
  [/(\d+)[- ]Gang/gi, '$1 versnellingen'], [/(\d+) Gänge/gi, '$1 versnellingen'], [/mit Riemenantrieb/gi, 'met riemaandrijving'], [/Riemenantrieb/gi, 'riemaandrijving'], [/\(Freilauf\)/gi, '(vrijloop)'], [/\(Rücktrittbremse\)/gi, '(terugtraprem)'], [/Rücktrittbremse/gi, 'terugtraprem'],
  [/hydraulische Scheibenbremse/gi, 'hydraulische schijfrem'], [/hydraulische Felgenbremse/gi, 'hydraulische velgrem'], [/Scheibenbremse/gi, 'schijfrem'], [/Felgenbremse/gi, 'velgrem'], [/hydraulische/gi, 'hydraulische'], [/(\d)\/(\d)[- ]Kolben/gi, '$1/$2-zuiger'], [/(\d)[- ]Kolben/gi, '$1-zuiger'],
  [/Mittelmotor/gi, 'middenmotor'], [/Hinterradmotor/gi, 'achterwielmotor'], [/Frontmotor/gi, 'voorwielmotor'],
  [/mit integrierten Display/gi, 'met geïntegreerd display'], [/Farb ?-?Display/gi, 'kleurendisplay'], [/mit Schiebehilfe/gi, 'met loophulp'], [/Schiebehilfe/gi, 'loophulp'], [/inklusive Mini Remote/gi, 'inclusief mini-afstandsbediening'],
  [/\(mit Update bis zu (\d+) Nm\)/gi, '(met update tot $1 Nm)'], [/bis zu/gi, 'tot'], [/\bbis\b/gi, 'tot'],
  [/Starrgabel/gi, 'starre voorvork'], [/Federgabel/gi, 'veervork'], [/Federweg/gi, 'veerweg'], [/\bZoll\b/gi, 'inch'], [/Steckachse/gi, 'steekas'], [/Stahlfeder/gi, 'stalen veer'], [/Spiralfeder/gi, 'spiraalveer'], [/Teleskop/gi, 'telescopisch'], [/\bLuft\b/gi, 'lucht'],
  [/\bohne Akku\b/gi, 'zonder accu'], [/\bmit Akku\b/gi, 'met accu'], [/\bohne\b/gi, 'zonder'], [/\bTiefeinsteiger\b/gi, 'lage instap'], [/\bDiamant\b/gi, 'diamantframe'], [/\bFully\b/gi, 'volledige vering'], [/\bTrapez\b/gi, 'trapezeframe'],
  [/Lithium[- ]?Ionen/gi, 'lithium-ion'], [/\bStahl\b/gi, 'staal'], [/Pannenschutz/gi, 'lekbescherming'], [/herausnehmbar(er|e|en)?/gi, 'uitneembare'],
  [/\bAluminium\b/gi, 'aluminium'], [/\bmit\b/gi, 'met'], [/\bund\b/gi, 'en'], [/\binklusive\b/gi, 'inclusief'],
];
const GERMAN_LEFT = /([äöüß]|\b(der|die|das|ein|eine|für|nicht|auch|oder|zum|zur|beim|werden|wird|ist|sind|integriert|integrierter|integrierten|Akku|Bremsen|Schaltung|Rahmen|Gepäckträger|Schutzblech|Seitenständer|Aufnahme|Achsaufnahme|Anhänger|Auslieferung|kompatibel|universell|Fahrrad|Mischung|hinten|vorne|Schaft|Fach|Dämpfer)\b|[A-Za-z]{4,}(ung|keit|heit|lich)\b)/;
export function nlSpecValue(v: string): string | null {
  let s = v;
  for (const [re, r] of RULES) s = s.replace(re, r);
  s = s.replace(/\s+/g, ' ').trim();
  if (GERMAN_LEFT.test(s)) return null;
  return s.charAt(0).toUpperCase() + s.slice(1);
}
export function nlSpecs(p: Product): [string, string][] {
  const out: [string, string][] = [];
  for (const [k, v] of Object.entries(p.specs || {})) {
    const label = SPEC_LABEL[k];
    const val = label ? nlSpecValue(v) : null;
    if (label && val) out.push([label, val]);
  }
  return out;
}

const nz = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
/** H1: the product name; when the main keyword is not part of the name, the keyword leads: "Cube nuroad race: Cube Nuroad Hybrid ...". */
export function nlH1(p: Product): string {
  const e = nlEntry(p);
  if (e.primary.source !== 'bank') return p.name;
  return nz(p.name).includes(nz(e.primary.keyword)) ? p.name : `${nlDisplay(e.primary.keyword)}: ${p.name}`;
}

// ---------- title and description
export function nlTitle(p: Product): string {
  const e = nlEntry(p);
  const lead = e.primary.source === 'bank' && !p.name.toLowerCase().startsWith(e.primary.keyword.toLowerCase()) ? nlDisplay(e.primary.keyword) : '';
  const tries = lead ? [`${lead} | ebikedirect.eu`] : [];
  const name = [`${p.name} kopen | ebikedirect.eu`, `${p.name}: kopen | ebikedirect.eu`, `${p.name} | ebikedirect.eu`];
  return [...tries, ...name].find((t) => t.length <= 60) || p.name.slice(0, 60);
}
export function nlDescription(p: Product): string {
  const e = nlEntry(p);
  const kwLead = e.primary.source === 'bank' && !p.name.toLowerCase().startsWith(e.primary.keyword.toLowerCase()) ? nlDisplay(e.primary.keyword) : '';
  const lead = kwLead ? kwLead + ': ' + p.name : p.name;
  const wh = p.batteryStandardWh > 0 ? `, ${p.batteryStandardWh} Wh accu` : '';
  const motor = nlSpecValue(p.motor) || p.motor.split(' ').slice(0, 3).join(' ');
  const price = fmt(p.price);
  const tries = p.category === 'Zubehör'
    ? [`${lead} voor ${price}. Bestel online, 2 jaar garantie, 30 dagen retour, levering per vrachtvervoerder.`, `${lead} voor ${price}. Bestel online met 2 jaar garantie en 30 dagen retour.`]
    : [`${lead}, ${motor}${wh}. ${price}, 2 jaar garantie, levering per vrachtvervoerder.`, `${lead}${wh}. ${price}, 2 jaar garantie, 30 dagen retour, levering per vrachtvervoerder.`, `${lead} voor ${price}. 2 jaar garantie, 30 dagen retour, levering per vrachtvervoerder.`];
  let t = tries.find((x) => x.length >= 110 && x.length <= 158) || tries[tries.length - 1];
  if (t.length > 158) t = t.slice(0, 157).replace(/\s+\S*$/, '') + '.';
  if (t.length < 110) t += ' Betaal met kaart, bankoverschrijving of crypto.';
  return t;
}

// ---------- page content
export interface NlSection { h2: string; blocks: { h3?: string; text: string }[] }
const wc = (s: string) => s.split(/\s+/).filter(Boolean).length;
const frames = (p: Product) => (p.options.frameSizes.length > 1 && p.options.frameSizes.every((x) => x.length < 25) ? `Hij is verkrijgbaar in de framematen ${p.options.frameSizes.map((x) => optLabel('nl', x)).join(', ')}.` : 'Framevorm en framemaat stemmen wij met u af wanneer uw bestelling wordt gecontroleerd.');

export function buildNlContent(p: Product): { lead: string; sections: NlSection[]; faqs: { q: string; a: string }[]; words: number; specs: [string, string][] } {
  const e = nlEntry(p);
  const isAcc = p.category === 'Zubehör';
  const noun = isAcc ? 'accessoire' : (CAT_NOUN[p.category] || 'elektrische fiets');
  const focus = e.primary.source === 'bank' ? nlDisplay(e.primary.keyword) : p.name;
  const specs = nlSpecs(p);
  const price = fmt(p.price), crypto = fmt2(p.price * 0.9);
  const wh = p.batteryStandardWh;
  const motor = nlSpecValue(p.motor) || p.motor;
  const kwIn = e.primary.source !== 'bank' || nz(p.name).includes(nz(e.primary.keyword));
  const lead0 = isAcc
    ? `${p.name} van ${p.brand}: een accessoire voor elektrische fietsen voor ${price}. Levering per vrachtvervoerder, 2 jaar garantie en 30 dagen retour.`
    : `${p.name} van ${p.brand}: een ${noun} met ${motor}${wh ? ` en een ${wh} Wh accu` : ''}${p.rangeKm > 0 ? `, bereik volgens de fabrikant tot ${p.rangeKm} km` : ''}. Prijs: ${price}, levering per vrachtvervoerder, 2 jaar garantie.`;
  const lead = kwIn ? lead0 : `${focus}: ${lead0}`;
  const peers = PRODUCTS.filter((x) => x.category === p.category && x.slug !== p.slug);
  const avg = peers.length ? peers.reduce((t, x) => t + x.price, 0) / peers.length : p.price;
  const cheaper = peers.filter((x) => x.price < p.price).length;
  const withWh = peers.filter((x) => x.batteryStandardWh > 0);
  const bigger = withWh.filter((x) => x.batteryStandardWh > wh).length;
  const sections: NlSection[] = [];
  sections.push({
    h2: `${p.name}: overzicht`,
    blocks: [
      { text: `${focus} bij ebikedirect.eu: ${isAcc ? `${p.name} van ${p.brand} is een accessoire voor elektrische fietsen voor ${price}, geleverd per vrachtvervoerder met 2 jaar garantie.` : `deze ${noun} van ${p.brand} is uitgerust met ${motor}${wh ? ` en een ${wh} Wh accu` : ''}. Hij kost ${price}, met 2 jaar garantie en 30 dagen retour.`}` },
      ...(isAcc ? [] : [{ text: CATEGORY_TEXT[p.category] || '' }, { text: WHO_TEXT[p.category] || '' }]),
    ].filter((b) => b.text),
  });
  if (specs.length) sections.push({ h2: 'Uitrusting in detail', blocks: specs.map(([k, v]) => ({ h3: k, text: `${k}: ${v}.` })) });
  if (!isAcc) {
    sections.push({
      h2: 'In het kort',
      blocks: [{ text: `Merk: ${p.brand}. Categorie: ${NL_CATEGORY_LABEL[p.category] || p.category}. Motor: ${motor}.${wh ? ` Accu: ${wh} Wh.` : ''}${p.torqueNm > 0 ? ` Koppel: tot ${p.torqueNm} Nm.` : ''}${p.weightKg > 0 ? ` Gewicht: ${p.weightKg} kg.` : ''} Prijs: ${price}, 2 jaar garantie, levering per vrachtvervoerder op afspraak. ${frames(p)}` }],
    });
  }
  const secs = e.secondary.slice(0, 5).map((s) => s.keyword);
  if (secs.length) {
    const facts = isAcc
      ? [`${p.name} kost ${price}.`, `Het artikel is gemaakt door ${p.brand}.`, `Betalen kan per bankoverschrijving, creditcard, Apple Pay, Google Pay of crypto; met crypto is de prijs ${crypto} (10% korting).`, '2 jaar garantie en 30 dagen retour.', 'De levering gebeurt per vrachtvervoerder; de kosten en de levertijd ziet u bij het afrekenen.']
      : [`Hij kost ${price}; betalen kan per bankoverschrijving, kaart, Apple Pay, Google Pay of crypto (${crypto} met 10% korting).`, `De motor is een ${motor}${p.torqueNm > 0 ? ` met een koppel tot ${p.torqueNm} Nm` : ''}.`, wh ? `De accu heeft een capaciteit van ${wh} Wh${p.rangeKm > 0 ? `, en de fabrikant geeft een bereik tot ${p.rangeKm} km op` : ''}.` : 'De accucapaciteit staat in de specificaties hierboven.', frames(p), 'Levering per vrachtvervoerder met laadklep, 2 jaar garantie en 30 dagen retour.'];
    const keys = isAcc ? (['price', 'brands', 'range', 'cheapest', 'delivery'] as const) : (['price', 'motor', 'battery', 'frame', 'delivery'] as const);
    const labels = isAcc ? ['Prijs', 'Merk', 'Betaling', 'Garantie en retour', 'Levering'] : ['Prijs', 'Motor', 'Accu', 'Framematen', 'Levering en garantie'];
    sections.push({ h2: 'Prijs, motor, accu en levering', blocks: topicBlocks(secs, facts.map((text, i) => ({ key: keys[i], label: labels[i], text })), 'nl', isAcc ? [p.brand] : [p.brand, p.name]) });
  }
  if (!isAcc && peers.length >= 3) {
    const diff = ((p.price - avg) / avg) * 100;
    const pos = `In deze categorie biedt de webshop ${peers.length} andere modellen. Met ${price} ligt deze fiets ${Math.abs(Math.round(diff)) < 3 ? 'dicht bij het gemiddelde' : diff > 0 ? `ongeveer ${Math.round(diff)}% boven het gemiddelde` : `ongeveer ${Math.abs(Math.round(diff))}% onder het gemiddelde`} van ${fmt(avg)}; ${cheaper} van deze modellen zijn goedkoper.`;
    const bat = wh > 0 && withWh.length >= 3 ? ` De ${wh} Wh accu is ${bigger === 0 ? 'de grootste' : bigger < withWh.length / 3 ? 'een van de grootste' : bigger < (withWh.length * 2) / 3 ? 'gemiddeld van formaat' : 'eerder compact'} in de categorie; ${bigger} modellen hebben een grotere capaciteit.` : '';
    sections.push({ h2: 'Prijs en accu vergeleken', blocks: [{ text: pos + bat }] });
  }
  sections.push({
    h2: 'Prijs, betaling, levering en garantie',
    blocks: [{ text: `De prijs is ${price}. U betaalt dit bedrag per bankoverschrijving, creditcard, Apple Pay of Google Pay en ontvangt de betaalgegevens na het bestellen per e-mail; betaalt u met crypto, dan is de prijs ${crypto} (10% korting). ${p.price < 1000 ? 'Er komt een vast vrachttarief van 49 € bij; vanaf een bestelwaarde van 1.000 € is de levering gratis.' : 'Voor deze bestelwaarde is de levering gratis.'} Het artikel wordt per vrachtvervoerder op afspraak geleverd. 2 jaar garantie en 30 dagen retour zijn van toepassing.` }],
  });
  const faqKw = e.faq.slice(0, 5).map((f) => f.keyword);
  const base = isAcc
    ? [
      { q: `Wat kost ${p.name}?`, a: `${p.name} kost ${price}. Betaalt u met crypto, dan is de prijs ${crypto} (10% korting).` },
      { q: 'Past dit artikel op elke elektrische fiets?', a: 'Dat hangt af van de montageafmetingen. Controleer voor het bestellen de diameter, de bevestiging en de ruimte op uw fiets; voor vragen schrijft u naar sales@ebikedirect.eu.' },
      { q: 'Van welk merk is het artikel?', a: `Het artikel is gemaakt door ${p.brand}.` },
      { q: 'Welke garantie en welk retourrecht gelden?', a: '2 jaar garantie en 30 dagen retour zijn van toepassing.' },
      { q: 'Hoe betaal ik voor het artikel?', a: `U betaalt per bankoverschrijving, creditcard, Apple Pay, Google Pay of crypto en de betaalgegevens ontvangt u na het bestellen per e-mail. Met crypto bespaart u 10%, dat is ${fmt2(p.price * 0.1)} op dit artikel.` },
    ]
    : [
      { q: 'Wat kost deze fiets?', a: `${price}${p.price < 1000 ? ', plus het vaste vrachttarief van 49 € onder een bestelwaarde van 1.000 €' : ', gratis levering'}. Betaalt u met crypto, dan is de prijs ${crypto}.` },
      { q: 'Welke motor heeft deze fiets?', a: `${motor}${p.torqueNm > 0 ? `, met een koppel tot ${p.torqueNm} Nm` : ''}. De motor drijft een ${noun}${wh ? ` met een ${wh} Wh accu` : ''} van ${p.brand} aan.` },
      { q: 'Wat is de accucapaciteit?', a: wh ? `De accu heeft een capaciteit van ${wh} Wh${p.rangeKm > 0 ? `, en de fabrikant geeft een bereik tot ${p.rangeKm} km op` : ''}.` : 'De accucapaciteit staat in de specificaties.' },
      { q: 'In welke maten is deze fiets verkrijgbaar?', a: frames(p) },
      { q: 'Is deze fiets direct leverbaar?', a: 'Ja, hij is op voorraad. Hij wordt per vrachtvervoerder met laadklep op afspraak geleverd; 2 jaar garantie en 30 dagen retour zijn van toepassing.' },
    ];
  const faqs = base.map((f, i) => (faqKw[i] ? { q: `${nlDisplay(faqKw[i])}: ${f.q}`, a: f.a } : f));
  const words = sections.reduce((t, s) => t + wc(s.h2) + s.blocks.reduce((b, bl) => b + wc(bl.text) + (bl.h3 ? wc(bl.h3) : 0), 0), 0) + faqs.reduce((t, f) => t + wc(f.q) + wc(f.a), 0);
  return { lead, sections, faqs, words, specs };
}

export const nlRelated = frRelated;
