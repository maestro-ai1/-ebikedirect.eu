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
const TABLES: Record<string, [string, string][]> = { en: EN, fr: FR, nl: NL };

/** Product name as shown on a translated page. German names stay as they are on the German site. */
export function localName(locale: string, name: string): string {
  const t = TABLES[locale];
  if (!t) return name;
  let s = name;
  for (const [de, tr] of t) s = s.split(de).join(tr);
  return unitsLocal(locale, s);
}
