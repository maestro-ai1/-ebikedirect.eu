// Buyer information blocks on category, brand, family and accessory pages.
// Every block is a real fact (price, brands, motor, battery, delivery) from the catalogue. A mapped secondary keyword is placed on the block
// it fits (price words on the price block, buying words on the delivery block) and the heading says what the text below it answers.
// Search phrases are never listed on their own and no filler sentence is repeated.
export type TopicLang = 'de' | 'en' | 'fr' | 'nl' | 'es' | 'it' | 'pt';
export type AspectKey = 'price' | 'delivery' | 'range' | 'brands' | 'motor' | 'battery' | 'frame' | 'cheapest';
export interface Aspect { key: AspectKey; label: string; text: string }

const PRICE = /preis|price|prix|prijs|precio|prezzo|prezzi|preço|preco|preços|precos|economica|economiche|barata|baratas|oferta|ofertas|offerta|offerte|promoção|promocao|promoções|goedkoop|goedkope|aanbieding|günstig|guenstig|cheap|pas cher|angebot|sale|deal|reduziert/i;
const PRICE_WORD = /preis|price|prix|prijs|precio|prezzo|prezzi|preço|preco/i;
const BUY = /kaufen|\bbuy\b|acheter|achat|bestellen|\bshop\b|\bkopen\b|\bkoop\b|bestellen|comprar|pedir|comprare|acquistare|acquisto|ordinare|encomendar|aquisição/i;

const ACRONYM = /^(ktm|mtb|vtt|vae|uk|bmx|abs|bh|gps|usb|led|co2|xxl|suv)$/i;
const DE_NOUN = /^(fahrr[aä]d.*|.*rad|.*r[aä]der|.*bikes?|damen|herren|kinder|jugend|trekking|city|gravel|preise?|set|multitool|flickzeug|werkzeug|.*pumpe|.*klingel|.*helm|.*schloss|.*tasche|.*taschen|.*korb|.*licht|sattel|lenker|griffe|pedale|akku|.*motor|.*motoren|bosch|shimano|zoll|angebote?|händler|modelle|mountain|fully|hardtail|ebike|ebikes)$/i;

export function prettyKeyword(keyword: string, lang: TopicLang, names: string[]): string {
  const proper = new Map<string, string>();
  for (const n of names) for (const w of n.split(/\s+/)) if (w.length > 1 && /^[A-ZÄÖÜ]/.test(w) && !/^(lock|top|bike|bikes|e-bike|e-bikes|motor|smart|power|city)$/i.test(w)) proper.set(w.toLowerCase(), w);
  const spaced = keyword.replace(/\be bike(s?)\b/gi, 'e-bike$1').replace(/\be (mountain ?bikes?)\b/gi, 'e-$1');
  const words = spaced.split(/\s+/).map((w) => {
    if (/^e-bikes?$/i.test(w)) return lang === 'de' ? `E-Bike${/s$/i.test(w) ? 's' : ''}` : w.toLowerCase();
    if (ACRONYM.test(w)) return w.toUpperCase();
    if (/^emtb$/i.test(w)) return 'eMTB';
    if (lang === 'de' && w.toLowerCase() === 'electric') return 'Electric';
    if (lang === 'de' && /^e-mountain/i.test(w)) return 'E-M' + w.slice(3);
    const p = proper.get(w.toLowerCase());
    if (p) return p;
    if (lang === 'de' && (w.toLowerCase() === 'e' || DE_NOUN.test(w))) return w.charAt(0).toUpperCase() + w.slice(1);
    return w;
  });
  let joined = words.join(' ');
  if (lang === 'fr') joined = joined.replace(/\b([dl]) (?=[aeiouyhé])/gi, '$1’').replace(/\bvelo(s?)\b/g, 'vélo$1').replace(/\bVelo(s?)\b/g, 'Vélo$1').replace(/\belectrique(s?)\b/gi, 'électrique$1');
  if (lang === 'pt') joined = joined.replace(/\beletrica(s?)\b/gi, (m) => m.charAt(0) + 'létrica' + (m.endsWith('s') || m.endsWith('S') ? 's' : '')).replace(/\bpreco(s?)\b/gi, (m) => m.charAt(0) + 'reço' + (m.endsWith('s') || m.endsWith('S') ? 's' : '')).replace(/\bpromocao\b/gi, (m) => m.charAt(0) + 'romoção');
  if (lang === 'it') joined = joined.replace(/\bbatteria\b/gi, (m) => m).replace(/\bcitta\b/gi, (m) => m.charAt(0) + 'ittà');
  if (lang === 'es') joined = joined.replace(/\belectrica(s?)\b/gi, (m) => m.charAt(0) + 'léctrica' + (m.endsWith('s') || m.endsWith('S') ? 's' : '')).replace(/\bbateria(s?)\b/gi, 'batería$1').replace(/\bninos\b/gi, 'niños').replace(/\bmovil\b/gi, 'móvil').replace(/\bsillin\b/gi, 'sillín');
  const s = joined.replace(/\bE (MTB|Mountainbike|Rennrad)\b/g, 'E-$1');
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function buildTopics(keywords: string[], aspects: Aspect[], lang: TopicLang, names: string[]): { h3: string; text: string }[] {
  const list = aspects.filter((a) => a.text);
  const taken = new Map<number, string>();
  const rest: string[] = [];
  for (const k of keywords.slice(0, list.length)) {
    const want: AspectKey | null = PRICE.test(k) ? 'price' : BUY.test(k) ? 'delivery' : lang === 'de' && /motor|shimano|bosch/i.test(k) ? 'motor' : lang === 'de' && /damen|herren|zoll|faltbar|klapp/i.test(k) ? 'frame' : null;
    const i = want ? list.findIndex((a, n) => a.key === want && !taken.has(n)) : -1;
    if (i >= 0) taken.set(i, k);
    else rest.push(k);
  }
  for (const k of rest) {
    const i = list.findIndex((a, n) => !taken.has(n));
    if (i >= 0) taken.set(i, k);
  }
  const sep = lang === 'fr' ? ' : ' : ': ';
  return list.map((a, i) => {
    const k = taken.get(i);
    if (!k) return { h3: a.label, text: a.text };
    const head = prettyKeyword(k, lang, names);
    const label = lang === 'de' ? a.label : a.label.charAt(0).toLowerCase() + a.label.slice(1);
    return { h3: a.key === 'price' && PRICE_WORD.test(k) ? head : `${head}${sep}${label}`, text: a.text };
  });
}

// Product pages already state every fact elsewhere, so their block shows only the facts a mapped keyword sits on.
export function topicBlocks(keywords: string[], aspects: Aspect[], lang: TopicLang, names: string[]): { h3: string; text: string }[] {
  const labels = new Set(aspects.map((a) => a.label));
  return buildTopics(keywords, aspects, lang, names).filter((t) => !labels.has(t.h3));
}
