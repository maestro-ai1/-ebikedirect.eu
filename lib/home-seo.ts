// Home page copy that carries the mapped home keywords (primary in the H2, the five secondaries in the H3 headings and texts).
// Facts used are owner facts only: stock, freight delivery with lift gate by appointment, 2-year warranty, 30-day returns,
// free shipping from 1,000 EUR, 49 EUR freight below that. Keyword phrases must stay literal so the on-page gate can find them.
import type { Locale } from '@/lib/i18n';

export interface HomeSeoItem { h3: string; p: string; link?: { path: string; label: string } }
export interface HomeSeoCopy { h2: string; intro: (n: number, b: number) => string; items: (brands: string) => HomeSeoItem[]; at: string }

export const HOME_SEO: Partial<Record<Locale, HomeSeoCopy>> = {
  de: {
    at: 'bei',
    h2: 'E-Bike online kaufen: Auswahl, Preise und Lieferung',
    intro: (n, b) => `Bei ebikedirect.eu können Sie ein E-Bike online kaufen und aus ${n} Modellen von ${b} Marken wählen. Alle Modelle sind ab Lager lieferbar, die Zustellung erfolgt nach Terminabsprache.`,
    items: (brands) => [
      { h3: 'E-Bike günstig kaufen: Preise und Versandkosten', p: 'Wer ein E-Bike günstig kaufen möchte, findet im Shop Modelle in jeder Preisklasse. Ab 1.000 € Bestellwert ist der Versand kostenfrei, darunter kommt eine Speditionspauschale von 49 € hinzu.', link: { path: '/e-bikes/guenstig', label: 'Günstige E-Bikes ansehen' } },
      { h3: 'Elektrofahrrad Angebote und E-Bike neu entdecken', p: 'Den aktuellen Preis sehen Sie direkt beim Modell, Preise und Ausstattung lassen sich nebeneinander vergleichen. Auf jedes neue E-Bike gelten 2 Jahre Garantie und 30 Tage Rückgaberecht.' },
      { h3: 'E-Bike Hersteller und Marken im Sortiment', p: `Der Shop führt E-Bike Hersteller wie ${brands}. Jede Marke hat eine eigene Seite mit allen lieferbaren Modellen.`, link: { path: '/marken', label: 'Alle Marken ansehen' } },
      { h3: 'E-Bike Deutschland: Lieferung per Spedition', p: 'Die Lieferung nach Deutschland und in weitere Länder erfolgt per Spedition mit Hebebühne nach Terminabsprache.', link: { path: '/e-bikes', label: 'Alle E-Bikes ansehen' } }
    ]
  },
  en: {
    at: 'at',
    h2: 'Electric bicycle sales: models, brands and delivery',
    intro: (n, b) => `Electric bicycle sales at ebikedirect.eu cover ${n} e-bikes from ${b} brands, all available from stock. Delivery is by freight carrier with a lift gate, by appointment.`,
    items: (brands) => [
      { h3: 'E-bikes for sale: models from every category', p: 'E-bikes for sale range from mountain and trekking to city, cargo and folding models. Every e-bike comes with a 2-year warranty and a 30-day return period.', link: { path: '/e-bikes', label: 'Browse all e-bikes' } },
      { h3: 'Electric bike for sale: price, motor and battery', p: 'Each category page lists every electric bike for sale with its price, motor and battery, so models are easy to compare.' },
      { h3: 'Best electric bikes by brand', p: `Find the best electric bikes for your ride by comparing brands such as ${brands}. Each brand has its own page.`, link: { path: '/marken', label: 'See all brands' } },
      { h3: 'Ebike sale and electric bike sale: price and shipping', p: 'Whether you shop an ebike sale or an electric bike sale, shipping is free from €1,000. Below that a flat €49 freight fee applies.' }
    ]
  },
  fr: {
    at: 'chez',
    h2: 'Vélo assistance électrique : modèles, marques et livraison',
    intro: (n, b) => `Chez ebikedirect.eu, le vélo assistance électrique se choisit parmi ${n} modèles de ${b} marques, tous disponibles en stock. La livraison se fait par transporteur avec hayon élévateur, sur rendez-vous.`,
    items: (brands) => [
      { h3: 'Meilleur vélo électrique : comparez les marques', p: `Pour trouver le meilleur vélo électrique, comparez les modèles par catégorie, moteur et batterie. Les marques proposées sont ${brands}, chacune avec sa propre page.`, link: { path: '/marken', label: 'Voir toutes les marques' } },
      { h3: 'Vélo électrique puissant : moteur et batterie', p: 'Un vélo électrique puissant se reconnaît à son moteur et à sa batterie, indiqués sur chaque fiche produit, du VTT au vélo cargo.', link: { path: '/e-bikes', label: 'Voir tous les vélos électriques' } },
      { h3: 'Vélo électrique allemand et vélo électrique haut de gamme', p: 'La boutique propose des marques allemandes comme Kalkhoff, Haibike, Cube et Riese & Müller. Chaque modèle bénéficie de 2 ans de garantie et de 30 jours pour changer d’avis.' },
      { h3: 'Vélo électrique solde : livraison et frais de port', p: 'Pour un vélo électrique solde comme pour un modèle au prix normal, le port est offert dès 1 000 €. En dessous, un forfait transporteur de 49 € s’applique.' }
    ]
  },
  nl: {
    at: 'bij',
    h2: 'E-bike aanbieding: modellen, merken en levering',
    intro: (n, b) => `Bij ebikedirect.eu vind je een e-bike aanbieding uit ${n} modellen van ${b} merken, allemaal uit voorraad leverbaar. Levering gaat per vrachtvervoerder met hefplatform, op afspraak.`,
    items: (brands) => [
      { h3: 'E-bike sale en elektrische fiets sale', p: 'Of het nu een e-bike sale of een elektrische fiets sale is: op elk model zit 2 jaar garantie en 30 dagen retourrecht.', link: { path: '/e-bikes', label: 'Alle elektrische fietsen' } },
      { h3: 'Elektrische fiets online kopen of elektrische fiets bestellen', p: 'Een elektrische fiets online kopen kan via de categoriepagina’s. Daar kun je een elektrische fiets bestellen en zie je per model de prijs, de motor en de accu.' },
      { h3: 'Elektrische fiets Duitsland: Duitse merken', p: `Wij leveren elektrische fietsen van Duitse merken zoals ${brands}. Elk merk heeft een eigen pagina met alle leverbare modellen.`, link: { path: '/marken', label: 'Alle merken bekijken' } },
      { h3: 'Gratis verzending vanaf €1.000', p: 'Vanaf €1.000 is de verzending gratis, in alle landen. Daaronder rekenen we een vaste vrachtprijs van €49.' }
    ]
  },
  it: {
    at: 'su',
    h2: 'Vendita bici elettriche online: modelli, marchi e consegna',
    intro: (n, b) => `Su ebikedirect.eu può comprare una bicicletta elettrica online tra ${n} modelli di ${b} marchi, tutti disponibili in magazzino. La consegna avviene con spedizioniere e sponda idraulica, su appuntamento.`,
    items: (brands) => [
      { h3: 'Bicicletta elettrica in offerta per ogni uso', p: 'Il negozio offre mountain bike elettriche, bici da trekking, city bike, cargo bike e bici pieghevoli. Ogni modello ha 2 anni di garanzia e 30 giorni per il reso.', link: { path: '/e-bikes', label: 'Vedi tutte le biciclette elettriche' } },
      { h3: 'Bici elettrica costi: prezzo, motore e batteria', p: 'In ogni categoria sono indicati prezzo, motore e batteria di ogni bici elettrica, per confrontare facilmente i modelli.' },
      { h3: 'Bici elettriche migliori: qualità e prezzo', p: `Per scegliere la migliore bici elettrica in rapporto qualità-prezzo, confronti marchi come ${brands}. Ogni marchio ha una pagina propria con tutti i modelli disponibili.`, link: { path: '/marken', label: 'Vedi tutti i marchi' } },
      { h3: 'Prezzo delle biciclette elettriche e spedizione', p: 'I prezzi delle biciclette elettriche variano da modello a modello. Da 1.000 € la spedizione è gratuita, in tutti i paesi; sotto questa soglia si applica un costo fisso di trasporto di 49 €.' },
      { h3: 'Prezzo bici elettrica: pagamento e garanzia', p: 'Il prezzo di ogni bici elettrica è indicato nella sua scheda. Si può pagare con bonifico, carta, Apple Pay, Google Pay o cripto, con il 10 % di sconto in cripto.' }
    ]
  },
  pt: {
    at: 'em',
    h2: 'Comprar bicicleta elétrica online: modelos, marcas e entrega',
    intro: (n, b) => `Em ebikedirect.eu pode comprar uma bicicleta elétrica online entre ${n} modelos de ${b} marcas, todos disponíveis em stock. A entrega é feita por transportadora com plataforma elevatória, com marcação.`,
    items: (brands) => [
      { h3: 'Bicicleta elétrica para todos os usos', p: 'A loja oferece bicicletas elétricas de montanha, trekking, urbanas, de carga e dobráveis. Cada modelo inclui 2 anos de garantia e 30 dias para devolução.', link: { path: '/e-bikes', label: 'Ver todas as bicicletas elétricas' } },
      { h3: 'Bicicleta elétrica preço: motor e bateria', p: 'Em cada categoria constam o preço, o motor e a bateria de cada bicicleta elétrica, para comparar os modelos com facilidade.' },
      { h3: 'Melhor bicicleta elétrica: qualidade e preço', p: `Para escolher a melhor bicicleta elétrica em qualidade e preço, compare marcas como ${brands}. Cada marca tem a sua própria página com todos os modelos disponíveis.`, link: { path: '/marken', label: 'Ver todas as marcas' } },
      { h3: 'Bicicletas elétricas portugal: preços e envio', p: 'Os preços das bicicletas elétricas variam conforme o modelo. A partir de 1.000 € o envio é gratuito, para todos os países; abaixo deste valor aplica-se um custo fixo de transporte de 49 €.' },
      { h3: 'Comprar bicicleta elétrica: pagamento e garantia', p: 'O preço de cada bicicleta elétrica consta da sua ficha. Pode pagar por transferência, cartão, Apple Pay, Google Pay ou cripto, com 10 % de desconto em cripto.' }
    ]
  },
  es: {
    at: 'en',
    h2: 'Comprar bicicleta eléctrica online: modelos, marcas y entrega',
    intro: (n, b) => `En ebikedirect.eu puede comprar una bicicleta eléctrica online entre ${n} modelos de ${b} marcas, todos disponibles en stock. La entrega se hace por transportista con plataforma elevadora, con cita previa.`,
    items: (brands) => [
      { h3: 'Bicis eléctricas para todos los usos', p: 'La tienda ofrece bicis eléctricas de montaña, trekking, urbanas, de carga y plegables. Cada modelo incluye 2 años de garantía y 30 días de devolución.', link: { path: '/e-bikes', label: 'Ver todas las bicicletas eléctricas' } },
      { h3: 'Bici eléctrica: precio, motor y batería', p: 'En cada categoría figuran el precio, el motor y la batería de cada bici eléctrica, para comparar los modelos con facilidad.' },
      { h3: 'Mejor bicicleta eléctrica calidad precio', p: `Para elegir la mejor bicicleta eléctrica calidad precio, compare marcas como ${brands}. Cada marca tiene su propia página con todos los modelos disponibles.`, link: { path: '/marken', label: 'Ver todas las marcas' } },
      { h3: 'Bicicletas eléctricas precios y envío', p: 'Entre las bicicletas eléctricas precios van de gama en gama según el modelo. A partir de 1.000 € el envío es gratuito, a cualquier país; por debajo se aplica una tarifa fija de transporte de 49 €.' },
      { h3: 'Precio bicicleta eléctrica: pago y garantía', p: 'El precio bicicleta eléctrica de cada modelo figura en su ficha. Se puede pagar por transferencia, tarjeta, Apple Pay, Google Pay o cripto, con un 10 % de descuento en cripto.' }
    ]
  }
};
