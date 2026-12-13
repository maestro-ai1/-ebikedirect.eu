// The catalogue names of the 50 accessories contain German product words (Faltschloss, Gepäckträger ...). On translated pages these words are replaced;
// brand and model names are never touched. Longest phrases first.
import { unitsLocal } from '@/lib/l10n-opts';

const EN: [string, string][] = [
  ['Langarm Regenponcho', 'Long-sleeve rain poncho'], ['Regen Überschuhe', 'Rain overshoes'], ['Regenanzug', 'Rain suit'], ['Regenjacke', 'Rain jacket'], ['Regenhose', 'Rain trousers'],
  ['Elektrischer Mini Inflator', 'Electric mini inflator'], ['Elektrischer Inflator', 'Electric inflator'], ['Carbon Handpumpe', 'Carbon hand pump'], ['Mini Handpumpe', 'Mini hand pump'], ['Handpumpe mit Plug-Tool', 'Hand pump with plug tool'], ['Standpumpe analog', 'Analog floor pump'], ['Werkzeugflasche', 'tool bottle'], ['Trinkflasche', 'Water bottle'], ['mit Halter', 'with mount'], ['Flaschenhalter', 'Bottle cage'], ['Flatpedale', 'Flat pedals'], ['Klickpedale', 'Clip-in pedals'], ['Hybridpedale', 'Hybrid pedals'], ['Handpumpe', 'Hand pump'],
  ['GPS-Fahrradcomputer', 'GPS bike computer'],
  ['Regenschutz für Cargo E-Bike', 'Rain cover for cargo e-bike'], ['Lenker- und Vorbau-Halterung', 'Handlebar and stem mount'], ['Reinigungs- und Schmierset', 'Cleaning and lube kit'],
  ['Wasserdichter Ladekopf', 'Waterproof charging head'], ['Elektrische Luftpumpe', 'Electric air pump'], ['Gepäckträger hinten', 'Rear rack'], ['Frontgepäckträger', 'Front rack'], ['Bürsten-Set 3 in 1', '3-in-1 brush set'],
  ['Schaumsprüher-Set', 'Foam sprayer set'], ['Out Front Halterung', 'Out Front mount'], ['Bike Kit für iPhone', 'Bike Kit for iPhone'], ['Pannenreparatur', 'puncture repair'], ['Vibrationsdämpfer', 'Vibration dampener'],
  ['Handyhalterung', 'Phone mount'], ['Gepäcktasche', 'Pannier bag'], ['Kettenschloss', 'Chain lock'], ['Rahmenschloss', 'Frame lock'], ['Faltschloss', 'Folding lock'], ['Gepäckträger', 'Rack'], ['Schutzbleche', 'Mudguards'],
  ['Seitenständer', 'Side stand'], ['Satteltasche', 'Saddle bag'], ['Fahrradklingel', 'Bicycle bell'], ['Reparaturset', 'Repair kit'], ['Flickzeug Set', 'Patch kit'], ['Kettenwachs', 'Chain wax'], ['Hüfttasche', 'Hip bag'],
  ['Bike Licht', 'Bike light'], ['Kindersitz', 'Child seat'], ['Minipumpe', 'Mini pump'], ['Messing', 'Brass'], ['Helm', 'Helmet'], ['Licht', 'Light'], ['(NL-Schloss)', '(Dutch frame lock)'],
];
const FR: [string, string][] = [
  ['Langarm Regenponcho', 'Poncho de pluie à manches longues'], ['Regen Überschuhe', 'Surchaussures de pluie'], ['Regenanzug', 'Ensemble de pluie'], ['Regenjacke', 'Veste de pluie'], ['Regenhose', 'Pantalon de pluie'],
  ['Elektrischer Mini Inflator', 'Mini gonfleur électrique'], ['Elektrischer Inflator', 'Gonfleur électrique'], ['Carbon Handpumpe', 'Pompe à main carbone'], ['Mini Handpumpe', 'Mini-pompe à main'], ['Handpumpe mit Plug-Tool', 'Pompe à main avec kit de mèches'], ['Standpumpe analog', 'Pompe à pied analogique'], ['Werkzeugflasche', 'bidon à outils'], ['Trinkflasche', 'Gourde'], ['mit Halter', 'avec support'], ['Flaschenhalter', 'Porte-bidon'], ['Flatpedale', 'Pédales plates'], ['Klickpedale', 'Pédales automatiques'], ['Hybridpedale', 'Pédales hybrides'], ['Handpumpe', 'Pompe à main'],
  ['GPS-Fahrradcomputer', 'compteur GPS vélo'],
  ['Regenschutz für Cargo E-Bike', 'Protection pluie pour vélo cargo électrique'], ['Lenker- und Vorbau-Halterung', 'Support de guidon et de potence'], ['Reinigungs- und Schmierset', 'Kit de nettoyage et de lubrification'],
  ['Wasserdichter Ladekopf', 'Tête de charge étanche'], ['Elektrische Luftpumpe', 'Pompe à air électrique'], ['Gepäckträger hinten', 'Porte-bagages arrière'], ['Frontgepäckträger', 'Porte-bagages avant'], ['Bürsten-Set 3 in 1', 'Kit de brosses 3 en 1'],
  ['Schaumsprüher-Set', 'Kit de pulvérisateur de mousse'], ['Out Front Halterung', 'Support Out Front'], ['Bike Kit für iPhone', 'Bike Kit pour iPhone'], ['Pannenreparatur', 'réparation de crevaison'], ['Vibrationsdämpfer', 'Amortisseur de vibrations'],
  ['Handyhalterung', 'Support de téléphone'], ['Gepäcktasche', 'Sacoche de porte-bagages'], ['Kettenschloss', 'Antivol à chaîne'], ['Rahmenschloss', 'Antivol de cadre'], ['Faltschloss', 'Antivol pliant'], ['Gepäckträger', 'Porte-bagages'], ['Schutzbleche', 'Garde-boue'],
  ['Seitenständer', 'Béquille latérale'], ['Satteltasche', 'Sacoche de selle'], ['Fahrradklingel', 'Sonnette de vélo'], ['Reparaturset', 'Kit de réparation'], ['Flickzeug Set', 'Kit de rustines'], ['Kettenwachs', 'Cire pour chaîne'], ['Hüfttasche', 'Sac banane'],
  ['Bike Licht', 'Éclairage vélo'], ['Kindersitz', 'Siège enfant'], ['Minipumpe', 'Mini-pompe'], ['Messing', 'Laiton'], ['Helm', 'Casque'], ['Licht', 'Éclairage'], ['(NL-Schloss)', '(antivol néerlandais)'],
];
const NL: [string, string][] = [
  ['Langarm Regenponcho', 'Regenponcho met lange mouwen'], ['Regen Überschuhe', 'Regenoverschoenen'], ['Regenanzug', 'Regenpak'], ['Regenjacke', 'Regenjas'], ['Regenhose', 'Regenbroek'],
  ['Elektrischer Mini Inflator', 'Elektrische mini-inflator'], ['Elektrischer Inflator', 'Elektrische inflator'], ['Carbon Handpumpe', 'Carbon handpomp'], ['Mini Handpumpe', 'Mini-handpomp'], ['Handpumpe mit Plug-Tool', 'Handpomp met plug-tool'], ['Standpumpe analog', 'Analoge voetpomp'], ['Werkzeugflasche', 'gereedschapsbidon'], ['Trinkflasche', 'Bidon'], ['mit Halter', 'met houder'], ['Flaschenhalter', 'Bidonhouder'], ['Flatpedale', 'Platte pedalen'], ['Klickpedale', 'Klikpedalen'], ['Hybridpedale', 'Hybride pedalen'], ['Handpumpe', 'Handpomp'],
  ['GPS-Fahrradcomputer', 'GPS-fietscomputer'],
  ['Regenschutz für Cargo E-Bike', 'Regenhoes voor elektrische bakfiets'], ['Lenker- und Vorbau-Halterung', 'Stuur- en stuurpenhouder'], ['Reinigungs- und Schmierset', 'Reinigings- en smeerset'],
  ['Wasserdichter Ladekopf', 'Waterdichte laadkop'], ['Elektrische Luftpumpe', 'Elektrische luchtpomp'], ['Gepäckträger hinten', 'Achterdrager'], ['Frontgepäckträger', 'Voordrager'], ['Bürsten-Set 3 in 1', 'Borstelset 3-in-1'],
  ['Schaumsprüher-Set', 'Schuimsproeierset'], ['Out Front Halterung', 'Out Front-houder'], ['Bike Kit für iPhone', 'Bike Kit voor iPhone'], ['Pannenreparatur', 'bandenreparatie'], ['Vibrationsdämpfer', 'Trillingsdemper'],
  ['Handyhalterung', 'Telefoonhouder'], ['Gepäcktasche', 'Bagagedragertas'], ['Kettenschloss', 'Kettingslot'], ['Rahmenschloss', 'Framslot'], ['Faltschloss', 'Vouwslot'], ['Gepäckträger', 'Bagagedrager'], ['Schutzbleche', 'Spatborden'],
  ['Seitenständer', 'Zijstandaard'], ['Satteltasche', 'Zadeltas'], ['Fahrradklingel', 'Fietsbel'], ['Reparaturset', 'Reparatieset'], ['Flickzeug Set', 'Plakset'], ['Kettenwachs', 'Kettingwas'], ['Hüfttasche', 'Heuptas'],
  ['Bike Licht', 'Fietslicht'], ['Kindersitz', 'Kinderzitje'], ['Minipumpe', 'Minipomp'], ['Messing', 'Messing'], ['Helm', 'Helm'], ['Licht', 'Licht'], ['(NL-Schloss)', '(Nederlands framslot)'],
];
const ES: [string, string][] = [
  ['Langarm Regenponcho', 'Poncho de lluvia de manga larga'], ['Regen Überschuhe', 'Cubrezapatos de lluvia'], ['Regenanzug', 'Traje de lluvia'], ['Regenjacke', 'Chaqueta de lluvia'], ['Regenhose', 'Pantalón de lluvia'],
  ['Elektrischer Mini Inflator', 'Mini inflador eléctrico'], ['Elektrischer Inflator', 'Inflador eléctrico'], ['Carbon Handpumpe', 'Bomba de mano de carbono'], ['Mini Handpumpe', 'Mini bomba de mano'], ['Handpumpe mit Plug-Tool', 'Bomba de mano con herramienta plug'],
  ['GPS-Fahrradcomputer', 'Ciclocomputador GPS'],
  ['Regenschutz für Cargo E-Bike', 'Cubierta de lluvia para bicicleta eléctrica de carga'], ['Lenker- und Vorbau-Halterung', 'Soporte para manillar y potencia'], ['Reinigungs- und Schmierset', 'Kit de limpieza y lubricación'],
  ['Wasserdichter Ladekopf', 'Cabezal de carga impermeable'], ['Elektrische Luftpumpe', 'Bomba de aire eléctrica'], ['Gepäckträger hinten', 'Portaequipajes trasero'], ['Frontgepäckträger', 'Portaequipajes delantero'], ['Bürsten-Set 3 in 1', 'Set de cepillos 3 en 1'],
  ['Schaumsprüher-Set', 'Set pulverizador de espuma'], ['Out Front Halterung', 'Soporte Out Front'], ['Bike Kit für iPhone', 'Bike Kit para iPhone'], ['Pannenreparatur', 'reparación de pinchazos'], ['Vibrationsdämpfer', 'Amortiguador de vibraciones'],
  ['Handyhalterung', 'Soporte de móvil'], ['Gepäcktasche', 'Alforja'], ['Kettenschloss', 'Candado de cadena'], ['Rahmenschloss', 'Candado de cuadro'], ['Faltschloss', 'Candado plegable'], ['Gepäckträger', 'Portaequipajes'], ['Schutzbleche', 'Guardabarros'],
  ['Seitenständer', 'Caballete lateral'], ['Satteltasche', 'Bolsa de sillín'], ['Fahrradklingel', 'Timbre de bicicleta'], ['Reparaturset', 'Kit de reparación'], ['Flickzeug Set', 'Kit de parches'], ['Kettenwachs', 'Cera para cadena'], ['Hüfttasche', 'Riñonera'],
  ['Bike Licht', 'Luz de bicicleta'], ['Kindersitz', 'Silla infantil'], ['Minipumpe', 'Minibomba'], ['Messing', 'Latón'], ['Helm', 'Casco'], ['Licht', 'Luz'], ['(NL-Schloss)', '(candado NL)'],
];
const IT: [string, string][] = [
  ['Langarm Regenponcho', 'Poncho antipioggia a maniche lunghe'], ['Regen Überschuhe', 'Copriscarpe antipioggia'], ['Regenanzug', 'Completo antipioggia'], ['Regenjacke', 'Giacca antipioggia'], ['Regenhose', 'Pantaloni antipioggia'],
  ['Elektrischer Mini Inflator', 'Mini gonfiatore elettrico'], ['Elektrischer Inflator', 'Gonfiatore elettrico'], ['Carbon Handpumpe', 'Pompa a mano in carbonio'], ['Mini Handpumpe', 'Mini pompa a mano'], ['Handpumpe mit Plug-Tool', 'Pompa a mano con plug tool'],
  ['GPS-Fahrradcomputer', 'Ciclocomputer GPS'],
  ['Regenschutz für Cargo E-Bike', 'Telo antipioggia per cargo bike elettrica'], ['Lenker- und Vorbau-Halterung', 'Supporto per manubrio e attacco'], ['Reinigungs- und Schmierset', 'Kit di pulizia e lubrificazione'],
  ['Wasserdichter Ladekopf', 'Testina di carica impermeabile'], ['Elektrische Luftpumpe', 'Pompa elettrica'], ['Gepäckträger hinten', 'Portapacchi posteriore'], ['Frontgepäckträger', 'Portapacchi anteriore'], ['Bürsten-Set 3 in 1', 'Set di spazzole 3 in 1'],
  ['Schaumsprüher-Set', 'Set nebulizzatore schiuma'], ['Out Front Halterung', 'Supporto Out Front'], ['Bike Kit für iPhone', 'Bike Kit per iPhone'], ['Pannenreparatur', 'riparazione forature'], ['Vibrationsdämpfer', 'Ammortizzatore di vibrazioni'],
  ['Handyhalterung', 'Supporto per smartphone'], ['Gepäcktasche', 'Borsa portapacchi'], ['Kettenschloss', 'Lucchetto a catena'], ['Rahmenschloss', 'Lucchetto a ferro di cavallo'], ['Faltschloss', 'Lucchetto pieghevole'], ['Gepäckträger', 'Portapacchi'], ['Schutzbleche', 'Parafanghi'],
  ['Seitenständer', 'Cavalletto laterale'], ['Satteltasche', 'Borsa sottosella'], ['Fahrradklingel', 'Campanello per bici'], ['Reparaturset', 'Kit di riparazione'], ['Flickzeug Set', 'Kit toppe'], ['Kettenwachs', 'Cera per catena'], ['Hüfttasche', 'Marsupio'],
  ['Bike Licht', 'Luce per bici'], ['Kindersitz', 'Seggiolino per bambini'], ['Minipumpe', 'Minipompa'], ['Messing', 'Ottone'], ['Helm', 'Casco'], ['Licht', 'Luce'], ['(NL-Schloss)', '(lucchetto NL)'],
];
const PT: [string, string][] = [['Langarm Regenponcho','Poncho impermeável de mangas compridas'],['Regen Überschuhe','Cobre-sapatos impermeáveis'],['Regenanzug','Fato de chuva'],['Regenjacke','Casaco de chuva'],['Regenhose','Calças de chuva'],['Elektrischer Mini Inflator','Mini enchedor elétrico'],['Elektrischer Inflator','Enchedor elétrico'],['Carbon Handpumpe','Bomba de mão em carbono'],['Mini Handpumpe','Mini bomba de mão'],['Handpumpe mit Plug-Tool','Bomba de mão com ferramenta plug'],['GPS-Fahrradcomputer','Ciclocomputador GPS'],['Regenschutz für Cargo E-Bike','Capa de chuva para bicicleta elétrica de carga'],['Lenker- und Vorbau-Halterung','Suporte para guiador e avanço'],['Reinigungs- und Schmierset','Kit de limpeza e lubrificação'],['Wasserdichter Ladekopf','Cabeça de carregamento estanque'],['Elektrische Luftpumpe','Bomba de ar elétrica'],['Gepäckträger hinten','Porta-bagagens traseiro'],['Frontgepäckträger','Porta-bagagens dianteiro'],['Bürsten-Set 3 in 1','Conjunto de escovas 3 em 1'],['Schaumsprüher-Set','Conjunto pulverizador de espuma'],['Out Front Halterung','Suporte Out Front'],['Bike Kit für iPhone','Bike Kit para iPhone'],['Pannenreparatur','reparação de furos'],['Vibrationsdämpfer','Amortecedor de vibrações'],['Handyhalterung','Suporte para telemóvel'],['Gepäcktasche','Bolsa para porta-bagagens'],['Kettenschloss','Cadeado de corrente'],['Rahmenschloss','Cadeado de quadro'],['Faltschloss','Cadeado dobrável'],['Gepäckträger','Porta-bagagens'],['Schutzbleche','Guarda-lamas'],['Seitenständer','Descanso lateral'],['Satteltasche','Bolsa de selim'],['Fahrradklingel','Campainha de bicicleta'],['Reparaturset','Kit de reparação'],['Flickzeug Set','Kit de remendos'],['Kettenwachs','Cera para corrente'],['Hüfttasche','Bolsa de cintura'],['Bike Licht','Luz para bicicleta'],['Kindersitz','Cadeirinha para criança'],['Minipumpe','Mini bomba'],['Messing','Latão'],['Helm','Capacete'],['Licht','Luz'],['(NL-Schloss)','(cadeado NL)']];
const TABLES: Record<string, [string, string][]> = { en: EN, fr: FR, nl: NL, es: ES, it: IT, pt: PT };

/** Product name as shown on a translated page. German names stay as they are on the German site. */
export function localName(locale: string, name: string): string {
  const t = TABLES[locale];
  if (!t) return name;
  let s = name;
  for (const [de, tr] of t) s = s.split(de).join(tr);
  return unitsLocal(locale, s);
}
