// Portuguese (PT database) batch plan. Same structure as the Italian plan. Bank: 03-keywords/by-market/pt. Selection runs with REFRESHED_ONLY=1 (live Semrush values).
const C = (display, url, dePath, name, rel, extra) => ({ display, url, dePath, mapUrl: url, name, rel, ...extra });
module.exports = {
  bankDir: 'pt',
  floor: 20,
  elec: '(el[eé]tric|e[ -]?bike|ebike|pedelec|e[ -]?mtb|emtb|cargo|motor)',
  vocab: 'bicicleta|bicicletas|bike|bikes|ebike|ebikes|e|el[eé]trica|el[eé]tricas|el[eé]trico|comprar|barata|baratas|promo[cç][aã]o|melhor|melhores|pre[cç]o|pre[cç]os|online|loja|venda|mulher|senhora|homem|crian[cç]a|crian[cç]as|infantil|montanha|mountain|mtb|btt|cidade|urbana|trekking|gravel|estrada|corrida|dobr[aá]vel|dobr[aá]veis|carga|cargo|potente|leve|motor|bateria|suspens[aã]o|total|com|para|de|em|portugal',
  guard: '(usada|usado|usadas|usados|recondicionad|aluguer|leasing|financiamento|\\btest\\b|opini[aã]o|opini[oõ]es|manual|decathlon|btwin|\\b20(19|2[0-5])\\b|gr[aá]tis|pe[cç]as|oficina|olx|worten|mota\\b|trotinete|scooter|carro\\b|esfregona|ventoinha)',
  notSold: '(decathlon|btwin|rockrider|riverside|elops|bh bikes?|\\bbh\\b|megamo|lapierre|fiido|stevens|carrera|xiaomi|himiway|engwe|cecotec|youin|kross|conor|mondraker|massi|olmo|bianchi|ducati|olympia|jeep|bmw|canyon|\\brose\\b|cervelo|rotwild|amazon|lidl|aldi|worten|olx|fnac|continente|el corte|radio popular|sportzone|intersport)',
  brands: '\\b(cube|scott|ktm|giant|orbea|trek|haibike|specialized|kalkhoff|gazelle|bosch|shimano|yamaha|cannondale|focus|winora|flyer|hercules|brompton|liv|riese|stromer|kettler|conway|babboe|tenways|merida|ghost|raymon|bergamont|husqvarna|bulls|victoria|diamant|qio|urban arrow)\\b',
  batches: {
    batch1: [
      C('Bicicleta elétrica de montanha', '/bicicletas-eletricas/bicicleta-eletrica-montanha/', '/e-bikes/e-mountainbikes', 'Bicicletas elétricas de montanha', '(montanha|mountain|mtb|btt|emtb|suspens|trail|enduro)', { exclude: '(mulher|crian|dobr|carga|cargo)' }),
      C('Bicicleta elétrica de cidade', '/bicicletas-eletricas/bicicleta-eletrica-cidade/', '/e-bikes/city-e-bikes', 'Bicicletas elétricas urbanas', '(urban|cidade|city|h[ií]brid|pendular)', { exclude: '(mulher|crian|dobr|carga|cargo)' }),
      C('Bicicleta elétrica trekking', '/bicicletas-eletricas/bicicleta-eletrica-trekking/', '/e-bikes/trekking-e-bikes', 'Bicicletas elétricas trekking e touring', '(trekking|touring|viagem|passeio)'),
      C('Bicicleta elétrica dobrável', '/bicicletas-eletricas/bicicleta-eletrica-dobravel/', '/e-bikes/falt-e-bikes', 'Bicicletas elétricas dobráveis', '(dobr[aá]v|compacta)'),
      C('Bicicleta elétrica gravel e estrada', '/bicicletas-eletricas/bicicleta-eletrica-gravel-estrada/', '/e-bikes/e-rennrad-gravel', 'Bicicletas elétricas gravel e de estrada', '(gravel|estrada|corrida|ciclocross)'),
      C('Bicicleta elétrica para crianças', '/bicicletas-eletricas/bicicleta-eletrica-criancas/', '/e-bikes/kinder-jugend', 'Bicicletas elétricas para crianças', '(crian|jovem|junior|infantil|teen)'),
      C('Bicicleta elétrica de mulher', '/bicicletas-eletricas/bicicleta-eletrica-mulher/', '/e-bikes/damen', 'Bicicletas elétricas de senhora', '(mulher|senhora|lady|quadro baixo)'),
      C('Bicicleta elétrica de homem', '/bicicletas-eletricas/bicicleta-eletrica-homem/', '/e-bikes/herren', 'Bicicletas elétricas de homem', '(\\bhomem\\b|masculin)'),
      C('Bicicleta elétrica de carga', '/bicicletas-eletricas/bicicleta-eletrica-carga/', '/e-bikes/cargo-bikes', 'Bicicletas elétricas de carga', '(carga|cargo|transporte|familiar|longtail)', { needElectric: false }),
      C('Motor e bateria bicicleta elétrica', '/bicicletas-eletricas/motor-bateria/', '/e-bikes/motor-antrieb', 'Motor e bateria', '(motor|bateria|autonomia|pot[eê]ncia|watt|bin[aá]rio)')
    ]
  }
};
