import ptProducts from '@/data/keywords/pt-products.json';
import { PRODUCTS } from '@/lib/products';
import type { Product } from '@/lib/types';
import { optLabel } from '@/lib/l10n-opts';
import { frRelated } from '@/lib/l10n-product';
import { topicBlocks } from '@/lib/topics';

// Portuguese (PT database) product pages: keywords (data/keywords/pt-products.json), title, description, specs and copy, all built from catalogue data.
// Nothing is invented: every sentence comes from a spec value, the price, or shop terms the owner confirmed. No VAT wording.
export interface PtKw { keyword: string; volume: number; kd: number | null; intent: string }
export interface PtEntry { primary: PtKw & { source: string }; secondary: PtKw[]; faq: PtKw[] }

const MAP = (ptProducts as unknown as { products: Record<string, PtEntry> }).products;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const DISP: Record<string, string> = { emtb: 'eMTB', mtb: 'MTB', btt: 'BTT', ktm: 'KTM', qio: 'QiO', abus: 'ABUS', bmx: 'BMX' };
/** "cube reaction pro" -> "Cube reaction pro": the keyword as it is written in a title or heading. */
export const ptDisplay = (kw: string) => {
  const w = kw.split(' ').map((x) => DISP[x] || x);
  return DISP[kw.split(' ')[0]] ? w.join(' ') : cap(w.join(' '));
};

export function ptEntry(p: Product): PtEntry {
  const e = MAP[p.slug];
  if (e) return e;
  return { primary: { keyword: `comprar ${p.name.toLowerCase()}`, volume: 0, kd: null, intent: 'T', source: 'name' }, secondary: [], faq: [] };
}

const fmt = (n: number) => new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n).replace(/\s+/g, ' ');
const fmt2 = (n: number) => new Intl.NumberFormat('pt-PT', { style: 'currency', currency: 'EUR' }).format(n).replace(/\s+/g, ' ');

export const PT_CATEGORY_LABEL: Record<string, string> = { 'E-MTB': 'Bicicleta elétrica de montanha', 'E-Trekking': 'Bicicleta elétrica trekking', 'E-City': 'Bicicleta elétrica urbana', 'Speed-Pedelec': 'Speed pedelec', 'Cargo-E-Bike': 'Bicicleta elétrica de carga', 'Falt-E-Bike': 'Bicicleta elétrica dobrável', 'E-Gravel': 'Bicicleta elétrica gravel', 'E-Kinder': 'Bicicleta elétrica para crianças', 'Zubehör': 'Acessório' };
const CAT_NOUN: Record<string, string> = { 'E-MTB': 'bicicleta elétrica de montanha', 'E-Trekking': 'bicicleta elétrica trekking', 'E-City': 'bicicleta elétrica urbana', 'Speed-Pedelec': 'speed pedelec', 'Cargo-E-Bike': 'bicicleta elétrica de carga', 'Falt-E-Bike': 'bicicleta elétrica dobrável', 'E-Gravel': 'bicicleta elétrica gravel', 'E-Kinder': 'bicicleta elétrica para crianças' };

const CATEGORY_TEXT: Record<string, string> = {
  'E-MTB': 'As bicicletas elétricas de montanha combinam um motor central potente com um quadro robusto e suspensão para trilhos, caminhos de terra e subidas íngremes. Contam sobretudo o binário elevado, uma bateria de grande capacidade e travões fiáveis. Os modelos de suspensão total oferecem mais conforto e controlo em terreno acidentado; os de suspensão dianteira são mais leves e pedem menos manutenção.',
  'E-Trekking': 'As bicicletas elétricas de trekking foram pensadas para longas distâncias em estrada e ciclovias. De origem trazem muitas vezes porta-bagagens, guarda-lamas e luzes, uma posição vertical e uma bateria de grande capacidade para uma grande autonomia. Servem tanto para ir trabalhar todos os dias como para passeios de fim de semana.',
  'E-City': 'As bicicletas elétricas urbanas facilitam o uso diário na cidade: posição vertical, guarda-lamas, luzes e, muitas vezes, um quadro baixo para subir e descer com facilidade. Apostam no conforto, na segurança e em pouca manutenção, e servem para ir trabalhar, fazer compras ou passear.',
  'Speed-Pedelec': 'As speed pedelec dão assistência até 45 km/h e em muitos países são consideradas ciclomotores. Em regra exigem matrícula, uma carta adequada e capacete, por isso convém verificar a legislação do local onde circula. É a forma mais rápida de cobrir longos trajetos até ao trabalho com a força das pernas e um motor.',
  'Cargo-E-Bike': 'As bicicletas elétricas de carga transportam crianças, compras ou mercadorias com a ajuda do motor. A distância entre eixos longa e o quadro estável dão bom equilíbrio, e o motor suporta o peso. No dia a dia substituem muitas vezes o segundo carro nos trajetos curtos.',
  'Falt-E-Bike': 'As bicicletas elétricas dobráveis recolhem-se num volume reduzido e cabem no comboio, na bagageira ou num apartamento. As rodas pequenas e o quadro compacto tornam-nas práticas na cidade, e o motor ajuda nas subidas e com vento contrário.',
  'E-Kinder': 'As bicicletas elétricas para crianças e jovens têm um quadro mais pequeno, rodas mais pequenas e um motor de arranque suave, para que os jovens ciclistas circulem em segurança com assistência desde a idade escolar. Um peso contido, travões fiáveis e o tamanho de quadro certo são essenciais. A bateria costuma ser mais pequena do que nas bicicletas de adulto, por isso a bicicleta continua leve.',
  'E-Gravel': 'As bicicletas elétricas gravel e de estrada combinam um quadro leve com guiador de corrida, pneus de estreitos a médios e um motor compacto. São mais rápidas e desportivas do que uma trekking e servem em asfalto, caminhos de terra e saídas longas. Muitos modelos têm uma bateria pequena e leve para manter a sensação de uma bicicleta de estrada clássica.',
};
const WHO_TEXT: Record<string, string> = {
  'E-MTB': 'O modelo é indicado para quem quer mais capacidade nas subidas e dias mais longos na natureza sem perder o prazer de pedalar.',
  'E-Trekking': 'O modelo é indicado para quem vai trabalhar de bicicleta e para cicloturistas que querem conforto, capacidade de carga e grande autonomia em trajetos longos.',
  'E-City': 'O modelo é indicado para quem quer chegar com conforto, em segurança e sem suar, na cidade e arredores.',
  'Speed-Pedelec': 'O modelo é indicado para quem vai trabalhar e quer percorrer longas distâncias com rapidez, cumprindo os requisitos legais das speed pedelec onde circula.',
  'Cargo-E-Bike': 'O modelo é indicado para famílias e profissionais que querem transportar crianças ou cargas de bicicleta em segurança.',
  'Falt-E-Bike': 'O modelo é indicado para quem combina comboio, carro e bicicleta e tem pouco espaço para a guardar.',
  'E-Kinder': 'O modelo é indicado para crianças e jovens que querem pedalar com assistência e em segurança, e para pais atentos ao peso, aos travões e ao tamanho do quadro.',
  'E-Gravel': 'O modelo é indicado para ciclistas desportivos que querem ir mais longe em asfalto e caminhos de terra, com ajuda nas subidas e com vento contrário.',
};

// ---------- specs: German catalogue values translated word by word; a value that still contains German is left out of the Portuguese page
const SPEC_LABEL: Record<string, string> = { Motor: 'Motor', Akku: 'Bateria', Display: 'Ecrã', Schaltung: 'Mudanças', Bremsen: 'Travões', Rahmen: 'Quadro', Gabel: 'Garfo', Reifen: 'Pneus', 'Laufradgröße': 'Tamanho das rodas', Drehmoment: 'Binário do motor', Gewicht: 'Peso', Reichweite: 'Autonomia', Antrieb: 'Transmissão', Federweg: 'Curso da suspensão', Geschwindigkeit: 'Velocidade', Sensor: 'Sensor', Bedieneinheit: 'Unidade de comando', App: 'App', 'Gepäckträger': 'Porta-bagagens', Vorbau: 'Avanço do guiador', Transport: 'Transporte', 'Passend für': 'Compatível com', Material: 'Material', Farbe: 'Cor', 'Größe': 'Tamanho', 'Länge': 'Comprimento', Inhalt: 'Conteúdo', Volumen: 'Volume' };
const RULES: [RegExp, string][] = [
  [/\balle Modelle\b/gi, 'todos os modelos'], [/\bGravel Reifen\b/gi, 'pneus gravel'], [/\bReifen\b/gi, 'pneus'],
  [/&quot;|&ldquo;|&rdquo;/g, '"'], [/&amp;/g, '&'], [/&#39;|&rsquo;/g, '’'],
  [/Stufenlose Getriebe-Nabenschaltung/gi, 'mudanças contínuas no cubo'], [/Stufenlose/gi, 'contínua'], [/Getriebeschaltung/gi, 'mudanças por engrenagens'], [/Nabenschaltung/gi, 'mudanças no cubo'], [/Kettenschaltung/gi, 'mudanças por corrente'],
  [/(\d+)[- ]Gang/gi, '$1 velocidades'], [/(\d+) Gänge/gi, '$1 velocidades'], [/mit Riemenantrieb/gi, 'com transmissão por correia'], [/Riemenantrieb/gi, 'transmissão por correia'], [/\(Freilauf\)/gi, '(roda livre)'], [/\(Rücktrittbremse\)/gi, '(travão de contrapedal)'], [/Rücktrittbremse/gi, 'travão de contrapedal'],
  [/hydraulische Scheibenbremse/gi, 'travão de disco hidráulico'], [/hydraulische Felgenbremse/gi, 'travão de aro hidráulico'], [/Scheibenbremse/gi, 'travão de disco'], [/Felgenbremse/gi, 'travão de aro'], [/hydraulische/gi, 'hidráulicos'], [/(\d)\/(\d)[- ]Kolben/gi, '$1/$2 êmbolos'], [/(\d)[- ]Kolben/gi, '$1 êmbolos'],
  [/Mittelmotor/gi, 'motor central'], [/Hinterradmotor/gi, 'motor no cubo traseiro'], [/Frontmotor/gi, 'motor no cubo dianteiro'],
  [/mit integrierten Display/gi, 'com ecrã integrado'], [/Farb ?-?Display/gi, 'ecrã a cores'], [/mit Schiebehilfe/gi, 'com ajuda ao arranque'], [/Schiebehilfe/gi, 'ajuda ao arranque'], [/inklusive Mini Remote/gi, 'incluindo mini telecomando'],
  [/\(mit Update bis zu (\d+) Nm\)/gi, '(com atualização até $1 Nm)'], [/bis zu/gi, 'até'], [/\bbis\b/gi, 'até'],
  [/Starrgabel/gi, 'garfo rígido'], [/Federgabel/gi, 'garfo de suspensão'], [/Federweg/gi, 'curso'], [/\bZoll\b/gi, 'polegadas'], [/Steckachse/gi, 'eixo passante'], [/Stahlfeder/gi, 'mola de aço'], [/Spiralfeder/gi, 'mola helicoidal'], [/Teleskop/gi, 'telescópico'], [/\bLuft\b/gi, 'ar'],
  [/\bohne Akku\b/gi, 'sem bateria'], [/\bmit Akku\b/gi, 'com bateria'], [/\bohne\b/gi, 'sem'], [/\bTiefeinsteiger\b/gi, 'quadro baixo'], [/\bDiamant\b/gi, 'quadro diamante'], [/\bFully\b/gi, 'suspensão total'], [/\bTrapez\b/gi, 'quadro trapézio'],
  [/Lithium[- ]?Ionen/gi, 'iões de lítio'], [/\bStahl\b/gi, 'aço'], [/Pannenschutz/gi, 'proteção antifuros'], [/herausnehmbar(er|e|en)?/gi, 'amovível'],
  [/\babsenkbar\b/gi, 'com curso regulável'], [/Diamantrahmen/gi, 'quadro diamante'], [/Trapezrahmen/gi, 'quadro trapézio'], [/Tiefeinstiegsrahmen/gi, 'quadro baixo'],
  [/\bAluminium\b/gi, 'alumínio'], [/\bmit\b/gi, 'com'], [/\bund\b/gi, 'e'], [/\binklusive\b/gi, 'incluído'],
];
const GERMAN_LEFT = /([äöüß]|\b(der|die|das|ein|eine|für|nicht|auch|oder|zum|zur|beim|werden|wird|ist|sind|integriert|integrierter|integrierten|Akku|Bremsen|Schaltung|Rahmen|Gepäckträger|Schutzblech|Seitenständer|Aufnahme|Achsaufnahme|Anhänger|Auslieferung|kompatibel|universell|Fahrrad|Mischung|hinten|vorne|Schaft|Fach|Dämpfer)\b|[A-Za-z]{4,}(ung|keit|heit|lich)\b)/;
export function ptSpecValue(v: string): string | null {
  let s = v;
  for (const [re, r] of RULES) s = s.replace(re, r);
  s = s.replace(/\s+/g, ' ').trim();
  if (GERMAN_LEFT.test(s)) return null;
  return s.charAt(0).toUpperCase() + s.slice(1);
}
export function ptSpecs(p: Product): [string, string][] {
  const out: [string, string][] = [];
  for (const [k, v] of Object.entries(p.specs || {})) {
    const label = SPEC_LABEL[k];
    const val = label ? ptSpecValue(v) : null;
    if (label && val) out.push([label, val]);
  }
  return out;
}

const nz = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
/** H1: the product name; when the main keyword is not part of the name, the keyword leads: "Cube nuroad race: Cube Nuroad Hybrid ...". */
export function ptH1(p: Product): string {
  const e = ptEntry(p);
  if (e.primary.source !== 'bank') return p.name;
  return nz(p.name).includes(nz(e.primary.keyword)) ? p.name : `${ptDisplay(e.primary.keyword)}: ${p.name}`;
}

// ---------- title and description
export function ptTitle(p: Product): string {
  const e = ptEntry(p);
  const lead = e.primary.source === 'bank' && !p.name.toLowerCase().startsWith(e.primary.keyword.toLowerCase()) ? ptDisplay(e.primary.keyword) : '';
  // Spanish uses ": comprar", Portuguese ": comprar online" / ": preço" so the two languages never share a title
  const tries = lead ? [`${lead}: comprar online | ebikedirect.eu`, `${lead}: preço | ebikedirect.eu`, `${lead} | ebikedirect.eu`] : [];
  const name = [`${p.name}: comprar online | ebikedirect.eu`, `${p.name}: preço | ebikedirect.eu`, `${p.name} | ebikedirect.eu`];
  const short = p.name.replace(/\s+\d+(,\d+)? polegadas\b/, '').replace(/\s+\d+ Wh\b/, '');
  return [...tries, ...name].find((t) => t.length <= 60) || (p.name.length <= 60 ? p.name : `${short} | ebikedirect.eu`.length <= 60 ? `${short} | ebikedirect.eu` : p.name.slice(0, 60));
}
export function ptDescription(p: Product): string {
  const e = ptEntry(p);
  const kwLead = e.primary.source === 'bank' && !p.name.toLowerCase().startsWith(e.primary.keyword.toLowerCase()) ? ptDisplay(e.primary.keyword) : '';
  const lead = kwLead ? kwLead + ': ' + p.name : p.name;
  const wh = p.batteryStandardWh > 0 ? `, bateria de ${p.batteryStandardWh} Wh` : '';
  const motor = ptSpecValue(p.motor) || p.motor.split(' ').slice(0, 3).join(' ');
  const price = fmt(p.price);
  const tries = p.category === 'Zubehör'
    ? [`${lead} por ${price}. Compra online, 2 anos de garantia, 30 dias para devolução, entrega por transportadora.`, `${lead} por ${price}. Compra online com 2 anos de garantia e 30 dias para devolução.`]
    : [`${lead}, ${motor}${wh}. ${price}, 2 anos de garantia, entrega por transportadora.`, `${lead}${wh}. ${price}, 2 anos de garantia, 30 dias para devolução, entrega por transportadora.`, `${lead} por ${price}. 2 anos de garantia, 30 dias para devolução, entrega por transportadora.`];
  let t = tries.find((x) => x.length >= 110 && x.length <= 158) || tries[tries.length - 1];
  if (t.length > 158) t = t.slice(0, 157).replace(/\s+\S*$/, '') + '.';
  if (t.length < 110) t += ' Pague com cartão, transferência ou cripto.';
  return t;
}

// ---------- page content
export interface PtSection { h2: string; blocks: { h3?: string; text: string }[] }
const wc = (s: string) => s.split(/\s+/).filter(Boolean).length;
const frames = (p: Product) => (p.options.frameSizes.length > 1 && p.options.frameSizes.every((x) => x.length < 25) ? `Está disponível nos tamanhos de quadro ${p.options.frameSizes.map((x) => optLabel('pt', x)).join(', ')}.` : 'A forma e o tamanho do quadro combinamos consigo na verificação da encomenda.');

export function buildPtContent(p: Product): { lead: string; sections: PtSection[]; faqs: { q: string; a: string }[]; words: number; specs: [string, string][] } {
  const e = ptEntry(p);
  const isAcc = p.category === 'Zubehör';
  const noun = isAcc ? 'acessório' : (CAT_NOUN[p.category] || 'bicicleta elétrica');
  const focus = e.primary.source === 'bank' ? ptDisplay(e.primary.keyword) : p.name;
  const specs = ptSpecs(p);
  const price = fmt(p.price), crypto = fmt2(p.price * 0.9);
  const wh = p.batteryStandardWh;
  const motor = ptSpecValue(p.motor) || p.motor;
  const kwIn = e.primary.source !== 'bank' || nz(p.name).includes(nz(e.primary.keyword));
  const lead0 = isAcc
    ? `${p.name} da ${p.brand}: um acessório para bicicletas elétricas por ${price}. Entrega por transportadora, 2 anos de garantia e 30 dias para devolução.`
    : `${p.name} da ${p.brand}: uma ${noun} com ${motor}${wh ? ` e uma bateria de ${wh} Wh` : ''}${p.rangeKm > 0 ? `, autonomia segundo o fabricante até ${p.rangeKm} km` : ''}. Preço: ${price}, entrega por transportadora, 2 anos de garantia.`;
  const lead = kwIn ? lead0 : `${focus}: ${lead0}`;
  const peers = PRODUCTS.filter((x) => x.category === p.category && x.slug !== p.slug);
  const avg = peers.length ? peers.reduce((t, x) => t + x.price, 0) / peers.length : p.price;
  const cheaper = peers.filter((x) => x.price < p.price).length;
  const withWh = peers.filter((x) => x.batteryStandardWh > 0);
  const bigger = withWh.filter((x) => x.batteryStandardWh > wh).length;
  const sections: PtSection[] = [];
  sections.push({
    h2: `${p.name}: visão geral`,
    blocks: [
      { text: `${focus} em ebikedirect.eu: ${isAcc ? `${p.name} da ${p.brand} é um acessório para bicicletas elétricas por ${price}, enviado por transportadora e com 2 anos de garantia.` : `esta ${noun} da ${p.brand} tem ${motor}${wh ? ` e uma bateria de ${wh} Wh` : ''}. Custa ${price}, com 2 anos de garantia e 30 dias para devolução.`}` },
      ...(isAcc ? [] : [{ text: CATEGORY_TEXT[p.category] || '' }, { text: WHO_TEXT[p.category] || '' }]),
    ].filter((b) => b.text),
  });
  if (specs.length) sections.push({ h2: 'Equipamento em detalhe', blocks: specs.map(([k, v]) => ({ h3: k, text: `${k}: ${v}.` })) });
  if (!isAcc) {
    sections.push({
      h2: 'Em resumo',
      blocks: [{ text: `Marca: ${p.brand}. Categoria: ${PT_CATEGORY_LABEL[p.category] || p.category}. Motor: ${motor}.${wh ? ` Bateria: ${wh} Wh.` : ''}${p.torqueNm > 0 ? ` Binário do motor: até ${p.torqueNm} Nm.` : ''}${p.weightKg > 0 ? ` Peso: ${p.weightKg} kg.` : ''} Preço: ${price}, 2 anos de garantia, entrega por transportadora com marcação. ${frames(p)}` }],
    });
  }
  const secs = e.secondary.slice(0, 5).map((s) => s.keyword);
  if (secs.length) {
    const facts = isAcc
      ? [`${p.name} custa ${price}.`, `O artigo é da ${p.brand}.`, `Paga-se por transferência bancária, cartão, Apple Pay, Google Pay ou cripto; em cripto o preço é ${crypto} (10 % de desconto).`, '2 anos de garantia e 30 dias para devolução.', 'A entrega é feita por transportadora; os custos e prazos aparecem ao concluir a compra.']
      : [`Custa ${price}; pode pagar por transferência bancária, cartão, Apple Pay, Google Pay ou cripto (${crypto} com 10 % de desconto).`, `O motor é um ${motor}${p.torqueNm > 0 ? ` com binário até ${p.torqueNm} Nm` : ''}.`, wh ? `A bateria tem uma capacidade de ${wh} Wh${p.rangeKm > 0 ? `, e o fabricante indica uma autonomia até ${p.rangeKm} km` : ''}.` : 'A capacidade da bateria está indicada nas especificações acima.', frames(p), 'Entrega por transportadora com plataforma elevatória, 2 anos de garantia e 30 dias para devolução.'];
    const keys = isAcc ? (['price', 'brands', 'range', 'cheapest', 'delivery'] as const) : (['price', 'motor', 'battery', 'frame', 'delivery'] as const);
    const labels = isAcc ? ['Preço', 'Marca', 'Pagamento', 'Garantia e devolução', 'Entrega'] : ['Preço', 'Motor', 'Bateria', 'Tamanhos do quadro', 'Entrega e garantia'];
    sections.push({ h2: 'Preço, motor, bateria e entrega', blocks: topicBlocks(secs, facts.map((text, i) => ({ key: keys[i], label: labels[i], text })), 'pt', isAcc ? [p.brand] : [p.brand, p.name]) });
  }
  if (!isAcc && peers.length >= 3) {
    const diff = ((p.price - avg) / avg) * 100;
    const pos = `Nesta categoria a loja oferece mais ${peers.length} modelos. Com ${price}, esta bicicleta está ${Math.abs(Math.round(diff)) < 3 ? 'perto da média' : diff > 0 ? `cerca de ${Math.round(diff)} % acima da média` : `cerca de ${Math.abs(Math.round(diff))} % abaixo da média`} de ${fmt(avg)}; ${cheaper} destes modelos custam menos.`;
    const bat = wh > 0 && withWh.length >= 3 ? ` A bateria de ${wh} Wh é ${bigger === 0 ? 'a maior' : bigger < withWh.length / 3 ? 'uma das maiores' : bigger < (withWh.length * 2) / 3 ? 'de tamanho médio' : 'bastante compacta'} da categoria; ${bigger} modelos têm maior capacidade.` : '';
    sections.push({ h2: 'Preço e bateria em comparação', blocks: [{ text: pos + bat }] });
  }
  sections.push({
    h2: 'Preço, pagamento, entrega e garantia',
    blocks: [{ text: `O preço é ${price}. Paga-se por transferência bancária, cartão, Apple Pay ou Google Pay e os dados de pagamento chegam por e-mail depois da encomenda; em cripto o preço é ${crypto} (10 % de desconto). ${p.price < 1000 ? 'Acresce um custo fixo de transporte de 49 €; a partir de uma encomenda de 1.000 € a entrega é gratuita.' : 'Para este valor de encomenda a entrega é gratuita.'} O artigo é entregue por transportadora com marcação. Aplicam-se 2 anos de garantia e 30 dias para devolução.` }],
  });
  const faqKw = e.faq.slice(0, 5).map((f) => f.keyword);
  const base = isAcc
    ? [
      { q: `Quanto custa ${p.name}?`, a: `${p.name} custa ${price}. Pagando em cripto o preço é ${crypto} (10 % de desconto).` },
      { q: 'Este artigo serve para qualquer bicicleta elétrica?', a: 'Depende das medidas de montagem. Antes de encomendar verifique o diâmetro, a fixação e o espaço na sua bicicleta; em caso de dúvida escreva para sales@ebikedirect.eu.' },
      { q: 'De que marca é o artigo?', a: `O artigo é da ${p.brand}.` },
      { q: 'Que garantia e direito de devolução se aplicam?', a: 'Aplicam-se 2 anos de garantia e 30 dias para devolução.' },
      { q: 'Como se paga o artigo?', a: `Paga-se por transferência bancária, cartão, Apple Pay, Google Pay ou cripto, e os dados de pagamento chegam por e-mail depois da encomenda. Com cripto poupa 10 %, ou seja, ${fmt2(p.price * 0.1)} neste artigo.` },
    ]
    : [
      { q: 'Quanto custa esta bicicleta?', a: `${price}${p.price < 1000 ? ', mais o custo fixo de transporte de 49 € para encomendas inferiores a 1.000 €' : ', entrega gratuita'}. Pagando em cripto o preço é ${crypto}.` },
      { q: 'Que motor tem esta bicicleta?', a: `${motor}${p.torqueNm > 0 ? `, com binário até ${p.torqueNm} Nm` : ''}. O motor move uma ${noun}${wh ? ` com bateria de ${wh} Wh` : ''} da ${p.brand}.` },
      { q: 'Que capacidade tem a bateria?', a: wh ? `A bateria tem uma capacidade de ${wh} Wh${p.rangeKm > 0 ? `, e o fabricante indica uma autonomia até ${p.rangeKm} km` : ''}.` : 'A capacidade da bateria está indicada nas especificações.' },
      { q: 'Em que tamanhos está disponível esta bicicleta?', a: frames(p) },
      { q: 'Esta bicicleta está disponível de imediato?', a: 'Sim, está em stock. É entregue por transportadora com plataforma elevatória, com marcação; aplicam-se 2 anos de garantia e 30 dias para devolução.' },
    ];
  const faqs = base.map((f, i) => (faqKw[i] ? { q: `${ptDisplay(faqKw[i])}: ${f.q}`, a: f.a } : f));
  const words = sections.reduce((t, s) => t + wc(s.h2) + s.blocks.reduce((b, bl) => b + wc(bl.text) + (bl.h3 ? wc(bl.h3) : 0), 0), 0) + faqs.reduce((t, f) => t + wc(f.q) + wc(f.a), 0);
  return { lead, sections, faqs, words, specs };
}

export const ptRelated = frRelated;
