import type { Product } from '@/lib/types';
import type { Locale } from '@/lib/i18n';
import { buildFrContent, frRelated, frEntry, frH1, frTitle, frDescription, FR_CATEGORY_LABEL } from '@/lib/l10n-product';
import { localName } from '@/lib/l10n-names';
import { buildItContent, itRelated, itEntry, itH1, itTitle, itDescription, IT_CATEGORY_LABEL } from '@/lib/l10n-product-it';
import { buildPtContent, ptRelated, ptEntry, ptH1, ptTitle, ptDescription, PT_CATEGORY_LABEL } from '@/lib/l10n-product-pt';
import { buildEsContent, esRelated, esEntry, esH1, esTitle, esDescription, ES_CATEGORY_LABEL } from '@/lib/l10n-product-es';
import { buildNlContent, nlRelated, nlEntry, nlH1, nlTitle, nlDescription, NL_CATEGORY_LABEL } from '@/lib/l10n-product-nl';
import { buildEnContent, enRelated, enEntry, enH1, enTitle, enDescription, EN_CATEGORY_LABEL } from '@/lib/l10n-product-en';

// One kit per product language: the page code asks the kit for title, description, copy and labels, so a new language is one new file plus a row here.
export interface ProductKit {
  intl: string;
  build: (p: Product) => { lead: string; sections: { h2: string; blocks: { h3?: string; text: string }[] }[]; faqs: { q: string; a: string }[]; words: number; specs: [string, string][] };
  related: (p: Product) => Product[];
  entry: (p: Product) => { primary: { keyword: string; source: string } };
  h1: (p: Product) => string;
  title: (p: Product) => string;
  description: (p: Product) => string;
  categoryLabel: Record<string, string>;
  ui: {
    shop: string; faqH2: (name: string) => string; seeAlso: string; brandModels: string; category: string; accessoryCategory: string; allRange: string;
    faqLink: string; contactLink: string; aboutLink: string;
    similar: string; learnMore: string; aria: (name: string) => string;
    mfrSite: (brand: string) => string; mfrNote: string; boschNote: string; boschHref: string;
    assocLabel: string; assocHref: string; assocNote: string; wikiLabel: string; wikiHref: string; wikiNote: string;
  };
}

const loc = (lg: string) => (p: Product): Product => ({ ...p, name: localName(lg, p.name) });
const lf = loc('fr'), le = loc('en'), ln = loc('nl'), les = loc('es'), lit = loc('it'), lpt = loc('pt');

const FR: ProductKit = {
  intl: 'fr-FR', build: (p) => buildFrContent(lf(p)), related: frRelated, entry: (p) => frEntry(lf(p)), h1: (p) => frH1(lf(p)), title: (p) => frTitle(lf(p)), description: (p) => frDescription(lf(p)), categoryLabel: FR_CATEGORY_LABEL,
  ui: {
    shop: 'Boutique', faqH2: (n) => `Questions fréquentes sur ${n}`, seeAlso: 'Voir aussi', brandModels: 'Tous les modèles de la marque', category: 'Catégorie', accessoryCategory: 'Rubrique', allRange: 'toute la gamme dans la boutique',
    faqLink: 'Livraison, paiement et retour : la FAQ', contactLink: 'Une question ? Contactez-nous', aboutLink: 'À propos de la boutique',
    similar: 'Produits similaires', learnMore: 'Pour en savoir plus', aria: (n) => `Informations sur ${n}`,
    mfrSite: (b) => `${b} : site du fabricant`, mfrNote: 'Site officiel avec tous les modèles et les informations techniques.', boschNote: 'Systèmes d’entraînement, batteries et mises à jour du fabricant du moteur.', boschHref: 'https://www.bosch-ebike.com/fr/',
    assocLabel: 'FUB : Fédération des usagers de la bicyclette', assocHref: 'https://www.fub.fr/', assocNote: 'Informations et conseils pour les cyclistes au quotidien.',
    wikiLabel: 'Vélo à assistance électrique sur Wikipédia', wikiHref: 'https://fr.wikipedia.org/wiki/V%C3%A9lo_%C3%A0_assistance_%C3%A9lectrique', wikiNote: 'Principes du vélo à assistance électrique : moteur, batterie et cadre réglementaire.',
  },
};
const EN: ProductKit = {
  intl: 'en-IE', build: (p) => buildEnContent(le(p)), related: enRelated, entry: (p) => enEntry(le(p)), h1: (p) => enH1(le(p)), title: (p) => enTitle(le(p)), description: (p) => enDescription(le(p)), categoryLabel: EN_CATEGORY_LABEL,
  ui: {
    shop: 'Shop', faqH2: (n) => `Frequently asked questions about ${n}`, seeAlso: 'See also', brandModels: 'All models from the brand', category: 'Category', accessoryCategory: 'Range', allRange: 'the full range in the shop',
    faqLink: 'Delivery, payment and returns: the FAQ', contactLink: 'Questions? Contact us', aboutLink: 'About the shop',
    similar: 'Similar products', learnMore: 'Learn more', aria: (n) => `Information about ${n}`,
    mfrSite: (b) => `${b}: manufacturer website`, mfrNote: 'Official website with all models and technical information.', boschNote: 'Drive systems, batteries and updates from the motor manufacturer.', boschHref: 'https://www.bosch-ebike.com/en/',
    assocLabel: 'Cycling UK', assocHref: 'https://www.cyclinguk.org/', assocNote: 'Advice and information for everyday cyclists.',
    wikiLabel: 'Electric bicycle on Wikipedia', wikiHref: 'https://en.wikipedia.org/wiki/Electric_bicycle', wikiNote: 'Basics of the electric bicycle: motor, battery and regulation.',
  },
};
const NL: ProductKit = {
  intl: 'nl-NL', build: (p) => buildNlContent(ln(p)), related: nlRelated, entry: (p) => nlEntry(ln(p)), h1: (p) => nlH1(ln(p)), title: (p) => nlTitle(ln(p)), description: (p) => nlDescription(ln(p)), categoryLabel: NL_CATEGORY_LABEL,
  ui: {
    shop: 'Webshop', faqH2: (n) => `Veelgestelde vragen over ${n}`, seeAlso: 'Zie ook', brandModels: 'Alle modellen van het merk', category: 'Categorie', accessoryCategory: 'Rubriek', allRange: 'het hele assortiment in de webshop',
    faqLink: 'Levering, betaling en retour: de FAQ', contactLink: 'Een vraag? Neem contact op', aboutLink: 'Over de webshop',
    similar: 'Vergelijkbare producten', learnMore: 'Meer informatie', aria: (n) => `Informatie over ${n}`,
    mfrSite: (b) => `${b}: website van de fabrikant`, mfrNote: 'Officiële website met alle modellen en technische informatie.', boschNote: 'Aandrijfsystemen, accu’s en updates van de motorfabrikant.', boschHref: 'https://www.bosch-ebike.com/nl/',
    assocLabel: 'Fietsersbond', assocHref: 'https://www.fietsersbond.nl/', assocNote: 'Informatie en advies voor dagelijkse fietsers.',
    wikiLabel: 'Elektrische fiets op Wikipedia', wikiHref: 'https://nl.wikipedia.org/wiki/Elektrische_fiets', wikiNote: 'Basisprincipes van de elektrische fiets: motor, accu en regelgeving.',
  },
};
const ES: ProductKit = {
  intl: 'es-ES', build: (p) => buildEsContent(les(p)), related: esRelated, entry: (p) => esEntry(les(p)), h1: (p) => esH1(les(p)), title: (p) => esTitle(les(p)), description: (p) => esDescription(les(p)), categoryLabel: ES_CATEGORY_LABEL,
  ui: {
    shop: 'Tienda', faqH2: (n) => `Preguntas frecuentes sobre ${n}`, seeAlso: 'Ver también', brandModels: 'Todos los modelos de la marca', category: 'Categoría', accessoryCategory: 'Sección', allRange: 'toda la gama en la tienda',
    faqLink: 'Entrega, pago y devolución: la FAQ', contactLink: '¿Tiene alguna pregunta? Contacte con nosotros', aboutLink: 'Sobre la tienda',
    similar: 'Productos similares', learnMore: 'Más información', aria: (n) => `Información sobre ${n}`,
    mfrSite: (b) => `${b}: web del fabricante`, mfrNote: 'Web oficial con todos los modelos e información técnica.', boschNote: 'Sistemas de propulsión, baterías y actualizaciones del fabricante del motor.', boschHref: 'https://www.bosch-ebike.com/es/',
    assocLabel: 'ConBici', assocHref: 'https://conbici.org/', assocNote: 'Información y consejos para ciclistas urbanos.',
    wikiLabel: 'Bicicleta eléctrica en Wikipedia', wikiHref: 'https://es.wikipedia.org/wiki/Bicicleta_eléctrica', wikiNote: 'Conceptos básicos de la bicicleta eléctrica: motor, batería y normativa.',
  },
};
const IT: ProductKit = {
  intl: 'it-IT', build: (p) => buildItContent(lit(p)), related: itRelated, entry: (p) => itEntry(lit(p)), h1: (p) => itH1(lit(p)), title: (p) => itTitle(lit(p)), description: (p) => itDescription(lit(p)), categoryLabel: IT_CATEGORY_LABEL,
  ui: {
    shop: 'Negozio', faqH2: (n) => `Domande frequenti su ${n}`, seeAlso: 'Vedi anche', brandModels: 'Tutti i modelli del marchio', category: 'Categoria', accessoryCategory: 'Sezione', allRange: 'tutta la gamma nel negozio',
    faqLink: 'Consegna, pagamento e reso: le FAQ', contactLink: 'Ha domande? Ci contatti', aboutLink: 'Il negozio',
    similar: 'Prodotti simili', learnMore: 'Per saperne di più', aria: (n) => `Informazioni su ${n}`,
    mfrSite: (b) => `${b}: sito del produttore`, mfrNote: 'Sito ufficiale con tutti i modelli e i dati tecnici.', boschNote: 'Sistemi di propulsione, batterie e aggiornamenti del produttore del motore.', boschHref: 'https://www.bosch-ebike.com/it/',
    assocLabel: 'FIAB', assocHref: 'https://fiabitalia.it/', assocNote: 'Federazione Italiana Ambiente e Bicicletta: informazioni e consigli per chi pedala.',
    wikiLabel: 'Bicicletta a pedalata assistita su Wikipedia', wikiHref: 'https://it.wikipedia.org/wiki/Bicicletta_a_pedalata_assistita', wikiNote: 'Nozioni di base sulla bicicletta elettrica: motore, batteria e normativa.',
  },
};
const PT: ProductKit = {
  intl: 'pt-PT', build: (p) => buildPtContent(lpt(p)), related: ptRelated, entry: (p) => ptEntry(lpt(p)), h1: (p) => ptH1(lpt(p)), title: (p) => ptTitle(lpt(p)), description: (p) => ptDescription(lpt(p)), categoryLabel: PT_CATEGORY_LABEL,
  ui: {
    shop: 'Loja', faqH2: (n) => `Perguntas frequentes sobre ${n}`, seeAlso: 'Ver também', brandModels: 'Todos os modelos da marca', category: 'Categoria', accessoryCategory: 'Secção', allRange: 'toda a gama na loja',
    faqLink: 'Entrega, pagamento e devolução: as FAQ', contactLink: 'Tem dúvidas? Contacte-nos', aboutLink: 'A loja',
    similar: 'Produtos semelhantes', learnMore: 'Saber mais', aria: (n) => `Informação sobre ${n}`,
    mfrSite: (b) => `${b}: site do fabricante`, mfrNote: 'Site oficial com todos os modelos e dados técnicos.', boschNote: 'Sistemas de propulsão, baterias e atualizações do fabricante do motor (em inglês).', boschHref: 'https://www.bosch-ebike.com/en/',
    assocLabel: 'FPCUB', assocHref: 'https://www.fpcub.pt/', assocNote: 'Federação Portuguesa de Cicloturismo e Utilizadores de Bicicleta: informação e conselhos para quem pedala.',
    wikiLabel: 'Bicicleta elétrica na Wikipédia', wikiHref: 'https://pt.wikipedia.org/wiki/Bicicleta_el%C3%A9trica', wikiNote: 'Noções básicas da bicicleta elétrica: motor, bateria e legislação.',
  },
};
const KITS: Partial<Record<Locale, ProductKit>> = { fr: FR, en: EN, nl: NL, es: ES, it: IT, pt: PT };
export const productKit = (locale: string): ProductKit | undefined => KITS[locale as Locale];
