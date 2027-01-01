import type { Locale } from '@/lib/i18n';
import type { Product } from '@/lib/types';

// Copy of the translated category, brand and accessory pages. Every sentence is built from catalogue data (counts, prices, motors, batteries)
// or from shop terms the owner confirmed (delivery by freight with lift gate, 2 years warranty, 30 days returns). No VAT wording.
export type PageKind = 'category' | 'brand' | 'accessory';

export interface Ctx { n: number; min: number; max: number; avg: number; whText: string; motors: string[]; brands: string[]; cheapest: Product; priciest: Product; fmt: (n: number) => string }

export interface L10nStrings {
  intl: string;
  home: string;
  eyebrow: Record<PageKind, string>;
  models: Record<PageKind, string>;
  noModels: string;
  seeAll: string;
  moreCategories: Record<PageKind, string>;
  topicsH2: (name: string) => string;
  topicLabels: Record<string, string>;
  hubLabels: string[];
  faqH2: (name: string) => string;
  intro: (kind: PageKind, h1: string, n: number, name: string) => string;
  categoryTag: Record<string, string>;
  notes: Record<string, string>;
  facts: (kind: PageKind, ctx: Ctx, name: string) => string[];
  faq: (kind: PageKind, ctx: Ctx, name: string) => { q: string; a: string }[];
  hub: {
    intro: (display: string, n: number) => string;
    allH2: string;
    models: (n: number) => string;
    facts: (h: HubCtx) => string[];
    faq: (h: HubCtx) => { q: string; a: string }[];
  };
}
export interface HubCtx { brands: string[]; total: number; top?: { name: string; n: number }; min: number; max: number; fmt: (n: number) => string }

const uniq = <T,>(a: T[]) => [...new Set(a)];
const list = (a: string[], and: string) => (a.length <= 1 ? a.join('') : `${a.slice(0, -1).join(', ')} ${and} ${a[a.length - 1]}`);

const FR_DELIVERY = 'La livraison se fait par transporteur avec hayon élévateur, sur rendez-vous. Jusqu’à 1 000 € de commande, un forfait transport de 49 € s’ajoute ; au-delà, la livraison est gratuite. Garantie de 2 ans et droit de retour de 30 jours.';

const FR: L10nStrings = {
  intl: 'fr-FR',
  home: 'Accueil',
  eyebrow: { category: 'Catégorie', brand: 'Marque', accessory: 'Accessoires' },
  models: { category: 'Modèles disponibles', brand: 'Modèles disponibles', accessory: 'Articles disponibles' },
  noModels: 'Aucun modèle n’est listé pour le moment.',
  seeAll: 'Voir toute la gamme dans la boutique',
  moreCategories: { category: 'Autres catégories', brand: 'Autres marques', accessory: 'Autres accessoires' },
  topicsH2: (name) => `${name} : prix, choix et livraison`,
  topicLabels: { range: 'La sélection', price: 'Les prix', brands: 'Les marques', cheapest: 'L’article le moins cher', battery: 'La batterie', motor: 'Les moteurs', delivery: 'Livraison et garantie' },
  hubLabels: ['La sélection', 'La marque la plus représentée', 'Les prix', 'Les fabricants de moteurs', 'Livraison et garantie'],
  faqH2: (name) => `Questions fréquentes : ${name}`,
  intro: (kind, h1, n, name) => {
    if (kind === 'accessory') return `${h1} : la boutique propose ${n === 1 ? 'l’article disponible' : `les ${n} articles disponibles`} de la rubrique ${name}, avec le prix et la mention des vélos compatibles. Commandez vos accessoires pour vélo électrique directement en ligne.`;
    if (kind === 'brand') return `${h1} : la boutique propose ${n === 1 ? 'le modèle disponible' : `les ${n} modèles disponibles`} ${name}, avec prix, moteur et capacité de batterie en un coup d’œil. Comparez les équipements et commandez en ligne, avec livraison par transporteur à l’adresse de votre choix.`;
    return `${h1} : la boutique propose ${n === 1 ? 'le modèle disponible' : `les ${n} modèles disponibles`} de la catégorie ${name}, avec prix, moteur et capacité de batterie en un coup d’œil. Comparez les équipements et commandez votre vélo électrique en ligne, avec livraison par transporteur à l’adresse de votre choix.`;
  },
  categoryTag: { 'E-MTB': 'VTT électrique', 'E-Trekking': 'Vélo trekking électrique', 'E-City': 'Vélo de ville électrique', 'Speed-Pedelec': 'Speed pedelec', 'Cargo-E-Bike': 'Vélo cargo électrique', 'Falt-E-Bike': 'Vélo pliant électrique', 'E-Gravel': 'Vélo gravel électrique', 'E-Kinder': 'Vélo électrique enfant' },
  notes: {
    '/e-bikes/damen': 'Cette liste réunit les modèles dont le nom, le cadre ou la fiche technique indique un cadre bas ou une forme de cadre pour femme (par exemple Wave, Low, Easy Entry ou Trapez).',
    '/e-bikes/herren': 'Cette liste réunit les modèles dont le nom, le cadre ou la fiche technique indique un cadre diamant ou un cadre homme.',
    '/e-bikes/motor-antrieb': 'Une sélection de modèles avec leur moteur. Retrouvez tous les modèles par fabricant de moteur sur les pages Bosch, Shimano et Yamaha.',
    '/e-bikes/guenstig': 'Cette liste comprend tous les vélos électriques du catalogue jusqu’à 2 500 €, classés du prix le plus bas au plus élevé. Le prix figure sur chaque modèle, sans prix barrés ni frais cachés.',
    '/e-bikes/e-crossbikes': 'Cette liste comprend les modèles dont le nom contient « Cross ».',
    '/e-bikes/e-fully-mtb': 'Cette liste comprend les VTT électriques dont la fiche du cadre ou la description mentionne une suspension intégrale ou un amortisseur arrière.',
    '/e-bikes/leichte-carbon-e-bikes': 'Cette liste comprend les modèles dont le cadre est en carbone d’après la liste d’équipement, ainsi que ceux dont le fabricant indique un poids de 22 kg au maximum.',
    '/e-bikes/radgroesse': 'Sélection de modèles à petites roues (par exemple 16 et 20 pouces), classés du plus petit au plus grand selon la taille indiquée dans la liste d’équipement. Les modèles en 27,5, 28 ou 29 pouces figurent dans les catégories et chez les marques.',
  },
  facts: (kind, c, name) => {
    const items = kind === 'accessory' ? 'article' : 'modèle';
    const delivery = 'La livraison se fait par transporteur sur rendez-vous. Garantie de 2 ans et droit de retour de 30 jours.';
    if (kind === 'accessory') {
      return [
        `La boutique propose ${c.n} ${c.n === 1 ? 'article' : 'articles'} dans la rubrique ${name}.`,
        `Les prix vont de ${c.fmt(c.min)} à ${c.fmt(c.max)}.`,
        `Les articles viennent des marques ${list(c.brands.slice(0, 5), 'et')}.`,
        `L’article le moins cher est le ${c.cheapest.name}, à ${c.fmt(c.cheapest.price)}.`,
        delivery,
      ];
    }
    return [
      `La boutique propose ${c.n} ${c.n === 1 ? items : 'modèles'} ${kind === 'brand' ? name : 'dans cette catégorie'}${c.brands.length > 1 ? `, des marques ${list(c.brands.slice(0, 5), 'et')}` : ''}.`,
      `Les prix vont de ${c.fmt(c.min)} à ${c.fmt(c.max)}, avec un prix moyen de ${c.fmt(c.avg)}.`,
      c.whText ? `Les batteries ont une capacité de ${c.whText}.` : 'La capacité de la batterie figure dans la fiche technique de chaque modèle.',
      c.motors.length ? `Les moteurs montés sont : ${c.motors.join(', ')}.` : 'Le moteur figure dans la fiche technique de chaque modèle.',
      'La livraison se fait par transporteur avec hayon élévateur, sur rendez-vous. Garantie de 2 ans et droit de retour de 30 jours.',
    ];
  },
  faq: (kind, c, name) => {
    if (kind === 'accessory') {
      return [
        { q: 'Quels articles sont disponibles ?', a: `La boutique propose ${c.n} ${c.n === 1 ? 'article' : 'articles'} de la rubrique ${name}, des marques ${list(c.brands.slice(0, 6), 'et')}.` },
        { q: 'Combien coûtent les articles ?', a: `Les prix vont de ${c.fmt(c.min)} à ${c.fmt(c.max)}.` },
        { q: 'De quelles marques sont les articles ?', a: `Les articles listés viennent des marques ${list(c.brands, 'et')}.` },
        { q: 'Quel est l’article le moins cher ?', a: `Le moins cher est le ${c.cheapest.name} de ${c.cheapest.brand}, à ${c.fmt(c.cheapest.price)}.` },
        { q: 'Quel est l’article le plus cher ?', a: `Le plus cher est le ${c.priciest.name} de ${c.priciest.brand}, à ${c.fmt(c.priciest.price)}.` },
      ];
    }
    const which = kind === 'brand' ? `Quels modèles ${name} sont disponibles ?` : 'Quels modèles sont disponibles dans cette catégorie ?';
    return [
      { q: which, a: `La boutique propose ${c.n} ${c.n === 1 ? 'modèle' : 'modèles'}${kind === 'brand' ? '' : `, des marques ${list(c.brands.slice(0, 8), 'et')}${c.brands.length > 8 ? ' et d’autres' : ''}`}.` },
      { q: 'Combien coûtent les modèles ?', a: `Les prix vont de ${c.fmt(c.min)} à ${c.fmt(c.max)}, avec un prix moyen de ${c.fmt(c.avg)}. Le modèle le moins cher est le ${c.cheapest.name} à ${c.fmt(c.cheapest.price)}.` },
      { q: 'Quels moteurs sont montés ?', a: c.motors.length ? `Les moteurs montés sont : ${c.motors.join(', ')}.` : 'Le moteur figure dans la fiche technique de chaque modèle.' },
      { q: 'Quelle est la capacité des batteries ?', a: c.whText ? `Les batteries ont une capacité de ${c.whText}.` : 'La capacité de la batterie figure dans la fiche technique de chaque modèle.' },
      { q: 'Comment les modèles sont-ils livrés ?', a: FR_DELIVERY },
    ];
  },
  hub: {
    intro: (d, n) => `${d} : voici les ${n} marques et fabricants de moteurs de la boutique, avec le nombre de modèles disponibles pour chacun. Cliquez sur une marque pour comparer ses modèles, leurs prix, moteurs et batteries.`,
    allH2: 'Toutes les marques',
    models: (n) => `${n} ${n === 1 ? 'modèle' : 'modèles'}`,
    facts: (h) => [
      `La boutique présente ${h.brands.length} marques et fabricants de moteurs, avec ${h.total} modèles au total.`,
      h.top ? `La marque qui propose le plus de modèles est ${h.top.name}, avec ${h.top.n} modèles.` : '',
      `Les prix des vélos électriques vont de ${h.fmt(h.min)} à ${h.fmt(h.max)}.`,
      'Les pages Bosch, Shimano et Yamaha réunissent les modèles par fabricant de moteur.',
      'La livraison se fait par transporteur avec hayon élévateur, sur rendez-vous. Garantie de 2 ans et droit de retour de 30 jours.',
    ],
    faq: (h) => [
      { q: 'Quelles marques de vélos électriques proposez-vous ?', a: `Nous proposons ${h.brands.length} marques et fabricants de moteurs, notamment ${h.brands.slice(0, 8).join(', ')}.` },
      { q: 'Quelle marque propose le plus de modèles ?', a: h.top ? `${h.top.name}, avec ${h.top.n} modèles disponibles.` : '' },
      { q: 'Quels fabricants de moteurs trouve-t-on ici ?', a: 'Les modèles sont regroupés sur les pages Bosch, Shimano et Yamaha selon le moteur monté.' },
      { q: 'Combien coûtent les vélos électriques ?', a: `Les prix vont de ${h.fmt(h.min)} à ${h.fmt(h.max)}.` },
      { q: 'Comment les vélos sont-ils livrés ?', a: 'La livraison se fait par transporteur avec hayon élévateur, sur rendez-vous. Garantie de 2 ans et droit de retour de 30 jours.' },
    ],
  },
};

const EN_DELIVERY = 'Delivery is by freight carrier with a lift gate, by appointment. Below an order value of 1,000 € a flat freight charge of 49 € is added; above that, delivery is free. 2-year warranty and 30-day returns.';

const EN: L10nStrings = {
  intl: 'en-IE',
  home: 'Home',
  eyebrow: { category: 'Category', brand: 'Brand', accessory: 'Accessories' },
  models: { category: 'Models in stock', brand: 'Models in stock', accessory: 'Items in stock' },
  noModels: 'No models are listed at the moment.',
  seeAll: 'See the full range in the shop',
  moreCategories: { category: 'More categories', brand: 'More brands', accessory: 'More accessories' },
  topicsH2: (name) => `${name}: prices, range and delivery`,
  topicLabels: { range: 'The range', price: 'Prices', brands: 'Brands', cheapest: 'Cheapest item', battery: 'Battery', motor: 'Motors', delivery: 'Delivery and warranty' },
  hubLabels: ['The range', 'Biggest brand', 'Prices', 'Motor makers', 'Delivery and warranty'],
  faqH2: (name) => `Frequently asked questions: ${name}`,
  intro: (kind, h1, n, name) => {
    if (kind === 'accessory') return `${h1}: the shop offers ${n === 1 ? 'the available item' : `the ${n} available items`} in the ${name} range, with the price and the bikes each item fits. Order your e-bike accessories online.`;
    if (kind === 'brand') return `${h1}: the shop offers ${n === 1 ? 'the available model' : `the ${n} available models`} from ${name}, with price, motor and battery capacity at a glance. Compare the equipment and order online, delivered by freight carrier to the address of your choice.`;
    return `${h1}: the shop offers ${n === 1 ? 'the available model' : `the ${n} available models`} in the ${name} category, with price, motor and battery capacity at a glance. Compare the equipment and order your electric bike online, delivered by freight carrier to the address of your choice.`;
  },
  categoryTag: { 'E-MTB': 'Electric mountain bike', 'E-Trekking': 'Electric trekking bike', 'E-City': 'Electric city bike', 'Speed-Pedelec': 'Speed pedelec', 'Cargo-E-Bike': 'Electric cargo bike', 'Falt-E-Bike': 'Electric folding bike', 'E-Gravel': 'Electric gravel bike', 'E-Kinder': 'Kids electric bike' },
  notes: {
    '/e-bikes/damen': 'This list gathers the models whose name, frame or spec sheet shows a step-through or women’s frame shape (for example Wave, Low, Easy Entry or Trapeze).',
    '/e-bikes/herren': 'This list gathers the models whose name, frame or spec sheet shows a diamond frame or a men’s frame.',
    '/e-bikes/motor-antrieb': 'A selection of models with their motors. Find all models by motor maker on the Bosch, Shimano and Yamaha pages.',
    '/e-bikes/guenstig': 'This list includes every e-bike in the range up to €2,500, sorted from the lowest to the highest price. The price is shown on every model, with no struck-through prices and no hidden surcharges.',
    '/e-bikes/e-crossbikes': 'This list includes the models whose name contains “Cross”.',
    '/e-bikes/e-fully-mtb': 'This list includes e-mountain bikes whose frame details or description mention full suspension or a rear shock.',
    '/e-bikes/leichte-carbon-e-bikes': 'This list includes models with a carbon frame according to the equipment list, and models for which the manufacturer states a weight of 22 kg or less.',
    '/e-bikes/radgroesse': 'A selection of models with small wheels (for example 16 and 20 inch), sorted from small to large as the size appears in the equipment list. Models with 27.5, 28 or 29 inch wheels are in the categories and brand pages.',
  },
  facts: (kind, c, name) => {
    const delivery = 'Delivery is by freight carrier, by appointment. 2-year warranty and 30-day returns.';
    if (kind === 'accessory') {
      return [
        `The shop offers ${c.n} ${c.n === 1 ? 'item' : 'items'} in the ${name} range.`,
        `Prices range from ${c.fmt(c.min)} to ${c.fmt(c.max)}.`,
        `The items come from the brands ${list(c.brands.slice(0, 5), 'and')}.`,
        `The cheapest item is the ${c.cheapest.name}, at ${c.fmt(c.cheapest.price)}.`,
        delivery,
      ];
    }
    return [
      `The shop offers ${c.n} ${c.n === 1 ? 'model' : 'models'}${kind === 'brand' ? ` from ${name}` : ' in this category'}${c.brands.length > 1 ? `, from the brands ${list(c.brands.slice(0, 5), 'and')}` : ''}.`,
      `Prices range from ${c.fmt(c.min)} to ${c.fmt(c.max)}, with an average price of ${c.fmt(c.avg)}.`,
      c.whText ? `Battery capacity is ${c.whText}.` : 'The battery capacity is shown in the spec sheet of each model.',
      c.motors.length ? `The motors fitted are: ${c.motors.join(', ')}.` : 'The motor is shown in the spec sheet of each model.',
      'Delivery is by freight carrier with a lift gate, by appointment. 2-year warranty and 30-day returns.',
    ];
  },
  faq: (kind, c, name) => {
    if (kind === 'accessory') {
      return [
        { q: 'Which items are available?', a: `The shop offers ${c.n} ${c.n === 1 ? 'item' : 'items'} in the ${name} range, from the brands ${list(c.brands.slice(0, 6), 'and')}.` },
        { q: 'How much do the items cost?', a: `Prices range from ${c.fmt(c.min)} to ${c.fmt(c.max)}.` },
        { q: 'Which brands are the items from?', a: `The listed items come from the brands ${list(c.brands, 'and')}.` },
        { q: 'What is the cheapest item?', a: `The cheapest is the ${c.cheapest.name} from ${c.cheapest.brand}, at ${c.fmt(c.cheapest.price)}.` },
        { q: 'What is the most expensive item?', a: `The most expensive is the ${c.priciest.name} from ${c.priciest.brand}, at ${c.fmt(c.priciest.price)}.` },
      ];
    }
    const which = kind === 'brand' ? `Which ${name} models are available?` : 'Which models are available in this category?';
    return [
      { q: which, a: `The shop offers ${c.n} ${c.n === 1 ? 'model' : 'models'}${kind === 'brand' ? '' : `, from the brands ${list(c.brands.slice(0, 8), 'and')}${c.brands.length > 8 ? ' and others' : ''}`}.` },
      { q: 'How much do the models cost?', a: `Prices range from ${c.fmt(c.min)} to ${c.fmt(c.max)}, with an average price of ${c.fmt(c.avg)}. The cheapest model is the ${c.cheapest.name} at ${c.fmt(c.cheapest.price)}.` },
      { q: 'Which motors are fitted?', a: c.motors.length ? `The motors fitted are: ${c.motors.join(', ')}.` : 'The motor is shown in the spec sheet of each model.' },
      { q: 'What is the battery capacity?', a: c.whText ? `Battery capacity is ${c.whText}.` : 'The battery capacity is shown in the spec sheet of each model.' },
      { q: 'How are the bikes delivered?', a: EN_DELIVERY },
    ];
  },
  hub: {
    intro: (d, n) => `${d}: here are the ${n} brands and motor makers in the shop, with the number of models available for each. Click a brand to compare its models, prices, motors and batteries.`,
    allH2: 'All brands',
    models: (n) => `${n} ${n === 1 ? 'model' : 'models'}`,
    facts: (h) => [
      `The shop lists ${h.brands.length} brands and motor makers, with ${h.total} models in total.`,
      h.top ? `The brand with the most models is ${h.top.name}, with ${h.top.n} models.` : '',
      `Electric bike prices range from ${h.fmt(h.min)} to ${h.fmt(h.max)}.`,
      'The Bosch, Shimano and Yamaha pages gather the models by motor maker.',
      'Delivery is by freight carrier with a lift gate, by appointment. 2-year warranty and 30-day returns.',
    ],
    faq: (h) => [
      { q: 'Which electric bike brands do you offer?', a: `We offer ${h.brands.length} brands and motor makers, including ${h.brands.slice(0, 8).join(', ')}.` },
      { q: 'Which brand has the most models?', a: h.top ? `${h.top.name}, with ${h.top.n} models available.` : '' },
      { q: 'Which motor makers can I find here?', a: 'The models are grouped on the Bosch, Shimano and Yamaha pages by the motor fitted.' },
      { q: 'How much do electric bikes cost?', a: `Prices range from ${h.fmt(h.min)} to ${h.fmt(h.max)}.` },
      { q: 'How are the bikes delivered?', a: EN_DELIVERY },
    ],
  },
};

const NL_DELIVERY = 'De levering gebeurt per vrachtvervoerder met laadklep, op afspraak. Onder een bestelwaarde van 1.000 € komt er een vast vrachttarief van 49 € bij; daarboven is de levering gratis. 2 jaar garantie en 30 dagen retour.';

const NL: L10nStrings = {
  intl: 'nl-NL',
  home: 'Home',
  eyebrow: { category: 'Categorie', brand: 'Merk', accessory: 'Accessoires' },
  models: { category: 'Beschikbare modellen', brand: 'Beschikbare modellen', accessory: 'Beschikbare artikelen' },
  noModels: 'Er zijn op dit moment geen modellen vermeld.',
  seeAll: 'Bekijk het hele assortiment in de webshop',
  moreCategories: { category: 'Meer categorieën', brand: 'Meer merken', accessory: 'Meer accessoires' },
  topicsH2: (name) => `${name}: prijzen, aanbod en levering`,
  topicLabels: { range: 'Het aanbod', price: 'De prijzen', brands: 'De merken', cheapest: 'Het goedkoopste artikel', battery: 'De accu', motor: 'De motoren', delivery: 'Levering en garantie' },
  hubLabels: ['Het aanbod', 'Grootste merk', 'De prijzen', 'Motorfabrikanten', 'Levering en garantie'],
  faqH2: (name) => `Veelgestelde vragen: ${name}`,
  intro: (kind, h1, n, name) => {
    if (kind === 'accessory') return `${h1}: de webshop biedt ${n === 1 ? 'het beschikbare artikel' : `de ${n} beschikbare artikelen`} uit de rubriek ${name}, met de prijs en de fietsen waar elk artikel op past. Bestel uw accessoires voor elektrische fietsen direct online.`;
    if (kind === 'brand') return `${h1}: de webshop biedt ${n === 1 ? 'het beschikbare model' : `de ${n} beschikbare modellen`} van ${name}, met prijs, motor en accucapaciteit in één oogopslag. Vergelijk de uitrusting en bestel online, met levering per vrachtvervoerder op het adres van uw keuze.`;
    return `${h1}: de webshop biedt ${n === 1 ? 'het beschikbare model' : `de ${n} beschikbare modellen`} in de categorie ${name}, met prijs, motor en accucapaciteit in één oogopslag. Vergelijk de uitrusting en bestel uw elektrische fiets online, met levering per vrachtvervoerder op het adres van uw keuze.`;
  },
  categoryTag: { 'E-MTB': 'Elektrische mountainbike', 'E-Trekking': 'Elektrische trekkingfiets', 'E-City': 'Elektrische stadsfiets', 'Speed-Pedelec': 'Speed pedelec', 'Cargo-E-Bike': 'Elektrische bakfiets', 'Falt-E-Bike': 'Elektrische vouwfiets', 'E-Gravel': 'Elektrische gravelbike', 'E-Kinder': 'Elektrische kinderfiets' },
  notes: {
    '/e-bikes/damen': 'Deze lijst bevat de modellen waarvan de naam, het frame of de specificaties een lage instap of een damesframe vermelden (bijvoorbeeld Wave, Low, Easy Entry of Trapez).',
    '/e-bikes/herren': 'Deze lijst bevat de modellen waarvan de naam, het frame of de specificaties een diamantframe of een herenframe vermelden.',
    '/e-bikes/motor-antrieb': 'Een selectie van modellen met hun motor. Alle modellen per motorfabrikant vindt u op de pagina’s van Bosch, Shimano en Yamaha.',
    '/e-bikes/e-crossbikes': 'Deze lijst bevat de modellen waarvan de naam “Cross” bevat.',
    '/e-bikes/e-fully-mtb': 'Deze lijst bevat elektrische mountainbikes waarvan de framegegevens of de beschrijving een volledige vering of achterdemper vermelden.',
    '/e-bikes/leichte-carbon-e-bikes': 'Deze lijst bevat modellen met een carbon frame volgens de uitrustingslijst en modellen waarvan de fabrikant een gewicht van ten hoogste 22 kg opgeeft.',
    '/e-bikes/radgroesse': 'Een selectie van modellen met kleine wielen (bijvoorbeeld 16 en 20 inch), gesorteerd van klein naar groot zoals de maat in de uitrustingslijst staat. Modellen met 27,5, 28 of 29 inch vindt u in de categorieën en bij de merken.',
    '/e-bikes/guenstig': 'Deze lijst bevat alle e-bikes uit het assortiment tot € 2.500, gesorteerd van de laagste naar de hoogste prijs. De prijs staat bij elk model, zonder doorgestreepte prijzen en zonder verborgen toeslagen.',
  },
  facts: (kind, c, name) => {
    const delivery = 'De levering gebeurt per vrachtvervoerder, op afspraak. 2 jaar garantie en 30 dagen retour.';
    if (kind === 'accessory') {
      return [
        `De webshop biedt ${c.n} ${c.n === 1 ? 'artikel' : 'artikelen'} in de rubriek ${name}.`,
        `De prijzen lopen van ${c.fmt(c.min)} tot ${c.fmt(c.max)}.`,
        `De artikelen komen van de merken ${list(c.brands.slice(0, 5), 'en')}.`,
        `Het goedkoopste artikel is de ${c.cheapest.name}, voor ${c.fmt(c.cheapest.price)}.`,
        delivery,
      ];
    }
    return [
      `De webshop biedt ${c.n} ${c.n === 1 ? 'model' : 'modellen'}${kind === 'brand' ? ` van ${name}` : ' in deze categorie'}${c.brands.length > 1 ? `, van de merken ${list(c.brands.slice(0, 5), 'en')}` : ''}.`,
      `De prijzen lopen van ${c.fmt(c.min)} tot ${c.fmt(c.max)}, met een gemiddelde prijs van ${c.fmt(c.avg)}.`,
      c.whText ? `De accucapaciteit is ${c.whText}.` : 'De accucapaciteit staat in de specificaties van elk model.',
      c.motors.length ? `De gemonteerde motoren zijn: ${c.motors.join(', ')}.` : 'De motor staat in de specificaties van elk model.',
      'De levering gebeurt per vrachtvervoerder met laadklep, op afspraak. 2 jaar garantie en 30 dagen retour.',
    ];
  },
  faq: (kind, c, name) => {
    if (kind === 'accessory') {
      return [
        { q: 'Welke artikelen zijn beschikbaar?', a: `De webshop biedt ${c.n} ${c.n === 1 ? 'artikel' : 'artikelen'} in de rubriek ${name}, van de merken ${list(c.brands.slice(0, 6), 'en')}.` },
        { q: 'Wat kosten de artikelen?', a: `De prijzen lopen van ${c.fmt(c.min)} tot ${c.fmt(c.max)}.` },
        { q: 'Van welke merken zijn de artikelen?', a: `De vermelde artikelen komen van de merken ${list(c.brands, 'en')}.` },
        { q: 'Wat is het goedkoopste artikel?', a: `Het goedkoopste is de ${c.cheapest.name} van ${c.cheapest.brand}, voor ${c.fmt(c.cheapest.price)}.` },
        { q: 'Wat is het duurste artikel?', a: `Het duurste is de ${c.priciest.name} van ${c.priciest.brand}, voor ${c.fmt(c.priciest.price)}.` },
      ];
    }
    const which = kind === 'brand' ? `Welke ${name}-modellen zijn beschikbaar?` : 'Welke modellen zijn beschikbaar in deze categorie?';
    return [
      { q: which, a: `De webshop biedt ${c.n} ${c.n === 1 ? 'model' : 'modellen'}${kind === 'brand' ? '' : `, van de merken ${list(c.brands.slice(0, 8), 'en')}${c.brands.length > 8 ? ' en andere' : ''}`}.` },
      { q: 'Wat kosten de modellen?', a: `De prijzen lopen van ${c.fmt(c.min)} tot ${c.fmt(c.max)}, met een gemiddelde prijs van ${c.fmt(c.avg)}. Het goedkoopste model is de ${c.cheapest.name} voor ${c.fmt(c.cheapest.price)}.` },
      { q: 'Welke motoren zijn gemonteerd?', a: c.motors.length ? `De gemonteerde motoren zijn: ${c.motors.join(', ')}.` : 'De motor staat in de specificaties van elk model.' },
      { q: 'Wat is de accucapaciteit?', a: c.whText ? `De accucapaciteit is ${c.whText}.` : 'De accucapaciteit staat in de specificaties van elk model.' },
      { q: 'Hoe worden de fietsen geleverd?', a: NL_DELIVERY },
    ];
  },
  hub: {
    intro: (d, n) => `${d}: hier staan de ${n} merken en motorfabrikanten van de webshop, met het aantal beschikbare modellen per merk. Klik op een merk om de modellen, prijzen, motoren en accu’s te vergelijken.`,
    allH2: 'Alle merken',
    models: (n) => `${n} ${n === 1 ? 'model' : 'modellen'}`,
    facts: (h) => [
      `De webshop toont ${h.brands.length} merken en motorfabrikanten, met in totaal ${h.total} modellen.`,
      h.top ? `Het merk met de meeste modellen is ${h.top.name}, met ${h.top.n} modellen.` : '',
      `De prijzen van elektrische fietsen lopen van ${h.fmt(h.min)} tot ${h.fmt(h.max)}.`,
      'De pagina’s van Bosch, Shimano en Yamaha bundelen de modellen per motorfabrikant.',
      'De levering gebeurt per vrachtvervoerder met laadklep, op afspraak. 2 jaar garantie en 30 dagen retour.',
    ],
    faq: (h) => [
      { q: 'Welke merken elektrische fietsen biedt u aan?', a: `Wij bieden ${h.brands.length} merken en motorfabrikanten aan, waaronder ${h.brands.slice(0, 8).join(', ')}.` },
      { q: 'Welk merk heeft de meeste modellen?', a: h.top ? `${h.top.name}, met ${h.top.n} beschikbare modellen.` : '' },
      { q: 'Welke motorfabrikanten vind ik hier?', a: 'De modellen zijn gegroepeerd op de pagina’s van Bosch, Shimano en Yamaha, naar de gemonteerde motor.' },
      { q: 'Wat kosten elektrische fietsen?', a: `De prijzen lopen van ${h.fmt(h.min)} tot ${h.fmt(h.max)}.` },
      { q: 'Hoe worden de fietsen geleverd?', a: NL_DELIVERY },
    ],
  },
};

const ES_DELIVERY = 'La entrega se hace por transportista con plataforma elevadora, con cita previa. En pedidos de menos de 1.000 € se añade una tarifa fija de transporte de 49 €; a partir de esa cantidad la entrega es gratuita. 2 años de garantía y 30 días de devolución.';

const ES: L10nStrings = {
  intl: 'es-ES',
  home: 'Inicio',
  eyebrow: { category: 'Categoría', brand: 'Marca', accessory: 'Accesorios' },
  models: { category: 'Modelos disponibles', brand: 'Modelos disponibles', accessory: 'Artículos disponibles' },
  noModels: 'Por ahora no hay modelos en esta lista.',
  seeAll: 'Ver toda la gama en la tienda',
  moreCategories: { category: 'Más categorías', brand: 'Más marcas', accessory: 'Más accesorios' },
  topicsH2: (name) => `${name}: precios, gama y entrega`,
  topicLabels: { range: 'La gama', price: 'Los precios', brands: 'Las marcas', cheapest: 'El artículo más barato', battery: 'La batería', motor: 'Los motores', delivery: 'Entrega y garantía' },
  hubLabels: ['La gama', 'Marca más grande', 'Los precios', 'Fabricantes de motores', 'Entrega y garantía'],
  faqH2: (name) => `Preguntas frecuentes: ${name}`,
  intro: (kind, h1, n, name) => {
    if (kind === 'accessory') return `${h1}: la tienda ofrece ${n === 1 ? 'el artículo disponible' : `los ${n} artículos disponibles`} de la categoría ${name}, con el precio y las bicicletas en las que encaja cada uno. Pida sus accesorios para bicicleta eléctrica directamente online.`;
    if (kind === 'brand') return `${h1}: la tienda ofrece ${n === 1 ? 'el modelo disponible' : `los ${n} modelos disponibles`} de ${name}, con precio, motor y capacidad de batería de un vistazo. Compare el equipamiento y pida online, con entrega por transportista en la dirección que elija.`;
    return `${h1}: la tienda ofrece ${n === 1 ? 'el modelo disponible' : `los ${n} modelos disponibles`} de la categoría ${name}, con precio, motor y capacidad de batería de un vistazo. Compare el equipamiento y pida su bicicleta eléctrica online, con entrega por transportista en la dirección que elija.`;
  },
  categoryTag: { 'E-MTB': 'Bicicleta eléctrica de montaña', 'E-Trekking': 'Bicicleta eléctrica trekking', 'E-City': 'Bicicleta eléctrica urbana', 'Speed-Pedelec': 'Speed pedelec', 'Cargo-E-Bike': 'Bicicleta eléctrica de carga', 'Falt-E-Bike': 'Bicicleta eléctrica plegable', 'E-Gravel': 'Bicicleta eléctrica gravel', 'E-Kinder': 'Bicicleta eléctrica para niños' },
  notes: {
    '/e-bikes/damen': 'Esta lista incluye los modelos cuyo nombre, cuadro o especificaciones indican un cuadro bajo o de mujer (por ejemplo Wave, Low, Easy Entry o Trapez).',
    '/e-bikes/herren': 'Esta lista incluye los modelos cuyo nombre, cuadro o especificaciones indican un cuadro diamante o de hombre.',
    '/e-bikes/motor-antrieb': 'Una selección de modelos con su motor. Todos los modelos por fabricante de motor están en las páginas de Bosch, Shimano y Yamaha.',
    '/e-bikes/e-crossbikes': 'Esta lista incluye los modelos cuyo nombre contiene «Cross».',
    '/e-bikes/e-fully-mtb': 'Esta lista incluye las bicicletas eléctricas de montaña cuyo cuadro o descripción indican doble suspensión o amortiguador trasero.',
    '/e-bikes/leichte-carbon-e-bikes': 'Esta lista incluye los modelos con cuadro de carbono según la lista de equipamiento y los modelos de los que el fabricante indica un peso de 22 kg como máximo.',
    '/e-bikes/radgroesse': 'Una selección de modelos con ruedas pequeñas (por ejemplo 16 y 20 pulgadas), ordenados de menor a mayor según el tamaño que figura en la lista de equipamiento. Los modelos con 27,5, 28 o 29 pulgadas están en las categorías y en las marcas.',
    '/e-bikes/guenstig': 'Esta lista incluye todas las e-bikes del catálogo de hasta 2.500 €, ordenadas del precio más bajo al más alto. El precio figura en cada modelo, sin precios tachados ni recargos ocultos.',
  },
  facts: (kind, c, name) => {
    const delivery = 'La entrega se hace por transportista, con cita previa. 2 años de garantía y 30 días de devolución.';
    if (kind === 'accessory') {
      return [
        `La tienda ofrece ${c.n} ${c.n === 1 ? 'artículo' : 'artículos'} de la categoría ${name}.`,
        `Los precios van de ${c.fmt(c.min)} a ${c.fmt(c.max)}.`,
        `Los artículos son de las marcas ${list(c.brands.slice(0, 5), 'y')}.`,
        `El artículo más barato es ${c.cheapest.name}, por ${c.fmt(c.cheapest.price)}.`,
        delivery,
      ];
    }
    return [
      `La tienda ofrece ${c.n} ${c.n === 1 ? 'modelo' : 'modelos'}${kind === 'brand' ? ` de ${name}` : ' en esta categoría'}${c.brands.length > 1 ? `, de las marcas ${list(c.brands.slice(0, 5), 'y')}` : ''}.`,
      `Los precios van de ${c.fmt(c.min)} a ${c.fmt(c.max)}, con un precio medio de ${c.fmt(c.avg)}.`,
      c.whText ? `La capacidad de la batería es ${c.whText}.` : 'La capacidad de la batería figura en las especificaciones de cada modelo.',
      c.motors.length ? `Los motores montados son: ${c.motors.join(', ')}.` : 'El motor figura en las especificaciones de cada modelo.',
      'La entrega se hace por transportista con plataforma elevadora, con cita previa. 2 años de garantía y 30 días de devolución.',
    ];
  },
  faq: (kind, c, name) => {
    if (kind === 'accessory') {
      return [
        { q: '¿Qué artículos hay disponibles?', a: `La tienda ofrece ${c.n} ${c.n === 1 ? 'artículo' : 'artículos'} de la categoría ${name}, de las marcas ${list(c.brands.slice(0, 6), 'y')}.` },
        { q: '¿Cuánto cuestan los artículos?', a: `Los precios van de ${c.fmt(c.min)} a ${c.fmt(c.max)}.` },
        { q: '¿De qué marcas son los artículos?', a: `Los artículos indicados son de las marcas ${list(c.brands, 'y')}.` },
        { q: '¿Cuál es el artículo más barato?', a: `El más barato es ${c.cheapest.name} de ${c.cheapest.brand}, por ${c.fmt(c.cheapest.price)}.` },
        { q: '¿Cuál es el artículo más caro?', a: `El más caro es ${c.priciest.name} de ${c.priciest.brand}, por ${c.fmt(c.priciest.price)}.` },
      ];
    }
    const which = kind === 'brand' ? `¿Qué modelos de ${name} hay disponibles?` : '¿Qué modelos hay disponibles en esta categoría?';
    return [
      { q: which, a: `La tienda ofrece ${c.n} ${c.n === 1 ? 'modelo' : 'modelos'}${kind === 'brand' ? '' : `, de las marcas ${list(c.brands.slice(0, 8), 'y')}${c.brands.length > 8 ? ' y otras' : ''}`}.` },
      { q: '¿Cuánto cuestan los modelos?', a: `Los precios van de ${c.fmt(c.min)} a ${c.fmt(c.max)}, con un precio medio de ${c.fmt(c.avg)}. El modelo más barato es ${c.cheapest.name}, por ${c.fmt(c.cheapest.price)}.` },
      { q: '¿Qué motores llevan?', a: c.motors.length ? `Los motores montados son: ${c.motors.join(', ')}.` : 'El motor figura en las especificaciones de cada modelo.' },
      { q: '¿Qué capacidad tiene la batería?', a: c.whText ? `La capacidad de la batería es ${c.whText}.` : 'La capacidad de la batería figura en las especificaciones de cada modelo.' },
      { q: '¿Cómo se entregan las bicicletas?', a: ES_DELIVERY },
    ];
  },
  hub: {
    intro: (d, n) => `${d}: aquí están las ${n} marcas y fabricantes de motores de la tienda, con el número de modelos disponibles de cada una. Pulse en una marca para comparar sus modelos, precios, motores y baterías.`,
    allH2: 'Todas las marcas',
    models: (n) => `${n} ${n === 1 ? 'modelo' : 'modelos'}`,
    facts: (h) => [
      `La tienda muestra ${h.brands.length} marcas y fabricantes de motores, con ${h.total} modelos en total.`,
      h.top ? `La marca con más modelos es ${h.top.name}, con ${h.top.n} modelos.` : '',
      `Los precios de las bicicletas eléctricas van de ${h.fmt(h.min)} a ${h.fmt(h.max)}.`,
      'Las páginas de Bosch, Shimano y Yamaha reúnen los modelos por fabricante de motor.',
      'La entrega se hace por transportista con plataforma elevadora, con cita previa. 2 años de garantía y 30 días de devolución.',
    ],
    faq: (h) => [
      { q: '¿Qué marcas de bicicletas eléctricas ofrecen?', a: `Ofrecemos ${h.brands.length} marcas y fabricantes de motores, entre ellos ${h.brands.slice(0, 8).join(', ')}.` },
      { q: '¿Qué marca tiene más modelos?', a: h.top ? `${h.top.name}, con ${h.top.n} modelos disponibles.` : '' },
      { q: '¿Qué fabricantes de motores hay aquí?', a: 'Los modelos están agrupados en las páginas de Bosch, Shimano y Yamaha, según el motor que montan.' },
      { q: '¿Cuánto cuestan las bicicletas eléctricas?', a: `Los precios van de ${h.fmt(h.min)} a ${h.fmt(h.max)}.` },
      { q: '¿Cómo se entregan las bicicletas?', a: ES_DELIVERY },
    ],
  },
};

const IT_DELIVERY = 'La consegna avviene con spedizioniere e sponda idraulica, su appuntamento. Per ordini inferiori a 1.000 € si aggiunge un costo fisso di trasporto di 49 €; da questo importo la consegna è gratuita. 2 anni di garanzia e 30 giorni per il reso.';

const IT: L10nStrings = {
  intl: 'it-IT',
  home: 'Home',
  eyebrow: { category: 'Categoria', brand: 'Marchio', accessory: 'Accessori' },
  models: { category: 'Modelli disponibili', brand: 'Modelli disponibili', accessory: 'Articoli disponibili' },
  noModels: 'Al momento non ci sono modelli in questo elenco.',
  seeAll: 'Vedi tutta la gamma nel negozio',
  moreCategories: { category: 'Altre categorie', brand: 'Altri marchi', accessory: 'Altri accessori' },
  topicsH2: (name) => `${name}: prezzi, gamma e consegna`,
  topicLabels: { range: 'La gamma', price: 'I prezzi', brands: 'I marchi', cheapest: 'L’articolo più economico', battery: 'La batteria', motor: 'I motori', delivery: 'Consegna e garanzia' },
  hubLabels: ['La gamma', 'Marchio più grande', 'I prezzi', 'Produttori di motori', 'Consegna e garanzia'],
  faqH2: (name) => `Domande frequenti: ${name}`,
  intro: (kind, h1, n, name) => {
    if (kind === 'accessory') return `${h1}: il negozio offre ${n === 1 ? 'l’articolo disponibile' : `i ${n} articoli disponibili`} della categoria ${name}, con il prezzo e le biciclette su cui si adatta ciascuno. Ordini i suoi accessori per bici elettrica direttamente online.`;
    if (kind === 'brand') return `${h1}: il negozio offre ${n === 1 ? 'il modello disponibile' : `i ${n} modelli disponibili`} di ${name}, con prezzo, motore e capacità della batteria a colpo d’occhio. Confronti le dotazioni e ordini online, con consegna con spedizioniere all’indirizzo che preferisce.`;
    return `${h1}: il negozio offre ${n === 1 ? 'il modello disponibile' : `i ${n} modelli disponibili`} della categoria ${name}, con prezzo, motore e capacità della batteria a colpo d’occhio. Confronti le dotazioni e ordini la sua bici elettrica online, con consegna con spedizioniere all’indirizzo che preferisce.`;
  },
  categoryTag: { 'E-MTB': 'Mountain bike elettrica', 'E-Trekking': 'Bici elettrica trekking', 'E-City': 'Bici elettrica city', 'Speed-Pedelec': 'Speed pedelec', 'Cargo-E-Bike': 'Cargo bike elettrica', 'Falt-E-Bike': 'Bici elettrica pieghevole', 'E-Gravel': 'Bici elettrica gravel', 'E-Kinder': 'Bici elettrica per bambini' },
  notes: {
    '/e-bikes/damen': 'Questo elenco comprende i modelli il cui nome, telaio o specifiche indicano un telaio basso o da donna (ad esempio Wave, Low, Easy Entry o Trapez).',
    '/e-bikes/herren': 'Questo elenco comprende i modelli il cui nome, telaio o specifiche indicano un telaio a diamante o da uomo.',
    '/e-bikes/motor-antrieb': 'Una selezione di modelli con il loro motore. Tutti i modelli per produttore di motori sono nelle pagine di Bosch, Shimano e Yamaha.',
    '/e-bikes/e-crossbikes': 'Questo elenco comprende i modelli il cui nome contiene «Cross».',
    '/e-bikes/e-fully-mtb': 'Questo elenco comprende le e-MTB il cui telaio o la cui descrizione indicano la doppia sospensione (biammortizzata) o l’ammortizzatore posteriore.',
    '/e-bikes/leichte-carbon-e-bikes': 'Questo elenco comprende i modelli con telaio in carbonio secondo la lista dell’equipaggiamento e i modelli per i quali il produttore indica un peso massimo di 22 kg.',
    '/e-bikes/radgroesse': 'Una selezione di modelli con ruote piccole (per esempio 16 e 20 pollici), ordinati dal più piccolo al più grande come indicato nella lista dell’equipaggiamento. I modelli da 27,5, 28 o 29 pollici si trovano nelle categorie e tra i marchi.',
    '/e-bikes/guenstig': 'Questo elenco comprende tutte le e-bike del catalogo fino a 2.500 €, ordinate dal prezzo più basso al più alto. Il prezzo è indicato per ogni modello, senza prezzi barrati e senza costi nascosti.',
  },
  facts: (kind, c, name) => {
    const delivery = 'La consegna avviene con spedizioniere, su appuntamento. 2 anni di garanzia e 30 giorni per il reso.';
    if (kind === 'accessory') {
      return [
        `Il negozio offre ${c.n} ${c.n === 1 ? 'articolo' : 'articoli'} della categoria ${name}.`,
        `I prezzi vanno da ${c.fmt(c.min)} a ${c.fmt(c.max)}.`,
        `Gli articoli sono dei marchi ${list(c.brands.slice(0, 5), 'e')}.`,
        `L’articolo più economico è ${c.cheapest.name}, a ${c.fmt(c.cheapest.price)}.`,
        delivery,
      ];
    }
    return [
      `Il negozio offre ${c.n} ${c.n === 1 ? 'modello' : 'modelli'}${kind === 'brand' ? ` di ${name}` : ' in questa categoria'}${c.brands.length > 1 ? `, dei marchi ${list(c.brands.slice(0, 5), 'e')}` : ''}.`,
      `I prezzi vanno da ${c.fmt(c.min)} a ${c.fmt(c.max)}, con un prezzo medio di ${c.fmt(c.avg)}.`,
      c.whText ? `La capacità della batteria è ${c.whText}.` : 'La capacità della batteria è indicata nelle specifiche di ogni modello.',
      c.motors.length ? `I motori montati sono: ${c.motors.join(', ')}.` : 'Il motore è indicato nelle specifiche di ogni modello.',
      'La consegna avviene con spedizioniere e sponda idraulica, su appuntamento. 2 anni di garanzia e 30 giorni per il reso.',
    ];
  },
  faq: (kind, c, name) => {
    if (kind === 'accessory') {
      return [
        { q: 'Quali articoli sono disponibili?', a: `Il negozio offre ${c.n} ${c.n === 1 ? 'articolo' : 'articoli'} della categoria ${name}, dei marchi ${list(c.brands.slice(0, 6), 'e')}.` },
        { q: 'Quanto costano gli articoli?', a: `I prezzi vanno da ${c.fmt(c.min)} a ${c.fmt(c.max)}.` },
        { q: 'Di quali marchi sono gli articoli?', a: `Gli articoli indicati sono dei marchi ${list(c.brands, 'e')}.` },
        { q: 'Qual è l’articolo più economico?', a: `Il più economico è ${c.cheapest.name} di ${c.cheapest.brand}, a ${c.fmt(c.cheapest.price)}.` },
        { q: 'Qual è l’articolo più caro?', a: `Il più caro è ${c.priciest.name} di ${c.priciest.brand}, a ${c.fmt(c.priciest.price)}.` },
      ];
    }
    const which = kind === 'brand' ? `Quali modelli di ${name} sono disponibili?` : 'Quali modelli sono disponibili in questa categoria?';
    return [
      { q: which, a: `Il negozio offre ${c.n} ${c.n === 1 ? 'modello' : 'modelli'}${kind === 'brand' ? '' : `, dei marchi ${list(c.brands.slice(0, 8), 'e')}${c.brands.length > 8 ? ' e altri' : ''}`}.` },
      { q: 'Quanto costano i modelli?', a: `I prezzi vanno da ${c.fmt(c.min)} a ${c.fmt(c.max)}, con un prezzo medio di ${c.fmt(c.avg)}. Il modello più economico è ${c.cheapest.name}, a ${c.fmt(c.cheapest.price)}.` },
      { q: 'Quali motori montano?', a: c.motors.length ? `I motori montati sono: ${c.motors.join(', ')}.` : 'Il motore è indicato nelle specifiche di ogni modello.' },
      { q: 'Che capacità ha la batteria?', a: c.whText ? `La capacità della batteria è ${c.whText}.` : 'La capacità della batteria è indicata nelle specifiche di ogni modello.' },
      { q: 'Come vengono consegnate le biciclette?', a: IT_DELIVERY },
    ];
  },
  hub: {
    intro: (d, n) => `${d}: qui trova i ${n} marchi e produttori di motori del negozio, con il numero di modelli disponibili di ciascuno. Clicchi su un marchio per confrontare modelli, prezzi, motori e batterie.`,
    allH2: 'Tutti i marchi',
    models: (n) => `${n} ${n === 1 ? 'modello' : 'modelli'}`,
    facts: (h) => [
      `Il negozio mostra ${h.brands.length} marchi e produttori di motori, con ${h.total} modelli in totale.`,
      h.top ? `Il marchio con più modelli è ${h.top.name}, con ${h.top.n} modelli.` : '',
      `I prezzi delle biciclette elettriche vanno da ${h.fmt(h.min)} a ${h.fmt(h.max)}.`,
      'Le pagine di Bosch, Shimano e Yamaha raccolgono i modelli per produttore di motori.',
      'La consegna avviene con spedizioniere e sponda idraulica, su appuntamento. 2 anni di garanzia e 30 giorni per il reso.',
    ],
    faq: (h) => [
      { q: 'Quali marchi di biciclette elettriche offrite?', a: `Offriamo ${h.brands.length} marchi e produttori di motori, tra cui ${h.brands.slice(0, 8).join(', ')}.` },
      { q: 'Quale marchio ha più modelli?', a: h.top ? `${h.top.name}, con ${h.top.n} modelli disponibili.` : '' },
      { q: 'Quali produttori di motori ci sono?', a: 'I modelli sono raggruppati nelle pagine di Bosch, Shimano e Yamaha, secondo il motore che montano.' },
      { q: 'Quanto costano le biciclette elettriche?', a: `I prezzi vanno da ${h.fmt(h.min)} a ${h.fmt(h.max)}.` },
      { q: 'Come vengono consegnate le biciclette?', a: IT_DELIVERY },
    ],
  },
};

const PT_DELIVERY = 'A entrega é feita por transportadora com plataforma elevatória, com marcação. Para encomendas inferiores a 1.000 € acresce um custo fixo de transporte de 49 €; a partir deste valor a entrega é gratuita. 2 anos de garantia e 30 dias para devolução.';

const PT: L10nStrings = {
  intl: 'pt-PT',
  home: 'Início',
  eyebrow: { category: 'Categoria', brand: 'Marca', accessory: 'Acessórios' },
  models: { category: 'Modelos disponíveis', brand: 'Modelos disponíveis', accessory: 'Artigos disponíveis' },
  noModels: 'De momento não há modelos nesta lista.',
  seeAll: 'Ver toda a gama na loja',
  moreCategories: { category: 'Outras categorias', brand: 'Outras marcas', accessory: 'Outros acessórios' },
  topicsH2: (name) => `${name}: preços, gama e entrega`,
  topicLabels: { range: 'A gama', price: 'Os preços', brands: 'As marcas', cheapest: 'O artigo mais barato', battery: 'A bateria', motor: 'Os motores', delivery: 'Entrega e garantia' },
  hubLabels: ['A gama', 'Maior marca', 'Os preços', 'Fabricantes de motores', 'Entrega e garantia'],
  faqH2: (name) => `Perguntas frequentes: ${name}`,
  intro: (kind, h1, n, name) => {
    if (kind === 'accessory') return `${h1}: a loja oferece ${n === 1 ? 'o artigo disponível' : `os ${n} artigos disponíveis`} da categoria ${name}, com o preço e as bicicletas em que cada um serve. Encomende os seus acessórios para bicicleta elétrica diretamente online.`;
    if (kind === 'brand') return `${h1}: a loja oferece ${n === 1 ? 'o modelo disponível' : `os ${n} modelos disponíveis`} da ${name}, com preço, motor e capacidade da bateria num relance. Compare o equipamento e encomende online, com entrega por transportadora na morada que preferir.`;
    return `${h1}: a loja oferece ${n === 1 ? 'o modelo disponível' : `os ${n} modelos disponíveis`} da categoria ${name}, com preço, motor e capacidade da bateria num relance. Compare o equipamento e encomende a sua bicicleta elétrica online, com entrega por transportadora na morada que preferir.`;
  },
  categoryTag: { 'E-MTB': 'Bicicleta elétrica de montanha', 'E-Trekking': 'Bicicleta elétrica trekking', 'E-City': 'Bicicleta elétrica urbana', 'Speed-Pedelec': 'Speed pedelec', 'Cargo-E-Bike': 'Bicicleta elétrica de carga', 'Falt-E-Bike': 'Bicicleta elétrica dobrável', 'E-Gravel': 'Bicicleta elétrica gravel', 'E-Kinder': 'Bicicleta elétrica para crianças' },
  notes: {
    '/e-bikes/damen': 'Esta lista inclui os modelos cujo nome, quadro ou especificações indicam um quadro baixo ou de senhora (por exemplo Wave, Low, Easy Entry ou Trapez).',
    '/e-bikes/herren': 'Esta lista inclui os modelos cujo nome, quadro ou especificações indicam um quadro diamante ou de homem.',
    '/e-bikes/motor-antrieb': 'Uma seleção de modelos com o respetivo motor. Todos os modelos por fabricante de motores estão nas páginas da Bosch, Shimano e Yamaha.',
    '/e-bikes/guenstig': 'Esta lista inclui todas as e-bikes do catálogo até 2.500 €, ordenadas do preço mais baixo para o mais alto. O preço está indicado em cada modelo, sem preços riscados nem custos escondidos.',
  },
  facts: (kind, c, name) => {
    const delivery = 'A entrega é feita por transportadora, com marcação. 2 anos de garantia e 30 dias para devolução.';
    if (kind === 'accessory') {
      return [
        `A loja oferece ${c.n} ${c.n === 1 ? 'artigo' : 'artigos'} da categoria ${name}.`,
        `Os preços vão de ${c.fmt(c.min)} a ${c.fmt(c.max)}.`,
        `Os artigos são das marcas ${list(c.brands.slice(0, 5), 'e')}.`,
        `O artigo mais barato é ${c.cheapest.name}, por ${c.fmt(c.cheapest.price)}.`,
        delivery,
      ];
    }
    return [
      `A loja oferece ${c.n} ${c.n === 1 ? 'modelo' : 'modelos'}${kind === 'brand' ? ` da ${name}` : ' nesta categoria'}${c.brands.length > 1 ? `, das marcas ${list(c.brands.slice(0, 5), 'e')}` : ''}.`,
      `Os preços vão de ${c.fmt(c.min)} a ${c.fmt(c.max)}, com um preço médio de ${c.fmt(c.avg)}.`,
      c.whText ? `A capacidade da bateria é ${c.whText}.` : 'A capacidade da bateria está indicada nas especificações de cada modelo.',
      c.motors.length ? `Os motores montados são: ${c.motors.join(', ')}.` : 'O motor está indicado nas especificações de cada modelo.',
      'A entrega é feita por transportadora com plataforma elevatória, com marcação. 2 anos de garantia e 30 dias para devolução.',
    ];
  },
  faq: (kind, c, name) => {
    if (kind === 'accessory') {
      return [
        { q: 'Que artigos estão disponíveis?', a: `A loja oferece ${c.n} ${c.n === 1 ? 'artigo' : 'artigos'} da categoria ${name}, das marcas ${list(c.brands.slice(0, 6), 'e')}.` },
        { q: 'Quanto custam os artigos?', a: `Os preços vão de ${c.fmt(c.min)} a ${c.fmt(c.max)}.` },
        { q: 'De que marcas são os artigos?', a: `Os artigos indicados são das marcas ${list(c.brands, 'e')}.` },
        { q: 'Qual é o artigo mais barato?', a: `O mais barato é ${c.cheapest.name} da ${c.cheapest.brand}, por ${c.fmt(c.cheapest.price)}.` },
        { q: 'Qual é o artigo mais caro?', a: `O mais caro é ${c.priciest.name} da ${c.priciest.brand}, por ${c.fmt(c.priciest.price)}.` },
      ];
    }
    const which = kind === 'brand' ? `Que modelos da ${name} estão disponíveis?` : 'Que modelos estão disponíveis nesta categoria?';
    return [
      { q: which, a: `A loja oferece ${c.n} ${c.n === 1 ? 'modelo' : 'modelos'}${kind === 'brand' ? '' : `, das marcas ${list(c.brands.slice(0, 8), 'e')}${c.brands.length > 8 ? ' e outras' : ''}`}.` },
      { q: 'Quanto custam os modelos?', a: `Os preços vão de ${c.fmt(c.min)} a ${c.fmt(c.max)}, com um preço médio de ${c.fmt(c.avg)}. O modelo mais barato é ${c.cheapest.name}, por ${c.fmt(c.cheapest.price)}.` },
      { q: 'Que motores têm?', a: c.motors.length ? `Os motores montados são: ${c.motors.join(', ')}.` : 'O motor está indicado nas especificações de cada modelo.' },
      { q: 'Que capacidade tem a bateria?', a: c.whText ? `A capacidade da bateria é ${c.whText}.` : 'A capacidade da bateria está indicada nas especificações de cada modelo.' },
      { q: 'Como são entregues as bicicletas?', a: PT_DELIVERY },
    ];
  },
  hub: {
    intro: (d, n) => `${d}: aqui encontra as ${n} marcas e fabricantes de motores da loja, com o número de modelos disponíveis de cada um. Clique numa marca para comparar modelos, preços, motores e baterias.`,
    allH2: 'Todas as marcas',
    models: (n) => `${n} ${n === 1 ? 'modelo' : 'modelos'}`,
    facts: (h) => [
      `A loja mostra ${h.brands.length} marcas e fabricantes de motores, com ${h.total} modelos no total.`,
      h.top ? `A marca com mais modelos é ${h.top.name}, com ${h.top.n} modelos.` : '',
      `Os preços das bicicletas elétricas vão de ${h.fmt(h.min)} a ${h.fmt(h.max)}.`,
      'As páginas da Bosch, Shimano e Yamaha reúnem os modelos por fabricante de motores.',
      'A entrega é feita por transportadora com plataforma elevatória, com marcação. 2 anos de garantia e 30 dias para devolução.',
    ],
    faq: (h) => [
      { q: 'Que marcas de bicicletas elétricas oferecem?', a: `Oferecemos ${h.brands.length} marcas e fabricantes de motores, entre os quais ${h.brands.slice(0, 8).join(', ')}.` },
      { q: 'Que marca tem mais modelos?', a: h.top ? `${h.top.name}, com ${h.top.n} modelos disponíveis.` : '' },
      { q: 'Que fabricantes de motores há?', a: 'Os modelos estão agrupados nas páginas da Bosch, Shimano e Yamaha, conforme o motor que montam.' },
      { q: 'Quanto custam as bicicletas elétricas?', a: `Os preços vão de ${h.fmt(h.min)} a ${h.fmt(h.max)}.` },
      { q: 'Como são entregues as bicicletas?', a: PT_DELIVERY },
    ],
  },
};

export const L10N: Partial<Record<Locale, L10nStrings>> = { fr: FR, en: EN, nl: NL, es: ES, it: IT, pt: PT };

export function buildCtx(products: Product[], fmt: (n: number) => string): Ctx {
  const prices = products.map((p) => p.price);
  const whs = products.map((p) => p.batteryStandardWh).filter((w) => w > 0);
  const motorShort = (p: Product) => p.motor.replace(/Mittelmotor\s*/i, '').replace(/\s*\d+\s*Watt.*$/i, '').replace(/\s+/g, ' ').trim() || p.motor;
  const byPrice = products.slice().sort((a, b) => a.price - b.price);
  return {
    n: products.length,
    min: Math.min(...prices), max: Math.max(...prices), avg: prices.reduce((a, b) => a + b, 0) / prices.length,
    whText: whs.length ? (Math.min(...whs) === Math.max(...whs) ? `${Math.min(...whs)} Wh` : `${Math.min(...whs)} à ${Math.max(...whs)} Wh`) : '',
    motors: uniq(products.map(motorShort)).slice(0, 4),
    brands: uniq(products.map((p) => p.brand)),
    cheapest: byPrice[0], priciest: byPrice[byPrice.length - 1],
    fmt,
  };
}

/** French sentence case for a keyword: first letter capital, the rest unchanged. */
export const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** Meta description (110 to 158 characters) with the page's main keyword and a call to action, by page kind. */
export function l10nDescription(locale: Locale, kind0: PageKind | 'hub', display: string, name: string): string {
  if (locale === 'en') return enDescription(kind0, display, name);
  if (locale === 'nl') return nlDescription(kind0, display, name);
  if (locale === 'es') return esDescription(kind0, display, name);
  if (locale === 'it') return itDescription(kind0, display, name);
  if (locale === 'pt') return ptDescription(kind0, display, name);
  if (locale !== 'fr') return '';
  if (kind0 === 'hub') return `${display} : toutes les marques de vélos électriques de la boutique avec le nombre de modèles. Comparez et commandez en ligne, garantie de 2 ans.`;
  const kind: PageKind = kind0;
  const tails: Record<PageKind, string[]> = {
    category: [
      `${display} : modèles avec prix, moteur et batterie. Comparez les équipements et commandez en ligne, livraison par transporteur, garantie de 2 ans.`,
      `${display} : comparez les modèles avec prix, moteur et batterie. Commandez en ligne, garantie de 2 ans et retour sous 30 jours.`,
    ],
    brand: [
      `${display} : modèles ${name} avec prix, moteur et batterie. Comparez et commandez en ligne, livraison par transporteur, garantie de 2 ans.`,
      `${display} : découvrez les modèles ${name} avec prix et équipement. Commandez en ligne, garantie de 2 ans, retour sous 30 jours.`,
    ],
    accessory: [
      `${display} : ${name} pour vélo électrique avec prix et compatibilité. Commandez en ligne, garantie de 2 ans et retour sous 30 jours.`,
      `${display} : accessoires pour vélo électrique avec prix. Commandez en ligne, garantie de 2 ans, retour sous 30 jours.`,
    ],
  };
  const ok = tails[kind].find((t) => t.length >= 110 && t.length <= 158);
  if (ok) return ok;
  let t = tails[kind][0];
  if (t.length > 158) t = t.slice(0, 157).replace(/\s+\S*$/, '') + '.';
  if (t.length < 110) t += ' Livraison par transporteur dans toute l’Europe.';
  return t;
}

function enDescription(kind0: PageKind | 'hub', display: string, name: string): string {
  if (kind0 === 'hub') return `${display}: all the electric bike brands in the shop with the number of models for each. Compare and order online, 2-year warranty.`;
  const kind: PageKind = kind0;
  const tails: Record<PageKind, string[]> = {
    category: [
      `${display}: models with price, motor and battery. Compare the equipment and order online, delivery by freight carrier, 2-year warranty.`,
      `${display}: compare models with price, motor and battery. Order online, 2-year warranty and 30-day returns.`,
    ],
    brand: [
      `${display}: ${name} models with price, motor and battery. Compare and order online, delivery by freight carrier, 2-year warranty.`,
      `${display}: see the ${name} models with price and equipment. Order online, 2-year warranty, 30-day returns.`,
    ],
    accessory: [
      `${display}: ${name} for electric bikes with price and fit. Order online, 2-year warranty and 30-day returns.`,
      `${display}: accessories for electric bikes with price. Order online, 2-year warranty, 30-day returns.`,
    ],
  };
  const ok = tails[kind].find((t) => t.length >= 110 && t.length <= 158);
  if (ok) return ok;
  let t = tails[kind][0];
  if (t.length > 158) t = t.slice(0, 157).replace(/\s+\S*$/, '') + '.';
  if (t.length < 110) t += ' Delivery by freight carrier across Europe.';
  return t;
}

function nlDescription(kind0: PageKind | 'hub', display: string, name: string): string {
  if (kind0 === 'hub') return `${display}: alle merken elektrische fietsen van de webshop met het aantal modellen per merk. Vergelijk en bestel online, 2 jaar garantie.`;
  const kind: PageKind = kind0;
  const tails: Record<PageKind, string[]> = {
    category: [
      `${display}: modellen met prijs, motor en accu. Vergelijk de uitrusting en bestel online, levering per vrachtvervoerder, 2 jaar garantie.`,
      `${display}: vergelijk modellen met prijs, motor en accu. Bestel online, 2 jaar garantie en 30 dagen retour.`,
    ],
    brand: [
      `${display}: ${name}-modellen met prijs, motor en accu. Vergelijk en bestel online, levering per vrachtvervoerder, 2 jaar garantie.`,
      `${display}: bekijk de ${name}-modellen met prijs en uitrusting. Bestel online, 2 jaar garantie, 30 dagen retour.`,
    ],
    accessory: [
      `${display}: ${name} voor elektrische fietsen met prijs en pasvorm. Bestel online, 2 jaar garantie en 30 dagen retour.`,
      `${display}: accessoires voor elektrische fietsen met prijs. Bestel online, 2 jaar garantie, 30 dagen retour.`,
    ],
  };
  const ok = tails[kind].find((t) => t.length >= 110 && t.length <= 158);
  if (ok) return ok;
  let t = tails[kind][0];
  if (t.length > 158) t = t.slice(0, 157).replace(/\s+\S*$/, '') + '.';
  if (t.length < 110) t += ' Levering per vrachtvervoerder in heel Europa.';
  return t;
}

function esDescription(kind0: PageKind | 'hub', display: string, name: string): string {
  if (kind0 === 'hub') return `${display}: todas las marcas de bicicletas eléctricas de la tienda y sus modelos. Compare y pida online, 2 años de garantía.`;
  const kind: PageKind = kind0;
  const tails: Record<PageKind, string[]> = {
    category: [
      `${display}: modelos con precio, motor y batería. Compare el equipamiento y pida online, entrega por transportista, 2 años de garantía.`,
      `${display}: compare modelos con precio, motor y batería. Pida online, 2 años de garantía y 30 días de devolución.`,
    ],
    brand: [
      `${display}: modelos ${name} con precio, motor y batería. Compare y pida online, entrega por transportista, 2 años de garantía.`,
      `${display}: descubra los modelos ${name} con precio y equipamiento. Pida online, 2 años de garantía, 30 días de devolución.`,
    ],
    accessory: [
      `${display}: ${name} para bicicleta eléctrica con precio y compatibilidad. Pida online, 2 años de garantía y 30 días de devolución.`,
      `${display}: accesorios para bicicleta eléctrica con precio. Pida online, 2 años de garantía, 30 días de devolución.`,
    ],
  };
  const ok = tails[kind].find((t) => t.length >= 110 && t.length <= 158);
  if (ok) return ok;
  let t = tails[kind][0];
  if (t.length > 158) t = t.slice(0, 157).replace(/\s+\S*$/, '') + '.';
  if (t.length < 110) t += ' Entrega por transportista en toda Europa.';
  return t;
}

function itDescription(kind0: PageKind | 'hub', display: string, name: string): string {
  if (kind0 === 'hub') return `${display}: tutti i marchi di biciclette elettriche del negozio e i loro modelli. Confronti e ordini online, 2 anni di garanzia.`;
  const kind: PageKind = kind0;
  const tails: Record<PageKind, string[]> = {
    category: [
      `${display}: modelli con prezzo, motore e batteria. Confronti le dotazioni e ordini online, consegna con spedizioniere, 2 anni di garanzia.`,
      `${display}: confronti modelli con prezzo, motore e batteria. Ordini online, 2 anni di garanzia e 30 giorni per il reso.`,
    ],
    brand: [
      `${display}: modelli ${name} con prezzo, motore e batteria. Confronti e ordini online, consegna con spedizioniere, 2 anni di garanzia.`,
      `${display}: scopra i modelli ${name} con prezzo e dotazioni. Ordini online, 2 anni di garanzia, 30 giorni per il reso.`,
    ],
    accessory: [
      `${display}: ${name} per bici elettrica con prezzo e compatibilità. Ordini online, 2 anni di garanzia e 30 giorni per il reso.`,
      `${display}: accessori per bici elettrica con prezzo. Ordini online, 2 anni di garanzia, 30 giorni per il reso.`,
    ],
  };
  const ok = tails[kind].find((t) => t.length >= 110 && t.length <= 158);
  if (ok) return ok;
  let t = tails[kind][0];
  if (t.length > 158) t = t.slice(0, 157).replace(/\s+\S*$/, '') + '.';
  if (t.length < 110) t += ' Consegna con spedizioniere in tutta Europa.';
  return t;
}

function ptDescription(kind0: PageKind | 'hub', display: string, name: string): string {
  if (kind0 === 'hub') return `${display}: todas as marcas de bicicletas elétricas da loja e os seus modelos. Compare e encomende online, 2 anos de garantia.`;
  const kind: PageKind = kind0;
  const tails: Record<PageKind, string[]> = {
    category: [
      `${display}: modelos com preço, motor e bateria. Compare o equipamento e encomende online, entrega por transportadora, 2 anos de garantia.`,
      `${display}: compare modelos com preço, motor e bateria. Encomende online, 2 anos de garantia e 30 dias para devolução.`,
    ],
    brand: [
      `${display}: modelos ${name} com preço, motor e bateria. Compare e encomende online, entrega por transportadora, 2 anos de garantia.`,
      `${display}: descubra os modelos ${name} com preço e equipamento. Encomende online, 2 anos de garantia, 30 dias para devolução.`,
    ],
    accessory: [
      `${display}: ${name} para bicicleta elétrica com preço e compatibilidade. Encomende online, 2 anos de garantia e 30 dias para devolução.`,
      `${display}: acessórios para bicicleta elétrica com preço. Encomende online, 2 anos de garantia, 30 dias para devolução.`,
    ],
  };
  const ok = tails[kind].find((t) => t.length >= 110 && t.length <= 158);
  if (ok) return ok;
  let t = tails[kind][0];
  if (t.length > 158) t = t.slice(0, 157).replace(/\s+\S*$/, '') + '.';
  if (t.length < 110) t += ' Entrega por transportadora em toda a Europa.';
  return t;
}
