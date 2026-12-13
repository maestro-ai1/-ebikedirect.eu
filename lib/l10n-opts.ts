// Option labels (battery, colour, frame size) and units of the German catalogue as shown on translated pages (fr, en).
// German stays untouched. Brand names, model names and manufacturer colour names (English already) are never changed.
type Lg = 'fr' | 'en' | 'nl' | 'es' | 'it' | 'pt';
const isLg = (l: string): l is Lg => l === 'fr' || l === 'en' || l === 'nl' || l === 'es' || l === 'it' || l === 'pt';

const EXACT: Record<Lg, Record<string, string>> = {
  pt: {
    'Farbe laut Abbildung, weitere nach Verfügbarkeit': 'Cor como na imagem, outras conforme disponibilidade', 'Farbe laut Abbildung': 'Cor como na imagem',
    'Schwarz': 'Preto', 'Grau': 'Cinzento', 'Violett': 'Violeta', 'Blau': 'Azul', 'Anthrazit': 'Antracite', 'Standard': 'Padrão', 'Beige': 'Bege',
    'Ohne Akku': 'Sem bateria', 'Akku laut Datenblatt': 'Bateria conforme ficha técnica', 'Integrierter Akku (Daten laut Hersteller)': 'Bateria integrada (dados do fabricante)',
    'Einheitsgröße': 'Tamanho único', 'Im Grundpreis enthalten': 'Incluído no preço base',
  },
  it: {
    'Farbe laut Abbildung, weitere nach Verfügbarkeit': 'Colore come in figura, altri secondo disponibilità', 'Farbe laut Abbildung': 'Colore come in figura',
    'Schwarz': 'Nero', 'Grau': 'Grigio', 'Violett': 'Viola', 'Blau': 'Blu', 'Anthrazit': 'Antracite', 'Standard': 'Standard', 'Beige': 'Beige',
    'Ohne Akku': 'Senza batteria', 'Akku laut Datenblatt': 'Batteria secondo scheda tecnica', 'Integrierter Akku (Daten laut Hersteller)': 'Batteria integrata (dati del produttore)',
    'Einheitsgröße': 'Taglia unica', 'Im Grundpreis enthalten': 'Incluso nel prezzo base',
  },
  es: {
    'Farbe laut Abbildung, weitere nach Verfügbarkeit': 'Color como en la imagen, otros según disponibilidad', 'Farbe laut Abbildung': 'Color como en la imagen',
    'Schwarz': 'Negro', 'Grau': 'Gris', 'Violett': 'Violeta', 'Blau': 'Azul', 'Anthrazit': 'Antracita', 'Standard': 'Estándar', 'Beige': 'Beige',
    'Ohne Akku': 'Sin batería', 'Akku laut Datenblatt': 'Batería según ficha técnica', 'Integrierter Akku (Daten laut Hersteller)': 'Batería integrada (datos del fabricante)',
    'Einheitsgröße': 'Talla única', 'Im Grundpreis enthalten': 'Incluido en el precio base',
  },
  nl: {
    'Farbe laut Abbildung, weitere nach Verfügbarkeit': 'Kleur zoals afgebeeld, andere kleuren afhankelijk van beschikbaarheid', 'Farbe laut Abbildung': 'Kleur zoals afgebeeld',
    'Schwarz': 'Zwart', 'Grau': 'Grijs', 'Violett': 'Paars', 'Blau': 'Blauw', 'Anthrazit': 'Antraciet', 'Standard': 'Standaard', 'Beige': 'Beige',
    'Ohne Akku': 'Zonder accu', 'Akku laut Datenblatt': 'Accu volgens specificaties', 'Integrierter Akku (Daten laut Hersteller)': 'Geïntegreerde accu (gegevens van de fabrikant)',
    'Einheitsgröße': 'Eén maat', 'Im Grundpreis enthalten': 'Inbegrepen in de basisprijs',
  },
  en: {
    'Farbe laut Abbildung, weitere nach Verfügbarkeit': 'Colour as shown, others subject to availability', 'Farbe laut Abbildung': 'Colour as shown',
    'Schwarz': 'Black', 'Grau': 'Grey', 'Violett': 'Purple', 'Blau': 'Blue', 'Anthrazit': 'Anthracite', 'Standard': 'Standard', 'Beige': 'Beige',
    'Ohne Akku': 'Without battery', 'Akku laut Datenblatt': 'Battery as per data sheet', 'Integrierter Akku (Daten laut Hersteller)': 'Integrated battery (data from the manufacturer)',
    'Einheitsgröße': 'One size', 'Im Grundpreis enthalten': 'Included in the base price',
  },
  fr: {
    'Farbe laut Abbildung, weitere nach Verfügbarkeit': 'Couleur selon l’illustration, autres selon disponibilité', 'Farbe laut Abbildung': 'Couleur selon l’illustration',
    'Schwarz': 'Noir', 'Grau': 'Gris', 'Violett': 'Violet', 'Blau': 'Bleu', 'Anthrazit': 'Anthracite', 'Standard': 'Standard', 'Beige': 'Beige',
    'Ohne Akku': 'Sans batterie', 'Akku laut Datenblatt': 'Batterie selon la fiche technique', 'Integrierter Akku (Daten laut Hersteller)': 'Batterie intégrée (données du fabricant)',
    'Einheitsgröße': 'Taille unique', 'Im Grundpreis enthalten': 'Inclus dans le prix de base',
  },
};

/** 27,5 Zoll -> 27.5 inch (en) / 27,5 pouces (fr); 28 Zoll -> 28 inch / 28 pouces. */
export function unitsLocal(lg: string, s: string): string {
  if (!isLg(lg)) return s;
  const unit = lg === 'fr' ? 'pouces' : lg === 'es' ? 'pulgadas' : lg === 'it' ? 'pollici' : lg === 'pt' ? 'polegadas' : 'inch';
  let o = s.replace(/(\d+),(\d+)\s*Zoll\b/g, (_m, a, b) => (lg === 'en' ? `${a}.${b}` : `${a},${b}`) + ' ' + unit).replace(/(\d+)\s*Zoll\b/g, '$1 ' + unit);
  if (lg === 'en') o = o.replace(/(\d),(\d{1,2})(?!\d)/g, '$1.$2');
  return o;
}

/** Label of a battery, colour or frame size option. */
export function optLabel(lg: string, s: string): string {
  if (!isLg(lg)) return s;
  const ex = EXACT[lg][s];
  if (ex) return ex;
  let o = s;
  const bat = lg === 'en' ? 'Battery' : lg === 'nl' ? 'Accu' : lg === 'es' ? 'Batería' : lg === 'it' ? 'Batteria' : lg === 'pt' ? 'Bateria' : 'Batterie';
  const swap = lg === 'en' ? 'Swappable battery' : lg === 'nl' ? 'Verwisselbare accu' : lg === 'es' ? 'Batería extraíble' : lg === 'it' ? 'Batteria estraibile' : lg === 'pt' ? 'Bateria amovível' : 'Batterie amovible';
  o = o.replace(/^Wechselakku\b/, swap).replace(/^Akku\b/, bat);
  o = o.replace(/\bglänzend\b/g, lg === 'en' ? 'glossy' : lg === 'nl' ? 'glanzend' : lg === 'es' ? 'brillante' : lg === 'it' ? 'lucido' : lg === 'pt' ? 'brilhante' : 'brillant');
  return unitsLocal(lg, o);
}

/** Motor type words of the German catalogue (Hinterradmotor, Mittelmotor ...) as shown on translated pages. */
export function motorLocal(lg: string, s: string): string {
  if (!isLg(lg)) return s;
  const en = lg === 'en'; const nl = lg === 'nl'; const es = lg === 'es'; const it = lg === 'it'; const pt = lg === 'pt';
  return s
    .replace(/Hinterradnabenmotor|Hinterradmotor|Heckmotor/g, en ? 'rear hub motor' : it ? 'motore nel mozzo posteriore' : pt ? 'motor no cubo traseiro' : es ? 'motor en la rueda trasera' : nl ? 'achterwielmotor' : 'moteur de roue arrière')
    .replace(/Vorderradnabenmotor|Vorderradmotor|Frontmotor/g, en ? 'front hub motor' : it ? 'motore nel mozzo anteriore' : pt ? 'motor no cubo dianteiro' : es ? 'motor en la rueda delantera' : nl ? 'voorwielmotor' : 'moteur de roue avant')
    .replace(/Mittelmotor/g, en ? 'mid-drive motor' : it ? 'motore centrale' : pt ? 'motor central' : es ? 'motor central' : nl ? 'middenmotor' : 'moteur central')
    .replace(/Nabenmotor/g, en ? 'hub motor' : it ? 'motore nel mozzo' : pt ? 'motor no cubo' : es ? 'motor de buje' : nl ? 'naafmotor' : 'moteur moyeu');
}
