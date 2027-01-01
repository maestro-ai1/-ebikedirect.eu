import type { Product } from '@/lib/types';
import { PRODUCTS } from '@/lib/products';
import productKeywords from '@/data/keywords/products.json';

// Pages built from the approved-draft German keyword map (data/keywords/de.json).
// Stock check: a page exists only when the catalogue really holds what it names.
// Map entries without stock (damen, herren, gebraucht, falt, kinder, senioren, leasing,
// all accessories and the brands without products) stay on the "to source" list.
export interface MappedPageDef {
  path: string; // no trailing slash
  type: 'category' | 'brand' | 'accessory';
  category?: Product['category'];
  brand?: string; // value of product.brand
  accessory?: string; // value of product.accessory
  motor?: string; // regular expression source matched against product.motor (motor-maker hubs)
  /** Filter page built from evidence in the catalogue data (frame form in the model name or frame-size field, carbon frame or listed weight, wheel size in the spec list). */
  /** Shows only the first N models (hub pages that must not repeat the full catalogue). */
  limit?: number;
  filter?: 'damen' | 'herren' | 'leicht-carbon' | 'radgroesse' | 'motor-hub' | 'guenstig' | 'crossbike' | 'fully';
  /** One sentence telling visitors exactly how the list is selected. */
  note?: string;
}

const STATIC_PAGES: MappedPageDef[] = [
  { path: '/e-bikes', type: 'category' },
  { path: '/e-bikes/e-mountainbikes', type: 'category', category: 'E-MTB' },
  { path: '/e-bikes/trekking-e-bikes', type: 'category', category: 'E-Trekking' },
  { path: '/e-bikes/city-e-bikes', type: 'category', category: 'E-City' },
  { path: '/e-bikes/s-pedelec', type: 'category', category: 'Speed-Pedelec' },
  { path: '/e-bikes/cargo-bikes', type: 'category', category: 'Cargo-E-Bike' },
  { path: '/e-bikes/falt-e-bikes', type: 'category', category: 'Falt-E-Bike' },
  { path: '/e-bikes/e-rennrad-gravel', type: 'category', category: 'E-Gravel' },
  { path: '/e-bikes/kinder-jugend', type: 'category', category: 'E-Kinder' },
  { path: '/e-bikes/damen', type: 'category', filter: 'damen', note: 'Zu dieser Liste zählen Modelle, deren Modellname, Rahmenangabe oder Ausstattungsliste einen Tiefeinstieg oder eine Damen-Rahmenform ausweist (zum Beispiel Wave, Low, Easy Entry oder Trapez).' },
  { path: '/e-bikes/herren', type: 'category', filter: 'herren', note: 'Zu dieser Liste zählen Modelle, deren Modellname, Rahmenangabe oder Ausstattungsliste einen Diamant- oder Herrenrahmen ausweist.' },
  { path: '/e-bikes/leichte-carbon-e-bikes', type: 'category', filter: 'leicht-carbon', note: 'Zu dieser Liste zählen Modelle mit Carbonrahmen laut Ausstattungsliste sowie Modelle, für die der Hersteller ein Gewicht von höchstens 22 kg nennt.' },
  { path: '/e-bikes/radgroesse', type: 'category', filter: 'radgroesse', limit: 18, note: 'Auswahl von Modellen mit kleinen Laufrädern (zum Beispiel 16 und 20 Zoll), sortiert von klein nach groß, wie die Größe in der Ausstattungsliste steht. Modelle mit 27,5, 28 oder 29 Zoll finden Sie in den Kategorien und bei den Marken.' },
  { path: '/e-bikes/motor-antrieb', type: 'category', filter: 'motor-hub', limit: 9, note: 'Eine Auswahl von Modellen mit Antrieb. Nach Motorhersteller sortiert finden Sie alle Modelle auf den Seiten:' },
  { path: '/e-bikes/guenstig', type: 'category', filter: 'guenstig', note: 'Zu dieser Liste zählen alle E-Bikes im Sortiment bis 2.500 €, sortiert vom niedrigsten Preis aufwärts. Der Preis steht bei jedem Modell, es gibt keine Streichpreise und keine versteckten Aufschläge.' },
  { path: '/e-bikes/e-crossbikes', type: 'category', filter: 'crossbike', note: 'Zu dieser Liste zählen Modelle, deren Modellname Cross enthält.' },
  { path: '/e-bikes/e-fully-mtb', type: 'category', filter: 'fully', note: 'Zu dieser Liste zählen E-Mountainbikes, deren Rahmenangabe oder Beschreibung einen Fully- beziehungsweise Hinterbau nennt.' },
  { path: '/zubehoer', type: 'accessory' },
  { path: '/zubehoer/schloesser', type: 'accessory', accessory: 'schloesser' },
  { path: '/zubehoer/helme', type: 'accessory', accessory: 'helme' },
  { path: '/zubehoer/taschen-koerbe', type: 'accessory', accessory: 'taschen-koerbe' },
  { path: '/zubehoer/gepaecktraeger-anhaenger', type: 'accessory', accessory: 'gepaecktraeger-anhaenger' },
  { path: '/zubehoer/schutzbleche-staender', type: 'accessory', accessory: 'schutzbleche-staender' },
  { path: '/zubehoer/handyhalter', type: 'accessory', accessory: 'handyhalter' },
  { path: '/zubehoer/werkzeug-pflege', type: 'accessory', accessory: 'werkzeug-pflege' },
  { path: '/zubehoer/regenschutz-bekleidung', type: 'accessory', accessory: 'regenschutz-bekleidung' },
  { path: '/zubehoer/beleuchtung', type: 'accessory', accessory: 'beleuchtung' },
  { path: '/zubehoer/sattel-lenker', type: 'accessory', accessory: 'sattel-lenker' },
  { path: '/zubehoer/gps-fahrradcomputer', type: 'accessory', accessory: 'gps-fahrradcomputer' },
  { path: '/zubehoer/trinkflaschen-flaschenhalter', type: 'accessory', accessory: 'trinkflaschen-flaschenhalter' },
  { path: '/zubehoer/pedale', type: 'accessory', accessory: 'pedale' },
  { path: '/zubehoer/luftpumpen-inflatoren', type: 'accessory', accessory: 'luftpumpen-inflatoren' },
  { path: '/marken/cube', type: 'brand', brand: 'Cube' },
  { path: '/marken/specialized', type: 'brand', brand: 'Specialized' },
  { path: '/marken/riese-und-mueller', type: 'brand', brand: 'Riese & Müller' },
  { path: '/marken/haibike', type: 'brand', brand: 'Haibike' },
  { path: '/marken/kalkhoff', type: 'brand', brand: 'Kalkhoff' },
  { path: '/marken/gazelle', type: 'brand', brand: 'Gazelle' },
  { path: '/marken/tenways', type: 'brand', brand: 'Tenways' },
  { path: '/marken/focus', type: 'brand', brand: 'Focus' },
  { path: '/marken/winora', type: 'brand', brand: 'Winora' },
  { path: '/marken/ghost', type: 'brand', brand: 'Ghost' },
  { path: '/marken/ktm', type: 'brand', brand: 'KTM' },
  { path: '/marken/trek', type: 'brand', brand: 'Trek' },
  { path: '/marken/giant', type: 'brand', brand: 'Giant' },
  { path: '/marken/bosch', type: 'brand', motor: 'bosch' },
  { path: '/marken/shimano', type: 'brand', motor: 'shimano' },
  { path: '/marken/yamaha-motor', type: 'brand', motor: 'yamaha' },
];

/** URL slug of a brand: Riese & Müller -> riese-und-mueller. */
export function brandSlug(brand: string): string {
  return brand
    .toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .replace(/&/g, ' und ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

// Every brand that has at least one bike in the catalogue gets its own hub page (stock is confirmed by the owner).
const KNOWN = new Set(STATIC_PAGES.map((p) => p.path));
const DYNAMIC_BRANDS = [...new Set(PRODUCTS.filter((p) => p.category !== 'Zubehör').map((p) => p.brand))]
  .map((brand): MappedPageDef => ({ path: `/marken/${brandSlug(brand)}`, type: 'brand', brand }))
  .filter((p) => !KNOWN.has(p.path));

export const MAPPED_PAGES: MappedPageDef[] = [...STATIC_PAGES, ...DYNAMIC_BRANDS];

export function getMappedPage(path: string): MappedPageDef | undefined {
  const p = path.replace(/\/$/, '') || '/';
  return MAPPED_PAGES.find((m) => m.path === p);
}

/** Price ceiling of the "günstige E-Bikes" page: the bikes in the catalogue up to this price (28 of 907 on 2026-12-30). */
export const GUENSTIG_MAX_EUR = 2500;

const FRAME_TEXT =(p: Product) => `${p.name} ${(p.options?.frameSizes || []).join(' ')} ${p.specs?.['Rahmen'] || ''}`.toLowerCase();
const LOW_FRAME = /(damen|wave|tiefeinsteiger|tiefeinstieg|easy entry|trapez|\blow\b|lowstep|step-through|stepthrough|\blady\b)/;
const HIGH_FRAME = /(diamant|diamond|herren|\bgent\b)/;
function matchesFilter(f: NonNullable<MappedPageDef['filter']>, p: Product): boolean {
  const t = FRAME_TEXT(p);
  if (f === 'damen') return LOW_FRAME.test(t) && !HIGH_FRAME.test(t);
  if (f === 'herren') return HIGH_FRAME.test(t) && !LOW_FRAME.test(t);
  if (f === 'leicht-carbon') return /carbon/i.test(p.specs?.['Rahmen'] || '') || (p.weightKg > 0 && p.weightKg <= 22);
  if (f === 'radgroesse') return !!(p.specs && p.specs['Laufradgröße']);
  // Evidence rules for the filter pages added 2026-12-31. Every rule reads a field the product page itself shows.
  if (f === 'guenstig') return p.price <= GUENSTIG_MAX_EUR;
  if (f === 'crossbike') return /cross/i.test(p.name);
  if (f === 'fully') return p.category === 'E-MTB' && /fully|vollgefedert|full.?suspension|\bfs\b|hinterbau/i.test(`${p.name} ${p.shortDescription} ${p.specs?.['Rahmen'] || ''}`);
  return !!p.motor;
}

export const PER_PAGE = 9;

/** Products shown on a mapped landing page (category, brand, motor maker or accessory group). */
export function productsForPath(path: string): Product[] {
  const def = getMappedPage(path);
  if (!def) return [];
  if (def.filter) {
    let list = PRODUCTS.filter((p) => p.category !== 'Zubehör' && matchesFilter(def.filter!, p));
    if (def.filter === 'guenstig') list = [...list].sort((a, b) => a.price - b.price);
    if (def.filter === 'radgroesse') { const sz = (p: Product) => parseFloat(String(p.specs['Laufradgröße']).replace(',', '.')) || 99; list = [...list].sort((a, b) => sz(a) - sz(b)); }
    return def.limit ? list.slice(0, def.limit) : list;
  }
  if (def.motor) return byVolume(PRODUCTS.filter((p) => p.category !== 'Zubehör' && new RegExp(def.motor!, 'i').test(p.motor)));
  if (def.brand) return byVolume(PRODUCTS.filter((p) => p.brand === def.brand));
  if (def.accessory) return byVolume(PRODUCTS.filter((p) => p.accessory === def.accessory));
  if (def.type === 'accessory') return byVolume(PRODUCTS.filter((p) => p.category === 'Zubehör'));
  if (def.category) return byVolume(PRODUCTS.filter((p) => p.category === def.category));
  return byVolume(PRODUCTS.filter((p) => p.category !== 'Zubehör'));
}

const KEYWORD_VOLUME = new Map<string, number>(
  Object.entries((productKeywords as { products: Record<string, { primary?: { volume?: number } }> }).products).map(([slug, e]) => [slug, e.primary?.volume ?? 0])
);

/** Highest search volume first, so the money models sit on listing page 1 and get crawled first. Stable: equal volumes keep catalogue order. */
function byVolume(list: Product[]): Product[] {
  return list.map((p, i) => ({ p, i })).sort((a, b) => (KEYWORD_VOLUME.get(b.p.slug) ?? 0) - (KEYWORD_VOLUME.get(a.p.slug) ?? 0) || a.i - b.i).map((x) => x.p);
}

export function listingPageCount(path: string): number {
  return Math.max(1, Math.ceil(productsForPath(path).length / PER_PAGE));
}

/** URL of listing page n (page 1 keeps the plain path). */
export function listingUrl(path: string, n: number): string {
  return n <= 1 ? path : `${path}/page/${n}`;
}
