import esProducts from '@/data/keywords/es-products.json';
import { PRODUCTS } from '@/lib/products';
import type { Product } from '@/lib/types';
import { optLabel } from '@/lib/l10n-opts';
import { frRelated } from '@/lib/l10n-product';
import { topicBlocks } from '@/lib/topics';

// Spanish (ES database) product pages: keywords (data/keywords/es-products.json), title, description, specs and copy, all built from catalogue data.
// Nothing is invented: every sentence comes from a spec value, the price, or shop terms the owner confirmed. No VAT wording.
export interface EsKw { keyword: string; volume: number; kd: number | null; intent: string }
export interface EsEntry { primary: EsKw & { source: string }; secondary: EsKw[]; faq: EsKw[] }

const MAP = (esProducts as unknown as { products: Record<string, EsEntry> }).products;
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const DISP: Record<string, string> = { emtb: 'eMTB', mtb: 'MTB', ktm: 'KTM', qio: 'QiO', abus: 'ABUS', bmx: 'BMX' };
/** "cube reaction pro" -> "Cube reaction pro": the keyword as it is written in a title or heading. */
export const esDisplay = (kw: string) => {
  const w = kw.split(' ').map((x) => DISP[x] || x);
  return DISP[kw.split(' ')[0]] ? w.join(' ') : cap(w.join(' '));
};

export function esEntry(p: Product): EsEntry {
  const e = MAP[p.slug];
  if (e) return e;
  return { primary: { keyword: `comprar ${p.name.toLowerCase()}`, volume: 0, kd: null, intent: 'T', source: 'name' }, secondary: [], faq: [] };
}

const fmt = (n: number) => new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 }).format(n).replace(/\s+/g, ' ');
const fmt2 = (n: number) => new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' }).format(n).replace(/\s+/g, ' ');

export const ES_CATEGORY_LABEL: Record<string, string> = { 'E-MTB': 'Bicicleta eléctrica de montaña', 'E-Trekking': 'Bicicleta eléctrica trekking', 'E-City': 'Bicicleta eléctrica urbana', 'Speed-Pedelec': 'Speed pedelec', 'Cargo-E-Bike': 'Bicicleta eléctrica de carga', 'Falt-E-Bike': 'Bicicleta eléctrica plegable', 'E-Gravel': 'Bicicleta eléctrica gravel', 'E-Kinder': 'Bicicleta eléctrica para niños', 'Zubehör': 'Accesorio' };
const CAT_NOUN: Record<string, string> = { 'E-MTB': 'bicicleta eléctrica de montaña', 'E-Trekking': 'bicicleta eléctrica trekking', 'E-City': 'bicicleta eléctrica urbana', 'Speed-Pedelec': 'speed pedelec', 'Cargo-E-Bike': 'bicicleta eléctrica de carga', 'Falt-E-Bike': 'bicicleta eléctrica plegable', 'E-Gravel': 'bicicleta eléctrica gravel', 'E-Kinder': 'bicicleta eléctrica para niños' };

const CATEGORY_TEXT: Record<string, string> = {
  'E-MTB': 'Las bicicletas eléctricas de montaña combinan un motor central potente con un cuadro robusto y suspensión para senderos, pistas y subidas empinadas. Lo más importante son un par elevado, una batería grande y frenos fiables. Los modelos de doble suspensión dan más confort y control en terreno irregular; los hardtail son más ligeros y requieren menos mantenimiento.',
  'E-Trekking': 'Las bicicletas eléctricas trekking están pensadas para recorrer largas distancias por carretera y carril bici. Suelen llevar de serie portaequipajes, guardabarros y luces, una postura erguida y una batería grande para una gran autonomía. Sirven tanto para ir al trabajo cada día como para las excursiones de fin de semana.',
  'E-City': 'Las bicicletas eléctricas urbanas facilitan el uso diario en la ciudad: postura erguida, guardabarros, luces y, a menudo, un cuadro bajo para subir y bajar con facilidad. Se centran en el confort, la seguridad y el poco mantenimiento, y valen para ir al trabajo, hacer la compra o pasear.',
  'Speed-Pedelec': 'Las speed pedelec asisten hasta 45 km/h y en muchos países se consideran ciclomotores. Normalmente exigen matrícula, un permiso adecuado y casco, así que conviene comprobar la normativa del lugar donde se circula. Es la forma más rápida de cubrir trayectos largos al trabajo con la fuerza de las piernas y un motor.',
  'Cargo-E-Bike': 'Las bicicletas eléctricas de carga transportan niños, la compra o mercancía con la ayuda del motor. La distancia entre ejes larga y el cuadro estable dan un buen equilibrio, y el motor asume el peso. En el día a día suelen sustituir al segundo coche en los trayectos cortos.',
  'Falt-E-Bike': 'Las bicicletas eléctricas plegables se pliegan en un bulto pequeño y caben en el tren, en el maletero o en un piso. Las ruedas pequeñas y el cuadro compacto las hacen prácticas en la ciudad, y el motor ayuda en las cuestas y con el viento en contra.',
  'E-Kinder': 'Las bicicletas eléctricas para niños y adolescentes tienen un cuadro más pequeño, ruedas más pequeñas y un motor de arranque suave, para que los ciclistas jóvenes circulen con seguridad con asistencia desde la edad escolar. Un peso bajo, frenos fiables y la talla de cuadro correcta son esenciales. La batería suele ser más pequeña que en las bicicletas de adultos, por lo que la bicicleta sigue siendo ligera.',
  'E-Gravel': 'Las bicicletas eléctricas de carretera y gravel combinan un cuadro ligero con manillar de carretera, neumáticos de estrechos a medios y un motor compacto. Son más rápidas y deportivas que una trekking y encajan en asfalto, pistas y salidas largas. Muchos modelos llevan una batería pequeña y ligera para conservar la sensación de una bicicleta de carretera clásica.',
};
const WHO_TEXT: Record<string, string> = {
  'E-MTB': 'El modelo encaja con ciclistas que quieren más capacidad de subida y jornadas más largas en el campo sin perder el placer de pedalear.',
  'E-Trekking': 'El modelo encaja con quienes van al trabajo en bicicleta y con cicloturistas que quieren confort, capacidad de carga y mucha autonomía en trayectos largos.',
  'E-City': 'El modelo encaja con quien quiere llegar cómodo, seguro y sin sudar, dentro de la ciudad y en sus afueras.',
  'Speed-Pedelec': 'El modelo encaja con quienes van al trabajo y quieren recorrer distancias largas con rapidez y cumplen los requisitos legales para speed pedelec donde circulan.',
  'Cargo-E-Bike': 'El modelo encaja con familias y profesionales que quieren transportar niños o carga en bicicleta con seguridad.',
  'Falt-E-Bike': 'El modelo encaja con quienes combinan tren, coche y bicicleta y tienen poco espacio para guardarla.',
  'E-Kinder': 'El modelo encaja con niños y adolescentes que quieren circular con asistencia y con seguridad, y con padres que se fijan en el peso, los frenos y la talla de cuadro.',
  'E-Gravel': 'El modelo encaja con ciclistas deportivos que quieren llegar más lejos por asfalto y pistas, con ayuda en las subidas y con viento en contra.',
};

// ---------- specs: German catalogue values translated word by word; a value that still contains German is left out of the Dutch page
const SPEC_LABEL: Record<string, string> = { Motor: 'Motor', Akku: 'Batería', Display: 'Pantalla', Schaltung: 'Cambio', Bremsen: 'Frenos', Rahmen: 'Cuadro', Gabel: 'Horquilla', Reifen: 'Neumáticos', 'Laufradgröße': 'Tamaño de rueda', Drehmoment: 'Par motor', Gewicht: 'Peso', Reichweite: 'Autonomía', Antrieb: 'Transmisión', Federweg: 'Recorrido de suspensión', Geschwindigkeit: 'Velocidad', Sensor: 'Sensor', Bedieneinheit: 'Unidad de control', App: 'App', 'Gepäckträger': 'Portaequipajes', Vorbau: 'Potencia', Transport: 'Transporte', 'Passend für': 'Compatible con', Material: 'Material', Farbe: 'Color', 'Größe': 'Talla', 'Länge': 'Longitud', Inhalt: 'Contenido', Volumen: 'Volumen', Lieferumfang: 'Contenido del envío' };
const RULES: [RegExp, string][] = [
  [/\balle Modelle\b/gi, 'todos los modelos'], [/\bGravel Reifen\b/gi, 'neumáticos gravel'], [/\bReifen\b/gi, 'neumáticos'],
  [/&quot;|&ldquo;|&rdquo;/g, '"'], [/&amp;/g, '&'], [/&#39;|&rsquo;/g, '’'],
  [/Stufenlose Getriebe-Nabenschaltung/gi, 'cambio de buje continuo'], [/Stufenlose/gi, 'continuo'], [/Getriebeschaltung/gi, 'caja de cambios'], [/Nabenschaltung/gi, 'cambio de buje'], [/Kettenschaltung/gi, 'cambio de cadena'],
  [/(\d+)[- ]Gang/gi, '$1 velocidades'], [/(\d+) Gänge/gi, '$1 velocidades'], [/mit Riemenantrieb/gi, 'con transmisión por correa'], [/Riemenantrieb/gi, 'transmisión por correa'], [/\(Freilauf\)/gi, '(rueda libre)'], [/\(Rücktrittbremse\)/gi, '(freno de contrapedal)'], [/Rücktrittbremse/gi, 'freno de contrapedal'],
  [/hydraulische Scheibenbremse/gi, 'freno de disco hidráulico'], [/hydraulische Felgenbremse/gi, 'freno de llanta hidráulico'], [/Scheibenbremse/gi, 'freno de disco'], [/Felgenbremse/gi, 'freno de llanta'], [/hydraulische/gi, 'hidráulicos'], [/(\d)\/(\d)[- ]Kolben/gi, '$1/$2 pistones'], [/(\d)[- ]Kolben/gi, '$1 pistones'],
  [/Mittelmotor/gi, 'motor central'], [/Hinterradmotor/gi, 'motor en la rueda trasera'], [/Frontmotor/gi, 'motor en la rueda delantera'],
  [/mit integrierten Display/gi, 'con pantalla integrada'], [/Farb ?-?Display/gi, 'pantalla en color'], [/mit Schiebehilfe/gi, 'con ayuda al empuje'], [/Schiebehilfe/gi, 'ayuda al empuje'], [/inklusive Mini Remote/gi, 'incluido mando mini'],
  [/\(mit Update bis zu (\d+) Nm\)/gi, '(con actualización hasta $1 Nm)'], [/bis zu/gi, 'hasta'], [/\bbis\b/gi, 'hasta'],
  [/Starrgabel/gi, 'horquilla rígida'], [/Federgabel/gi, 'horquilla de suspensión'], [/Federweg/gi, 'recorrido'], [/\bZoll\b/gi, 'pulgadas'], [/Steckachse/gi, 'eje pasante'], [/Stahlfeder/gi, 'muelle de acero'], [/Spiralfeder/gi, 'muelle helicoidal'], [/Teleskop/gi, 'telescópico'], [/\bLuft\b/gi, 'aire'],
  [/\bohne Akku\b/gi, 'sin batería'], [/\bmit Akku\b/gi, 'con batería'], [/\bohne\b/gi, 'sin'], [/\bTiefeinsteiger\b/gi, 'cuadro bajo'], [/\bDiamant\b/gi, 'cuadro diamante'], [/\bFully\b/gi, 'doble suspensión'], [/\bTrapez\b/gi, 'cuadro trapecio'],
  [/Lithium[- ]?Ionen/gi, 'iones de litio'], [/\bStahl\b/gi, 'acero'], [/Pannenschutz/gi, 'protección antipinchazos'], [/herausnehmbar(er|e|en)?/gi, 'extraíble'],
  [/\babsenkbar\b/gi, 'con recorrido ajustable'], [/Diamantrahmen/gi, 'cuadro diamante'], [/Trapezrahmen/gi, 'cuadro trapecio'], [/Tiefeinstiegsrahmen/gi, 'cuadro bajo'],
  [/\bAluminium\b/gi, 'aluminio'], [/\bmit\b/gi, 'con'], [/\bund\b/gi, 'y'], [/\binklusive\b/gi, 'incluido'],
];
const GERMAN_LEFT = /([äöüß]|\b(der|die|das|ein|eine|für|nicht|auch|oder|zum|zur|beim|werden|wird|ist|sind|integriert|integrierter|integrierten|Akku|Bremsen|Schaltung|Rahmen|Gepäckträger|Schutzblech|Seitenständer|Aufnahme|Achsaufnahme|Anhänger|Auslieferung|kompatibel|universell|Fahrrad|Mischung|hinten|vorne|Schaft|Fach|Dämpfer)\b|[A-Za-z]{4,}(ung|keit|heit|lich)\b)/;
export function esSpecValue(v: string): string | null {
  let s = v;
  for (const [re, r] of RULES) s = s.replace(re, r);
  s = s.replace(/\s+/g, ' ').trim();
  if (GERMAN_LEFT.test(s)) return null;
  return s.charAt(0).toUpperCase() + s.slice(1);
}
export function esSpecs(p: Product): [string, string][] {
  const out: [string, string][] = [];
  for (const [k, v] of Object.entries(p.specs || {})) {
    const label = SPEC_LABEL[k];
    const val = label ? esSpecValue(v) : null;
    if (label && val) out.push([label, val]);
  }
  return out;
}

const nz = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
/** H1: the product name; when the main keyword is not part of the name, the keyword leads: "Cube nuroad race: Cube Nuroad Hybrid ...". */
export function esH1(p: Product): string {
  const e = esEntry(p);
  if (e.primary.source !== 'bank') return p.name;
  return nz(p.name).includes(nz(e.primary.keyword)) ? p.name : `${esDisplay(e.primary.keyword)}: ${p.name}`;
}

// ---------- title and description
export function esTitle(p: Product): string {
  const e = esEntry(p);
  const lead = e.primary.source === 'bank' && !p.name.toLowerCase().startsWith(e.primary.keyword.toLowerCase()) ? esDisplay(e.primary.keyword) : '';
  const tries = lead ? [`${lead}: comprar | ebikedirect.eu`, `${lead} | ebikedirect.eu`] : [];
  const name = [`${p.name}: comprar | ebikedirect.eu`, `${p.name} | ebikedirect.eu`];
  return [...tries, ...name].find((t) => t.length <= 60) || p.name.slice(0, 60);
}
export function esDescription(p: Product): string {
  const e = esEntry(p);
  const kwLead = e.primary.source === 'bank' && !p.name.toLowerCase().startsWith(e.primary.keyword.toLowerCase()) ? esDisplay(e.primary.keyword) : '';
  const lead = kwLead ? kwLead + ': ' + p.name : p.name;
  const wh = p.batteryStandardWh > 0 ? `, batería de ${p.batteryStandardWh} Wh` : '';
  const motor = esSpecValue(p.motor) || p.motor.split(' ').slice(0, 3).join(' ');
  const price = fmt(p.price);
  const tries = p.category === 'Zubehör'
    ? [`${lead} por ${price}. Compra online, 2 años de garantía, 30 días de devolución, entrega por transportista.`, `${lead} por ${price}. Compra online con 2 años de garantía y 30 días de devolución.`]
    : [`${lead}, ${motor}${wh}. ${price}, 2 años de garantía, entrega por transportista.`, `${lead}${wh}. ${price}, 2 años de garantía, 30 días de devolución, entrega por transportista.`, `${lead} por ${price}. 2 años de garantía, 30 días de devolución, entrega por transportista.`];
  let t = tries.find((x) => x.length >= 110 && x.length <= 158) || tries[tries.length - 1];
  if (t.length > 158) t = t.slice(0, 157).replace(/\s+\S*$/, '') + '.';
  if (t.length < 110) t += ' Paga con tarjeta, transferencia o cripto.';
  return t;
}

// ---------- page content
export interface EsSection { h2: string; blocks: { h3?: string; text: string }[] }
const wc = (s: string) => s.split(/\s+/).filter(Boolean).length;
const frames = (p: Product) => (p.options.frameSizes.length > 1 && p.options.frameSizes.every((x) => x.length < 25) ? `Está disponible en las tallas de cuadro ${p.options.frameSizes.map((x) => optLabel('es', x)).join(', ')}.` : 'La forma y la talla del cuadro las acordamos con usted al revisar el pedido.');

export function buildEsContent(p: Product): { lead: string; sections: EsSection[]; faqs: { q: string; a: string }[]; words: number; specs: [string, string][] } {
  const e = esEntry(p);
  const isAcc = p.category === 'Zubehör';
  const noun = isAcc ? 'accesorio' : (CAT_NOUN[p.category] || 'bicicleta eléctrica');
  const focus = e.primary.source === 'bank' ? esDisplay(e.primary.keyword) : p.name;
  const specs = esSpecs(p);
  const price = fmt(p.price), crypto = fmt2(p.price * 0.9);
  const wh = p.batteryStandardWh;
  const motor = esSpecValue(p.motor) || p.motor;
  const kwIn = e.primary.source !== 'bank' || nz(p.name).includes(nz(e.primary.keyword));
  const lead0 = isAcc
    ? `${p.name} de ${p.brand}: un accesorio para bicicletas eléctricas por ${price}. Entrega por transportista, 2 años de garantía y 30 días de devolución.`
    : `${p.name} de ${p.brand}: una ${noun} con ${motor}${wh ? ` y una batería de ${wh} Wh` : ''}${p.rangeKm > 0 ? `, autonomía según el fabricante de hasta ${p.rangeKm} km` : ''}. Precio: ${price}, entrega por transportista, 2 años de garantía.`;
  const lead = kwIn ? lead0 : `${focus}: ${lead0}`;
  const peers = PRODUCTS.filter((x) => x.category === p.category && x.slug !== p.slug);
  const avg = peers.length ? peers.reduce((t, x) => t + x.price, 0) / peers.length : p.price;
  const cheaper = peers.filter((x) => x.price < p.price).length;
  const withWh = peers.filter((x) => x.batteryStandardWh > 0);
  const bigger = withWh.filter((x) => x.batteryStandardWh > wh).length;
  const sections: EsSection[] = [];
  sections.push({
    h2: `${p.name}: resumen`,
    blocks: [
      { text: `${focus} en ebikedirect.eu: ${isAcc ? `${p.name} de ${p.brand} es un accesorio para bicicletas eléctricas por ${price}, enviado por transportista con 2 años de garantía.` : `esta ${noun} de ${p.brand} lleva ${motor}${wh ? ` y una batería de ${wh} Wh` : ''}. Cuesta ${price}, con 2 años de garantía y 30 días de devolución.`}` },
      ...(isAcc ? [] : [{ text: CATEGORY_TEXT[p.category] || '' }, { text: WHO_TEXT[p.category] || '' }]),
    ].filter((b) => b.text),
  });
  if (specs.length) sections.push({ h2: 'Equipamiento en detalle', blocks: specs.map(([k, v]) => ({ h3: k, text: `${k}: ${v}.` })) });
  if (!isAcc) {
    sections.push({
      h2: 'De un vistazo',
      blocks: [{ text: `Marca: ${p.brand}. Categoría: ${ES_CATEGORY_LABEL[p.category] || p.category}. Motor: ${motor}.${wh ? ` Batería: ${wh} Wh.` : ''}${p.torqueNm > 0 ? ` Par motor: hasta ${p.torqueNm} Nm.` : ''}${p.weightKg > 0 ? ` Peso: ${p.weightKg} kg.` : ''} Precio: ${price}, 2 años de garantía, entrega por transportista con cita previa. ${frames(p)}` }],
    });
  }
  const secs = e.secondary.slice(0, 5).map((s) => s.keyword);
  if (secs.length) {
    const facts = isAcc
      ? [`${p.name} cuesta ${price}.`, `El artículo es de ${p.brand}.`, `Se paga por transferencia bancaria, tarjeta, Apple Pay, Google Pay o cripto; con cripto el precio es ${crypto} (10 % de descuento).`, '2 años de garantía y 30 días de devolución.', 'La entrega se hace por transportista; los gastos y el plazo se ven al finalizar la compra.']
      : [`Cuesta ${price}; se puede pagar por transferencia bancaria, tarjeta, Apple Pay, Google Pay o cripto (${crypto} con 10 % de descuento).`, `El motor es un ${motor}${p.torqueNm > 0 ? ` con un par de hasta ${p.torqueNm} Nm` : ''}.`, wh ? `La batería tiene una capacidad de ${wh} Wh${p.rangeKm > 0 ? `, y el fabricante indica una autonomía de hasta ${p.rangeKm} km` : ''}.` : 'La capacidad de la batería figura en las especificaciones de arriba.', frames(p), 'Entrega por transportista con plataforma elevadora, 2 años de garantía y 30 días de devolución.'];
    const keys = isAcc ? (['price', 'brands', 'range', 'cheapest', 'delivery'] as const) : (['price', 'motor', 'battery', 'frame', 'delivery'] as const);
    const labels = isAcc ? ['Precio', 'Marca', 'Pago', 'Garantía y devolución', 'Entrega'] : ['Precio', 'Motor', 'Batería', 'Tallas de cuadro', 'Entrega y garantía'];
    sections.push({ h2: 'Precio, motor, batería y entrega', blocks: topicBlocks(secs, facts.map((text, i) => ({ key: keys[i], label: labels[i], text })), 'es', isAcc ? [p.brand] : [p.brand, p.name]) });
  }
  if (!isAcc && peers.length >= 3) {
    const diff = ((p.price - avg) / avg) * 100;
    const pos = `En esta categoría la tienda ofrece otros ${peers.length} modelos. Con ${price}, esta bicicleta está ${Math.abs(Math.round(diff)) < 3 ? 'cerca de la media' : diff > 0 ? `aproximadamente un ${Math.round(diff)} % por encima de la media` : `aproximadamente un ${Math.abs(Math.round(diff))} % por debajo de la media`} de ${fmt(avg)}; ${cheaper} de esos modelos son más baratos.`;
    const bat = wh > 0 && withWh.length >= 3 ? ` La batería de ${wh} Wh es ${bigger === 0 ? 'la mayor' : bigger < withWh.length / 3 ? 'una de las mayores' : bigger < (withWh.length * 2) / 3 ? 'de tamaño medio' : 'más bien compacta'} de la categoría; ${bigger} modelos tienen una capacidad mayor.` : '';
    sections.push({ h2: 'Precio y batería comparados', blocks: [{ text: pos + bat }] });
  }
  sections.push({
    h2: 'Precio, pago, entrega y garantía',
    blocks: [{ text: `El precio es ${price}. Se paga por transferencia bancaria, tarjeta, Apple Pay o Google Pay y los datos de pago llegan por correo electrónico tras el pedido; con cripto el precio es ${crypto} (10 % de descuento). ${p.price < 1000 ? 'Se añade una tarifa fija de transporte de 49 €; a partir de un pedido de 1.000 € la entrega es gratuita.' : 'Para este importe de pedido la entrega es gratuita.'} El artículo se entrega por transportista con cita previa. Se aplican 2 años de garantía y 30 días de devolución.` }],
  });
  const faqKw = e.faq.slice(0, 5).map((f) => f.keyword);
  const base = isAcc
    ? [
      { q: `¿Cuánto cuesta ${p.name}?`, a: `${p.name} cuesta ${price}. Si paga con cripto, el precio es ${crypto} (10 % de descuento).` },
      { q: '¿Sirve este artículo para cualquier bicicleta eléctrica?', a: 'Depende de las medidas de montaje. Antes de pedir, compruebe el diámetro, la fijación y el espacio de su bicicleta; para dudas escriba a sales@ebikedirect.eu.' },
      { q: '¿De qué marca es el artículo?', a: `El artículo es de ${p.brand}.` },
      { q: '¿Qué garantía y qué derecho de devolución se aplican?', a: 'Se aplican 2 años de garantía y 30 días de devolución.' },
      { q: '¿Cómo se paga el artículo?', a: `Se paga por transferencia bancaria, tarjeta, Apple Pay, Google Pay o cripto, y los datos de pago llegan por correo electrónico tras el pedido. Con cripto ahorra un 10 %, es decir, ${fmt2(p.price * 0.1)} en este artículo.` },
    ]
    : [
      { q: '¿Cuánto cuesta esta bicicleta?', a: `${price}${p.price < 1000 ? ', más la tarifa fija de transporte de 49 € en pedidos inferiores a 1.000 €' : ', entrega gratuita'}. Si paga con cripto, el precio es ${crypto}.` },
      { q: '¿Qué motor lleva esta bicicleta?', a: `${motor}${p.torqueNm > 0 ? `, con un par de hasta ${p.torqueNm} Nm` : ''}. El motor impulsa una ${noun}${wh ? ` con batería de ${wh} Wh` : ''} de ${p.brand}.` },
      { q: '¿Qué capacidad tiene la batería?', a: wh ? `La batería tiene una capacidad de ${wh} Wh${p.rangeKm > 0 ? `, y el fabricante indica una autonomía de hasta ${p.rangeKm} km` : ''}.` : 'La capacidad de la batería figura en las especificaciones.' },
      { q: '¿En qué tallas está disponible esta bicicleta?', a: frames(p) },
      { q: '¿Esta bicicleta está disponible de inmediato?', a: 'Sí, está en stock. Se entrega por transportista con plataforma elevadora con cita previa; se aplican 2 años de garantía y 30 días de devolución.' },
    ];
  const faqs = base.map((f, i) => (faqKw[i] ? { q: `${esDisplay(faqKw[i])}: ${f.q}`, a: f.a } : f));
  const words = sections.reduce((t, s) => t + wc(s.h2) + s.blocks.reduce((b, bl) => b + wc(bl.text) + (bl.h3 ? wc(bl.h3) : 0), 0), 0) + faqs.reduce((t, f) => t + wc(f.q) + wc(f.a), 0);
  return { lead, sections, faqs, words, specs };
}

export const esRelated = frRelated;
