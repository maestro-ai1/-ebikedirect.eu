// Spanish (ES database) batch plan. Same structure as the Dutch plan. Bank: 03-keywords/by-market/es. Selection runs with REFRESHED_ONLY=1 (live Semrush values).
const C = (display, url, dePath, name, rel, extra) => ({ display, url, dePath, mapUrl: url, name, rel, ...extra });
module.exports = {
  bankDir: 'es',
  floor: 50,
  elec: '(el[eé]ctric|e[ -]?bike|ebike|pedelec|e[ -]?mtb|emtb|cargo|motor)',
  vocab: 'bicicleta|bicicletas|bici|bicis|electrica|electricas|eléctrica|eléctricas|ebike|ebikes|e|bike|bikes|comprar|compra|barata|baratas|oferta|ofertas|mejor|mejores|precio|precios|online|tienda|mujer|hombre|niño|niños|montaña|mtb|urbana|ciudad|trekking|gravel|carretera|plegable|plegables|cargo|potente|ligera|motor|bateria|batería|doble|suspension|suspensión|con|para|de|en|el|la|los|las|y',
  guard: '(segunda mano|reacondicionad|alquil|renting|leasing|\\btest\\b|opiniones|manual|decathlon|btwin|\\b20(19|2[0-5])\\b|gratis|repuesto|taller|wallapop|milanuncios|tendedero|zapatill|ropa|scooter|patinete|moto\\b|coche|ventilador|ni[nñ]o peque)',
  notSold: '(decathlon|btwin|rockrider|riverside|elops|bh bikes?|\\bbh\\b|megamo|lapierre|fiido|stevens|carrera|moma|xiaomi|himiway|engwe|cecotec|youin|kross|conor|mondraker|massi|olmo|bianchi|canyon|\\brose\\b|cervelo|amazon|lidl|aldi|ebay|mercadona)',
  brands: '\\b(cube|scott|ktm|giant|orbea|trek|haibike|specialized|kalkhoff|gazelle|bosch|shimano|yamaha|cannondale|focus|winora|flyer|hercules|brompton|liv|riese|stromer|kettler|conway|babboe|tenways|merida|ghost|raymon|bergamont|husqvarna|bulls|victoria|diamant|qio|urban arrow)\\b',
  batches: {
    batch1: [
      C('Bicicleta eléctrica de montaña', '/bicicletas-electricas/bicicleta-electrica-montana/', '/e-bikes/e-mountainbikes', 'Bicicletas eléctricas de montaña', '(monta[nñ]a|mtb|emtb|doble suspensi|hardtail|enduro|trail)', { exclude: '(mujer|ni[nñ]o|plegable|cargo)' }),
      C('Bicicleta eléctrica urbana', '/bicicletas-electricas/bicicleta-electrica-ciudad/', '/e-bikes/city-e-bikes', 'Bicicletas eléctricas urbanas', '(urban|ciudad|paseo|city)', { exclude: '(mujer|ni[nñ]o|plegable|cargo)' }),
      C('Bicicleta eléctrica trekking', '/bicicletas-electricas/bicicleta-electrica-trekking/', '/e-bikes/trekking-e-bikes', 'Bicicletas eléctricas trekking', '(trekking|viaje|turismo)'),
      C('Bicicleta eléctrica plegable', '/bicicletas-electricas/bicicleta-electrica-plegable/', '/e-bikes/falt-e-bikes', 'Bicicletas eléctricas plegables', '(plegab|plegar|plegable)'),
      C('Bicicleta eléctrica de carretera y gravel', '/bicicletas-electricas/bicicleta-electrica-gravel-carretera/', '/e-bikes/e-rennrad-gravel', 'Bicicletas eléctricas de carretera y gravel', '(carretera|gravel|ruta)'),
      C('Bicicleta eléctrica para niños', '/bicicletas-electricas/bicicleta-electrica-ninos/', '/e-bikes/kinder-jugend', 'Bicicletas eléctricas para niños', '(ni[nñ]o|ni[nñ]a|infantil|junior|juvenil)'),
      C('Bicicleta eléctrica de mujer', '/bicicletas-electricas/bicicleta-electrica-mujer/', '/e-bikes/damen', 'Bicicletas eléctricas de mujer', '(mujer|se[nñ]ora|dama)'),
      C('Bicicleta eléctrica de hombre', '/bicicletas-electricas/bicicleta-electrica-hombre/', '/e-bikes/herren', 'Bicicletas eléctricas de hombre', '(hombre|caballero)'),
      C('Bicicleta eléctrica de carga', '/bicicletas-electricas/bicicleta-electrica-cargo/', '/e-bikes/cargo-bikes', 'Bicicletas eléctricas de carga', '(cargo|carga|reparto|familiar)', { needElectric: false }),
      C('Motor y batería de bicicleta eléctrica', '/bicicletas-electricas/motor-bateria/', '/e-bikes/motor-antrieb', 'Motor y batería', '(motor|bateria|bater[ií]a|autonom|potencia|vatios)')
    ]
  }
};
