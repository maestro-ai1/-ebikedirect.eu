import { PAGES_EN } from '@/lib/ui-pages-en';
import { PAGES_NL } from '@/lib/ui-pages-nl';
import { PAGES_ES } from '@/lib/ui-pages-es';
import { PAGES_IT } from '@/lib/ui-pages-it';
import { PAGES_PT } from '@/lib/ui-pages-pt';
// FAQ, About and Contact copy: German, French and English so far ('=' = not translated yet, the page then redirects to its German original until the language is built).
// Business facts are the owner's wording; no VAT wording outside German; the JobRad leasing option is German-only.
type Row = [string, string, string, string, string, string, string];
const R = (de: string, fr: string): Row => [de, fr, '=', '=', '=', '=', '='];

export const PAGES: Record<string, Row> = {
  // ---- metadata
  'meta.faqTitle': R('Häufige Fragen zu Lieferung und Rückgabe', 'FAQ livraison, paiement et retour'),
  'meta.faqDesc': R('Antworten auf häufige Fragen zu Bestellung, Lieferung per Spedition, Zahlung, Garantie und Rückgabe bei ebikedirect.eu. Jetzt Antworten lesen und bestellen.', 'Réponses aux questions sur la commande, la livraison par transporteur, le paiement, la garantie et le retour chez ebikedirect.eu. Lisez et commandez.'),
  'meta.aboutTitle': R('Über uns und unsere Werkstatt', 'À propos et notre atelier'),
  'meta.aboutDesc': R('Lernen Sie das Team hinter ebikedirect.eu kennen: Zertifizierte Zweiradmechaniker-Meister, E-Bike Enthusiasten und Spezialisten für moderne Mikromobilität.', 'Découvrez l’équipe d’ebikedirect.eu : maîtres mécaniciens deux-roues certifiés, passionnés de vélos électriques et spécialistes de la micromobilité moderne.'),
  'meta.contactTitle': R('Kontakt', 'Contact'),
  'meta.contactDesc': R('Kontakt zu ebikedirect.eu: Fragen zu Modellen, Lieferung und Rückgabe per Formular an das Team senden. Wir antworten so schnell wie möglich.', 'Contact ebikedirect.eu : envoyez vos questions sur les modèles, la livraison et le retour à l’équipe via le formulaire. Nous répondons le plus vite possible.'),
  // ---- FAQ
  'faq.bc': R('Häufige Fragen (FAQ)', 'Questions fréquentes (FAQ)'),
  'faq.badge': R('Hilfe & Wissensdatenbank', 'Aide et base de connaissances'),
  'faq.h1': R('Häufig gestellte Fragen (FAQ)', 'Questions fréquentes (FAQ)'),
  'faq.intro': R('Hier finden Sie Antworten zu Versandkosten, Speditionsversand, 10% Krypto-Rabatt und technischer Garantie.', 'Vous trouverez ici des réponses sur les frais de port, la livraison par transporteur, la remise crypto de 10 % et la garantie technique.'),
  'faq.search': R('Suchbegriff eingeben (z.B. Versandkosten, Krypto, Spedition)...', 'Saisissez un terme (par ex. frais de port, crypto, transporteur)…'),
  'faq.pAll': R('Alle Fragen', 'Toutes les questions'),
  'faq.pLog': R('Spedition & Bestellung', 'Transporteur et commande'),
  'faq.pCry': R('Zahlung und Krypto-Rabatt', 'Paiement et remise crypto'),
  'faq.pTec': R('E-Bike Technik & Akku', 'Technique du vélo électrique et batterie'),
  'faq.pGar': R('Garantie & Rückgabe', 'Garantie et retour'),
  'faq.none': R('Keine passenden Fragen zu diesem Suchbegriff gefunden.', 'Aucune question ne correspond à ce terme de recherche.'),
  'faq.q1': R('Kann ich Zubehör auch einzeln bestellen?', 'Puis-je commander un accessoire seul ?'),
  'faq.a1': R('Ja. Es gibt keinen Mindestbestellwert. Ab 1.000,00 € ist der Versand kostenlos, darunter berechnen wir pauschal 49,00 €.', 'Oui. Il n’y a pas de commande minimum. La livraison est gratuite dès 1 000,00 € ; en dessous, un forfait de 49,00 € s’applique.'),
  'faq.q2': R('Ab welchem Betrag ist der Speditionsversand kostenlos?', 'À partir de quel montant la livraison par transporteur est-elle gratuite ?'),
  'faq.a2': R('Ab einem Gesamtbestellwert von 1.000,00 € brutto versenden wir in alle Länder vollkommen versandkostenfrei (Frei Haus). Bei Bestellwerten unter 1.000 € berechnen wir eine faire Speditionspauschale von lediglich 49,00 € für die versicherte Hebebühnenzustellung.', 'À partir d’une commande totale de 1 000,00 €, nous expédions sans aucun frais de port (franco domicile) dans tous les pays. Pour les commandes inférieures à 1 000 €, nous facturons un forfait transport raisonnable de 49,00 € seulement pour la livraison assurée avec hayon élévateur.'),
  'faq.q3': R('Wie läuft die Lieferung per Spedition genau ab?', 'Comment se déroule exactement la livraison par transporteur ?'),
  'faq.a3': R('Sobald Ihr E-Bike unsere Werkstatt verlässt, übergibt unser Team die Sendung an die Spedition (z.B. Dachser). Der Spediteur kontaktiert Sie 24 Stunden vor der Auslieferung telefonisch oder per SMS, um ein verbindliches Zustellzeitfenster zu vereinbaren. Die Palette wird mit Hebebühne bis zur Bordsteinkante entladen.', 'Dès que votre vélo électrique quitte notre atelier, notre équipe remet l’envoi au transporteur (par exemple Dachser). Le transporteur vous contacte 24 heures avant la livraison, par téléphone ou par SMS, pour convenir d’un créneau de livraison ferme. La palette est déchargée avec un hayon élévateur jusqu’au bord du trottoir.'),
  'faq.q4': R('Ist das E-Bike bereits fahrfertig montiert?', 'Le vélo électrique est-il déjà monté et prêt à rouler ?'),
  'faq.a4': R('Ja, zu 95%. Schaltung, Bremsen, Motorfirmware und Drehmomente aller Schrauben werden in unserer Meisterwerkstatt vorab geprüft und eingestellt. Sie müssen lediglich den Lenker gerade ausrichten und festziehen sowie die mitgelieferten Pedale einschrauben.', 'Oui, à 95 %. La transmission, les freins, le firmware du moteur et les couples de serrage de toutes les vis sont vérifiés et réglés au préalable dans notre atelier de maîtrise. Il vous suffit d’aligner et de serrer le guidon et de visser les pédales fournies.'),
  'faq.q5': R('Wie funktioniert der 10% Krypto-Rabatt?', 'Comment fonctionne la remise crypto de 10 % ?'),
  'faq.a5': R('Wählen Sie an der Kasse die Zahlungsart "Kryptowährung". Dann werden 10 % vom Warenwert abgezogen. Bezahlen können Sie mit USDT (TRC-20 oder ERC-20) oder mit Bitcoin (BTC). Die Empfangsadresse und den Betrag erhalten Sie nach der Bestellung per E-Mail.', 'Choisissez à la caisse le mode de paiement « Cryptomonnaie » : 10 % sont alors déduits de la valeur des articles. Vous pouvez payer en USDT (TRC-20 ou ERC-20) ou en Bitcoin (BTC). Vous recevrez l’adresse de réception et le montant par e-mail après la commande.'),
  'faq.q6': R('Welche Zahlungsarten gibt es?', 'Quels modes de paiement proposez-vous ?'),
  'faq.a6': R('Sie wählen an der Kasse zwischen Banküberweisung (Vorkasse), Kreditkarte, Apple Pay, Google Pay und Kryptowährung. Auf dieser Website geben Sie keine Zahlungsdaten ein: Die Details zur Zahlung erhalten Sie nach der Bestellung per E-Mail.', 'À la caisse, vous choisissez entre virement bancaire (paiement à l’avance), carte bancaire, Apple Pay, Google Pay et cryptomonnaie. Aucune donnée de paiement n’est saisie sur ce site : vous recevez les informations de paiement par e-mail après la commande.'),
  'faq.q7': R('Welche Garantie und Rückgaberechte gelten?', 'Quelles garanties et quels droits de retour s’appliquent ?'),
  'faq.a7': R('Sie genießen bei uns ein erweitertes 30-tägiges Rückgaberecht (bis zu 30 km Testfahrt) sowie die volle gesetzliche 2-jährige Gewährleistung auf Rahmen, Motor, Elektronik und Akku. Zudem unterstützen wir Sie bei der Garantieabwicklung direkt mit den Herstellern wie Bosch, Cube oder Specialized.', 'Vous bénéficiez d’un droit de retour étendu de 30 jours (jusqu’à 30 km d’essai) ainsi que de la garantie légale complète de 2 ans sur le cadre, le moteur, l’électronique et la batterie. Nous vous accompagnons en outre dans la gestion de la garantie directement avec les fabricants comme Bosch, Cube ou Specialized.'),
  'faq.q8': R('Welche Reichweite kann ich realistisch von einem 750 Wh Akku erwarten?', 'Quelle autonomie puis-je raisonnablement attendre d’une batterie de 750 Wh ?'),
  'faq.a8': R('Unter Alltagsbedingungen mit moderaten Steigungen und Fahrergewicht um 80 kg liegt die Reichweite eines 750 Wh Bosch PowerTube Akkus im Tour+/eMTB-Modus bei ca. 90 bis 130 km. Mit DualBattery-Systemen (1.000 Wh bei Riese & Müller) sind problemlos über 180 bis 220 km erreichbar.', 'Dans des conditions quotidiennes, avec des pentes modérées et un poids de cycliste d’environ 80 kg, l’autonomie d’une batterie Bosch PowerTube de 750 Wh en mode Tour+/eMTB se situe entre 90 et 130 km environ. Avec les systèmes DualBattery (1 000 Wh chez Riese & Müller), plus de 180 à 220 km sont facilement possibles.'),
  // ---- About
  'about.bc': R('Über Uns', 'À propos'),
  'about.badge': R('Tradition & Innovation seit 2018', 'Tradition et innovation depuis 2018'),
  'about.h1': R('Deutschlands leidenschaftlicher Fachhandel für High-End E-Bikes', 'Le revendeur spécialisé allemand, passionné de vélos électriques haut de gamme'),
  'about.intro': R('Willkommen bei ebikedirect.eu. Wir verbinden traditionelles deutsches Handwerk mit zukunftsweisender Elektromobilität. Vom leichten Carbon E-MTB für alpine Trails bis zum robusten Lastenrad für Familien: Bei uns finden Sie ausschließlich renommierte Spitzenmarken.', 'Bienvenue chez ebikedirect.eu. Nous associons l’artisanat allemand traditionnel à la mobilité électrique de demain. Du VTT électrique en carbone léger pour les sentiers alpins au robuste vélo cargo pour les familles : vous ne trouverez chez nous que des marques de premier plan reconnues.'),
  'about.wsTag': R('Werkstatt & Prüfstand', 'Atelier et banc d’essai'),
  'about.wsH': R('Kein Fahrrad verlässt unseren Hof ungeprüft', 'Aucun vélo ne quitte notre atelier sans contrôle'),
  'about.wsText': R('Jedes bei uns bestellte E-Bike durchläuft vor dem Verpacken einen 42-Punkte-Sicherheitscheck auf unserem digitalen Rollenprüfstand. Bremsen werden entlüftet, Schaltungen unter Last justiert und der Bordcomputer auf den neuesten Firmware-Stand aktualisiert.', 'Chaque vélo électrique commandé chez nous passe, avant l’emballage, un contrôle de sécurité en 42 points sur notre banc à rouleaux numérique. Les freins sont purgés, les transmissions réglées sous charge et l’ordinateur de bord mis à jour avec le dernier firmware.'),
  'about.b1': R('Bosch eBike Systems zertifizierter Fachbetrieb', 'Atelier certifié Bosch eBike Systems'),
  'about.b2': R('Shimano Service Center mit Original-Ersatzteilen', 'Centre de service Shimano avec pièces d’origine'),
  'about.s1': R('Gelieferte E-Bikes', 'Vélos électriques livrés'),
  'about.s2': R('Trustpilot Bewertung', 'Note Trustpilot'),
  'about.s3': R('Meister-geprüft', 'Contrôlés par des maîtres mécaniciens'),
  'about.s4': R('Krypto-Skonto', 'Remise crypto'),
  'about.b3': R('Geschultes Personal für Gates Carbon Drive Riemenantriebe', 'Personnel formé aux transmissions par courroie Gates Carbon Drive'),
  'about.imgAlt': R('E-Bike Meisterwerkstatt', 'Atelier de maîtrise de vélos électriques'),
  'about.payTag': R('Moderne Zahlungsphilosophie', 'Une philosophie de paiement moderne'),
  'about.payH': R('Warum wir 10% Rabatt auf Krypto-Zahlungen bieten', 'Pourquoi nous offrons 10 % de remise sur les paiements en crypto'),
  'about.payText': R('Traditionelle Kreditkartenunternehmen und Zahlungsdienstleister erheben bei hochwertigen E-Bike-Käufen zwischen 2% und 4% Gebühren plus tagelange Verzögerungen. Durch die direkte Abwicklung auf der Blockchain (USDT über TRC-20 / ERC-20 oder Bitcoin) eliminieren wir Zwischenhändler und geben diese Ersparnis zu 100% als 10%-Skonto an unsere Kunden weiter.', 'Les sociétés de cartes bancaires et les prestataires de paiement traditionnels prélèvent entre 2 % et 4 % de frais sur les achats de vélos électriques haut de gamme, avec des délais de plusieurs jours. En traitant directement sur la blockchain (USDT via TRC-20 / ERC-20 ou Bitcoin), nous supprimons les intermédiaires et reversons cette économie à 100 % à nos clients sous forme d’une remise de 10 %.'),
  'about.cta1': R('E-Bike Sortiment erkunden', 'Découvrir la gamme de vélos électriques'),
  'about.cta2': R('Kontakt aufnehmen', 'Nous contacter'),
  // ---- Contact
  'contact.bc': R('Kontakt', 'Contact'),
  'contact.tag': R('Wir sind für Sie da', 'Nous sommes là pour vous'),
  'contact.h1': R('Kontaktieren Sie unsere E-Bike Spezialisten', 'Contactez nos spécialistes du vélo électrique'),
  'contact.intro': R('Haben Sie Fragen zu Rahmenhöhen, Lieferzeiten oder der 10% Krypto-Bezahlung? Unser Team antwortet werktags innerhalb von 2 Stunden.', 'Vous avez des questions sur les tailles de cadre, les délais de livraison ou le paiement crypto à 10 % ? Notre équipe répond en semaine sous 2 heures.'),
  'contact.hq': R('Zentrale & Meisterbetrieb', 'Siège et atelier de maîtrise'),
  'contact.seat': R('Firmensitz:', 'Siège de l’entreprise :'),
  'contact.mail': R('E-Mail:', 'E-mail :'),
  'contact.hours': R('Öffnungszeiten:', 'Horaires d’ouverture :'),
  'contact.hMonFri': R('Montag – Freitag: 09:00 – 19:30 Uhr', 'Lundi – vendredi : 9 h 00 – 19 h 30'),
  'contact.hSat': R('Samstag: 10:00 – 18:00 Uhr', 'Samedi : 10 h 00 – 18 h 00'),
  'contact.bBosch': R('Bosch Service', 'Service Bosch'),
  'contact.bShimano': R('Shimano Partner', 'Partenaire Shimano'),
  'contact.thanks': R('Vielen Dank für Ihre Nachricht!', 'Merci pour votre message !'),
  'contact.thanksText': R('Wir haben Ihre Anfrage erhalten. Ein zertifizierter E-Bike Fachberater wird sich innerhalb weniger Stunden bei Ihnen melden.', 'Nous avons bien reçu votre demande. Un conseiller spécialisé en vélos électriques vous répondra dans les quelques heures qui suivent.'),
  'contact.again': R('Weitere Nachricht verfassen', 'Écrire un autre message'),
  'contact.formH': R('Nachricht senden', 'Envoyer un message'),
  'contact.name': R('Ihr Name *', 'Votre nom *'),
  'contact.email': R('Ihre E-Mail-Adresse *', 'Votre adresse e-mail *'),
  'contact.phone': R('Telefonnummer (optional)', 'Numéro de téléphone (facultatif)'),
  'contact.subject': R('Thema / Betreff', 'Sujet / objet'),
  'contact.s1': R('Allgemeine Kaufberatung', 'Conseil d’achat général'),
  'contact.s2': R('Frage zur Rahmengröße', 'Question sur la taille de cadre'),
  'contact.s3': R('Krypto-Zahlung & 10% Rabatt', 'Paiement crypto et remise de 10 %'),
  'contact.s4': R('Lieferstatus & Spedition', 'Suivi de livraison et transporteur'),
  'contact.msg': R('Ihre Mitteilung *', 'Votre message *'),
  'contact.msgPh': R('Beschreiben Sie Ihre Anforderungen oder das gewünschte Modell...', 'Décrivez vos besoins ou le modèle souhaité…'),
  'contact.send': R('Nachricht absenden', 'Envoyer le message'),
  'contact.privacy': R('Ihre Daten werden verschlüsselt übertragen und streng nach DSGVO verarbeitet.', 'Vos données sont transmises de manière chiffrée et traitées dans le strict respect du RGPD.'),
  'contact.helpH': R('So helfen wir Ihnen weiter', 'Comment nous pouvons vous aider'),
  'contact.helpText': R('Schreiben Sie uns, wenn Sie Hilfe bei der Modellwahl, der Rahmengröße oder der Lieferung per Spedition brauchen. Wir beraten zu Motor, Akku und Ausstattung, zu Zahlung und Rückgabe und beantworten Fragen zu einer bestehenden Bestellung. Auf jedes E-Bike gelten 2 Jahre Garantie und 30 Tage Rückgaberecht, ab 1.000 € Bestellwert ist der Versand kostenfrei. Am schnellsten erreichen Sie uns per WhatsApp oder E-Mail.', 'Écrivez-nous si vous avez besoin d’aide pour choisir un modèle, une taille de cadre ou la livraison par transporteur. Nous vous conseillons sur le moteur, la batterie et l’équipement, sur le paiement et le retour, et répondons à vos questions sur une commande en cours. Chaque vélo électrique bénéficie de 2 ans de garantie et de 30 jours pour le retour, et la livraison est gratuite à partir de 1 000 € d’achat. Le plus rapide : nous contacter par WhatsApp ou par e-mail.'),
};

for (const [k, v] of Object.entries(PAGES_EN)) { if (PAGES[k]) PAGES[k][6] = v; }
for (const [k, v] of Object.entries(PAGES_NL)) { if (PAGES[k]) PAGES[k][2] = v; }
for (const [k, v] of Object.entries(PAGES_ES)) { if (PAGES[k]) PAGES[k][4] = v; }
for (const [k, v] of Object.entries(PAGES_IT)) { if (PAGES[k]) PAGES[k][3] = v; }
for (const [k, v] of Object.entries(PAGES_PT)) { if (PAGES[k]) PAGES[k][5] = v; }
