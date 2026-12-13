// Italian (IT database) batch plan. Same structure as the Spanish plan. Bank: 03-keywords/by-market/it. Selection runs with REFRESHED_ONLY=1 (live Semrush values).
const C = (display, url, dePath, name, rel, extra) => ({ display, url, dePath, mapUrl: url, name, rel, ...extra });
module.exports = {
  bankDir: 'it',
  floor: 50,
  elec: '(elettric|e[ -]?bike|ebike|pedelec|e[ -]?mtb|emtb|cargo|motore)',
  vocab: 'bici|bicicletta|biciclette|elettrica|elettriche|elettrico|ebike|ebikes|e|bike|bikes|comprare|acquistare|acquisto|economica|economiche|offerta|offerte|migliore|migliori|prezzo|prezzi|online|negozio|vendita|donna|uomo|bambino|bambini|montagna|mountain|mtb|city|urbana|citta|trekking|gravel|corsa|strada|pieghevole|pieghevoli|cargo|potente|leggera|motore|batteria|full|suspension|front|con|per|di|in|il|la|lo|le|i|gli|da|a|e',
  guard: '(usata|usato|usate|usati|ricondizionat|noleggio|leasing|finanziament|\\btest\\b|recension|manuale|decathlon|btwin|\\b20(19|2[0-5])\\b|gratis|ricambi|officina|subito|monopattin|abbigliament|scarpe|scooter|moto\\b|auto\\b|ventilatore|bambin[oi] piccol)',
  notSold: '(decathlon|btwin|rockrider|riverside|elops|bh bikes?|\\bbh\\b|megamo|lapierre|fiido|stevens|carrera|xiaomi|himiway|engwe|cecotec|youin|kross|conor|mondraker|massi|olmo|bianchi|atala|lombardo|ducati|olympia|jeep|bmw|canyon|\\brose\\b|cervelo|rotwild|amazon|lidl|aldi|esselunga|unieuro|mediaworld)',
  brands: '\\b(cube|scott|ktm|giant|orbea|trek|haibike|specialized|kalkhoff|gazelle|bosch|shimano|yamaha|cannondale|focus|winora|flyer|hercules|brompton|liv|riese|stromer|kettler|conway|babboe|tenways|merida|ghost|raymon|bergamont|husqvarna|bulls|victoria|diamant|qio|urban arrow)\\b',
  batches: {
    batch1: [
      C('Mountain bike elettrica', '/biciclette-elettriche/mountain-bike-elettrica/', '/e-bikes/e-mountainbikes', 'Mountain bike elettriche', '(mountain|mtb|emtb|full suspension|front|enduro|trail|fuoristrada)', { exclude: '(donna|bambin|pieghevole|cargo)' }),
      C('Bici elettrica city', '/biciclette-elettriche/bici-elettrica-city/', '/e-bikes/city-e-bikes', 'City bike e bici elettriche urbane', '(urban|citta|city|ibrid|pendolar)', { exclude: '(donna|bambin|pieghevole|cargo)' }),
      C('Bici elettrica trekking', '/biciclette-elettriche/bici-elettrica-trekking/', '/e-bikes/trekking-e-bikes', 'Bici elettriche trekking e touring', '(trekking|touring|viaggio|escursion)'),
      C('Bici elettrica pieghevole', '/biciclette-elettriche/bici-elettrica-pieghevole/', '/e-bikes/falt-e-bikes', 'Bici elettriche pieghevoli', '(pieghevol|richiudibil|compatt)'),
      C('Bici elettrica gravel e corsa', '/biciclette-elettriche/bici-elettrica-gravel-corsa/', '/e-bikes/e-rennrad-gravel', 'Gravel e bici elettriche da corsa', '(gravel|corsa|strada|ciclocross)'),
      C('Bici elettrica per bambini', '/biciclette-elettriche/bici-elettrica-bambini/', '/e-bikes/kinder-jugend', 'Bici elettriche per bambini', '(bambin|ragazz|junior|teen|ragazzi)'),
      C('Bici elettrica donna', '/biciclette-elettriche/bici-elettrica-donna/', '/e-bikes/damen', 'Bici elettriche da donna', '(donna|signora|lady|telaio basso)'),
      C('Bici elettrica uomo', '/biciclette-elettriche/bici-elettrica-uomo/', '/e-bikes/herren', 'Bici elettriche da uomo', '(\\buomo\\b|maschile)'),
      C('Cargo bike elettrica', '/biciclette-elettriche/cargo-bike-elettrica/', '/e-bikes/cargo-bikes', 'Cargo bike elettriche', '(cargo|trasporto|famiglia|longtail)', { needElectric: false }),
      C('Motore e batteria bici elettrica', '/biciclette-elettriche/motore-batteria/', '/e-bikes/motor-antrieb', 'Motore e batteria', '(motore|batteria|autonomia|potenza|watt|coppia)')
    ]
  }
};
