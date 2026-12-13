// Resend-backed drop-in for @sendgrid/mail (the SendGrid account cannot send:
// trial credits have been 0 since 2026-06). Same call shape, so nothing below changes.
import sgMail from "../lib/mailTransport";
import {
  wrapper,
  button as emailButton,
  callout as emailCallout,
  heading as emailHeading,
  paragraph as emailParagraph,
  dataRows as emailDataRows,
  esc as emailEsc,
  COLORS as EC,
  FONT_STACK as EF,
} from "../lib/emailDesign";
import type { Booking, Boat, BookingExtra, WhatsappInquiry, ShopOrder, ShopOrderItem } from "@shared/schema";
import { logger } from "../lib/logger";
import { sendgridBreaker } from "../lib/circuitBreaker";
import { getShopStrings, shopItemLabel, deliveryInstructions } from "../lib/shopStrings";
import { formatOrderNumber } from "@shared/shopData";
import { calculateBasePrice, type Duration } from "@shared/pricing";
import { generateOpaqueUnsubToken } from "../routes/newsletter";
import { GOOGLE_REVIEW_URL, CANCELLATION_POLICY_ES } from "../../shared/businessProfile";
import { activitatumTopicUrl, type ActivitatumSurface } from "../../shared/activitatumLinks";
import { coastrentUrl } from "../../shared/coastrentLinks";

type EmailLang = "es" | "en" | "fr" | "de" | "nl" | "it" | "ru" | "ca";

interface EmailStrings {
  bookingConfirmed: string;
  greeting: string;
  bookingDetails: string;
  meetingPoint: string;
  meetingPointDesc: string;
  arriveEarly: string;
  contact: string;
  thanks: string;
  reminderTitle: string;
  reminderSubtitle: string;
  tipsTitle: string;
  tips: string[];
  emergency: string;
  parking: string;
  parkingDesc: string;
  seeYouTomorrow: string;
  thankYouTitle: string;
  thankYouIntro: string;
  thankYouPreheader: string;
  reviewTitle: string;
  reviewDesc: string;
  reviewButton: string;
  discountTitle: string;
  discountDesc: string;
  discountFooter: string;
  bookAgain: string;
  seeYouSoon: string;
  colBoat: string; colDate: string; colSchedule: string; colDuration: string;
  colPeople: string; colBase: string; colVat: string; colTotal: string;
  colHour: string; colHours: string;
  phone: string;
  emergencyCall: string;
  cancelTitle?: string;
  cancelLink?: string;
  // Cross-sell hacia Activitatum. fr/de/it/nl van sin acentos, como el resto
  // de este bloque: los emails de este archivo se escribieron en ASCII.
  activitiesTitle?: string;
  activitiesIntro?: string;
  activitiesCta?: string;
  // Cross-sell hacia Coast Rent (tierra: scooter, bici, paddle; misma propiedad). Mismo
  // criterio ASCII que el bloque de arriba.
  coastrentTitle?: string;
  coastrentIntro?: string;
  coastrentCta?: string;
}

const EMAIL_STRINGS: Record<EmailLang, EmailStrings> = {
  es: {
    bookingConfirmed: "Reserva confirmada",
    greeting: "Tu reserva ha sido confirmada. Aquí tienes los detalles:",
    bookingDetails: "Detalles de tu reserva",
    meetingPoint: "Punto de encuentro",
    meetingPointDesc: "Puerto de Blanes, Costa Brava, Girona",
    arriveEarly: "Preséntate <strong>15 minutos antes</strong> de la hora de salida.",
    contact: "Contacto",
    thanks: "Gracias por confiar en nosotros. Nos vemos en el puerto.",
    reminderTitle: "Recordatorio: tu reserva es mañana",
    reminderSubtitle: "Te recordamos que tu alquiler de barco es <strong>mañana</strong>. Aquí tienes los detalles:",
    tipsTitle: "Consejos para tu experiencia",
    tips: ["Lleva protección solar y gafas de sol", "Viste ropa cómoda y calzado que se pueda mojar", "Trae una toalla y ropa de repuesto", "Puedes traer comida y bebida a bordo", "Consulta la previsión meteorológica antes de salir"],
    emergency: "Número de emergencia",
    parking: "Aparcamiento",
    parkingDesc: "Hay aparcamiento disponible cerca del puerto de Blanes. En temporada alta, recomendamos llegar con tiempo para encontrar plaza.",
    seeYouTomorrow: "Estamos deseando verte mañana. Si tienes alguna pregunta, no dudes en contactarnos.",
    thankYouTitle: "Gracias por navegar con nosotros",
    thankYouIntro: "Esperamos que disfrutaras de tu experiencia a bordo",
    thankYouPreheader: "Tu opinión en Google nos hace crecer — y tienes un detalle dentro",
    activitiesTitle: "¿Y el resto de los días?",
    activitiesIntro: "Parasailing, buggies o wakeboard a diez minutos del puerto. Los reserva Activitatum, la agencia de actividades con la que trabajamos.",
    activitiesCta: "Ver actividades",
    coastrentTitle: "¿Y en tierra?",
    coastrentIntro: "Scooter, bici o paddle surf en Lloret de Mar con Coast Rent, la tienda hermana a 10 minutos del puerto. Desde el 1 de febrero de 2027, su local del Centro Comercial Carabela es también nuestra oficina de reservas en Lloret.",
    coastrentCta: "Ver Coast Rent",
    reviewTitle: "Tu opinión nos importa",
    reviewDesc: "Si disfrutaste de la experiencia, nos encantaría que compartieras tu opinión en Google.",
    reviewButton: "Dejar una reseña en Google",
    discountTitle: "10% de descuento en tu próxima reserva",
    discountDesc: "Regalo exclusivo para ti",
    discountFooter: "Introduce este código al hacer tu próxima reserva en nuestra web.",
    bookAgain: "Reservar de nuevo",
    seeYouSoon: "Esperamos verte de nuevo pronto en la Costa Brava.",
    colBoat: "Barco", colDate: "Fecha", colSchedule: "Horario", colDuration: "Duración",
    colPeople: "Personas", colBase: "Base imponible (sin IVA)", colVat: "IVA (21%)", colTotal: "Total (IVA incluido)",
    colHour: "hora", colHours: "horas",
    phone: "Teléfono",
    emergencyCall: "En caso de incidencia, llámanos al",
    cancelTitle: "Cambio de fecha gratuito hasta 7 días antes (sujeto a disponibilidad). Si suspendemos por mal tiempo: nueva fecha, bono de 12 meses o devolución íntegra, a tu elección. Con la Garantía de mal tiempo puedes además cancelar con devolución si la víspera AEMET prevé aviso costero o 15 nudos o más.",
    cancelLink: "Cancelar mi reserva",
  },
  en: {
    bookingConfirmed: "Booking confirmed",
    greeting: "Your booking has been confirmed. Here are the details:",
    bookingDetails: "Your booking details",
    meetingPoint: "Meeting point",
    meetingPointDesc: "Port of Blanes, Costa Brava, Girona",
    arriveEarly: "Please arrive <strong>15 minutes before</strong> departure.",
    contact: "Contact",
    thanks: "Thank you for choosing us. See you at the port.",
    reminderTitle: "Reminder: your booking is tomorrow",
    reminderSubtitle: "Just a reminder that your boat rental is <strong>tomorrow</strong>. Here are the details:",
    tipsTitle: "Tips for your experience",
    tips: ["Bring sunscreen and sunglasses", "Wear comfortable clothes and shoes that can get wet", "Bring a towel and a change of clothes", "You can bring food and drinks on board", "Check the weather forecast before you go"],
    emergency: "Emergency number",
    parking: "Parking",
    parkingDesc: "Parking is available near the port of Blanes. In high season we recommend arriving early to find a spot.",
    seeYouTomorrow: "We look forward to seeing you tomorrow. If you have any questions, don't hesitate to contact us.",
    thankYouTitle: "Thank you for sailing with us",
    thankYouIntro: "We hope you enjoyed your time on board",
    thankYouPreheader: "A Google review helps us grow — and there's a small gift inside",
    activitiesTitle: "And the rest of your stay?",
    activitiesIntro: "Parasailing, buggies or wakeboarding ten minutes from the port. Booked through Activitatum, the activity agency we work with.",
    activitiesCta: "See activities",
    coastrentTitle: "And on land?",
    coastrentIntro: "Scooter, bike or paddle board in Lloret de Mar with Coast Rent, our sister shop 10 minutes from the port. From 1 February 2027 its Centro Comercial Carabela shop is also our booking office in Lloret.",
    coastrentCta: "See Coast Rent",
    reviewTitle: "Your opinion matters to us",
    reviewDesc: "If you enjoyed the experience, we would love for you to share your review on Google.",
    reviewButton: "Leave a Google review",
    discountTitle: "10% off your next booking",
    discountDesc: "An exclusive gift for you",
    discountFooter: "Enter this code when making your next booking on our website.",
    bookAgain: "Book again",
    seeYouSoon: "We hope to see you again soon on the Costa Brava.",
    colBoat: "Boat", colDate: "Date", colSchedule: "Schedule", colDuration: "Duration",
    colPeople: "People", colBase: "Subtotal (excl. VAT)", colVat: "VAT (21%)", colTotal: "Total (incl. VAT)",
    colHour: "hour", colHours: "hours",
    phone: "Phone",
    emergencyCall: "In case of emergency, call us at",
    cancelTitle: "Free date change up to 7 days before departure (subject to availability). If we suspend for bad weather: new date, 12-month voucher or full refund, your choice. With the Weather guarantee you can also cancel for a refund if the day-before AEMET forecast shows a coastal warning or 15+ knots.",
    cancelLink: "Cancel my booking",
  },
  fr: {
    bookingConfirmed: "Reservation confirmee",
    greeting: "Votre reservation a ete confirmee. Voici les details :",
    bookingDetails: "Details de votre reservation",
    meetingPoint: "Point de rendez-vous",
    meetingPointDesc: "Port de Blanes, Costa Brava, Gerone",
    arriveEarly: "Veuillez arriver <strong>15 minutes avant</strong> le depart.",
    contact: "Contact",
    thanks: "Merci de nous faire confiance. A bientot au port.",
    reminderTitle: "Rappel : votre reservation est demain",
    reminderSubtitle: "Rappel : votre location de bateau est <strong>demain</strong>. Voici les details :",
    tipsTitle: "Conseils pour votre experience",
    tips: ["Apportez de la creme solaire et des lunettes de soleil", "Portez des vetements confortables et des chaussures pouvant etre mouillees", "Apportez une serviette et des vetements de rechange", "Vous pouvez apporter de la nourriture et des boissons a bord", "Consultez les previsions meteo avant de partir"],
    emergency: "Numero d'urgence",
    parking: "Stationnement",
    parkingDesc: "Un parking est disponible pres du port de Blanes. En haute saison, nous recommandons d'arriver tot.",
    seeYouTomorrow: "Nous avons hate de vous voir demain. N'hesitez pas a nous contacter.",
    thankYouTitle: "Merci d'avoir navigue avec nous",
    thankYouIntro: "Nous esperons que vous avez apprecie votre experience a bord",
    thankYouPreheader: "Un avis Google nous aide a grandir — et un petit cadeau vous attend",
    activitiesTitle: "Et le reste du sejour ?",
    activitiesIntro: "Parachute ascensionnel, buggies ou wakeboard a dix minutes du port. Reservation via Activitatum, l'agence d'activites avec laquelle nous travaillons.",
    activitiesCta: "Voir les activites",
    coastrentTitle: "Et sur terre ?",
    coastrentIntro: "Scooter, velo ou paddle a Lloret de Mar avec Coast Rent, la boutique soeur a dix minutes du port. A partir du 1er fevrier 2027, sa boutique du Centro Comercial Carabela est aussi notre bureau de reservation a Lloret.",
    coastrentCta: "Voir Coast Rent",
    reviewTitle: "Votre avis nous importe",
    reviewDesc: "Si vous avez apprecie l'experience, nous serions ravis que vous partagiez votre avis sur Google.",
    reviewButton: "Laisser un avis Google",
    discountTitle: "10% de reduction sur votre prochaine reservation",
    discountDesc: "Un cadeau exclusif pour vous",
    discountFooter: "Entrez ce code lors de votre prochaine reservation sur notre site.",
    bookAgain: "Reserver a nouveau",
    seeYouSoon: "Nous esperons vous revoir bientot sur la Costa Brava.",
    colBoat: "Bateau", colDate: "Date", colSchedule: "Horaire", colDuration: "Duree",
    colPeople: "Personnes", colBase: "Base imposable (HT)", colVat: "TVA (21%)", colTotal: "Total (TTC)",
    colHour: "heure", colHours: "heures",
    phone: "Téléphone",
    emergencyCall: "En cas d'incident, appelez-nous au",
    cancelTitle: "Changement de date gratuit jusqu'à 7 jours avant le départ (sous réserve de disponibilité). Si nous annulons pour mauvais temps : nouvelle date, bon de 12 mois ou remboursement intégral, au choix. Avec la Garantie mauvais temps, vous pouvez aussi annuler avec remboursement si la veille l'AEMET prévoit une alerte côtière ou 15 nœuds ou plus.",
  },
  de: {
    bookingConfirmed: "Buchung bestatigt",
    greeting: "Ihre Buchung wurde bestatigt. Hier sind die Details:",
    bookingDetails: "Ihre Buchungsdetails",
    meetingPoint: "Treffpunkt",
    meetingPointDesc: "Hafen von Blanes, Costa Brava, Girona",
    arriveEarly: "Bitte erscheinen Sie <strong>15 Minuten vor</strong> der Abfahrt.",
    contact: "Kontakt",
    thanks: "Vielen Dank fur Ihr Vertrauen. Wir sehen uns im Hafen.",
    reminderTitle: "Erinnerung: Ihre Buchung ist morgen",
    reminderSubtitle: "Erinnerung: Ihr Bootsverleih ist <strong>morgen</strong>. Hier sind die Details:",
    tipsTitle: "Tipps fur Ihr Erlebnis",
    tips: ["Sonnenschutz und Sonnenbrille mitbringen", "Bequeme Kleidung und Schuhe tragen, die nass werden konnen", "Handtuch und Wechselkleidung mitnehmen", "Essen und Getranke sind an Bord erlaubt", "Wettervorhersage vor der Abfahrt prufen"],
    emergency: "Notfallnummer",
    parking: "Parkmoglichkeiten",
    parkingDesc: "Parkplatze sind in der Nahe des Hafens von Blanes verfugbar. In der Hochsaison empfehlen wir fruh anzukommen.",
    seeYouTomorrow: "Wir freuen uns darauf, Sie morgen zu sehen. Kontaktieren Sie uns jederzeit.",
    thankYouTitle: "Danke, dass Sie mit uns gefahren sind",
    thankYouIntro: "Wir hoffen, dass Sie Ihre Zeit an Bord genossen haben",
    thankYouPreheader: "Eine Google-Bewertung hilft uns sehr — und ein kleines Geschenk wartet auf Sie",
    activitiesTitle: "Und der Rest des Aufenthalts?",
    activitiesIntro: "Parasailing, Buggys oder Wakeboard zehn Minuten vom Hafen entfernt. Buchbar uber Activitatum, die Aktivitatenagentur, mit der wir zusammenarbeiten.",
    activitiesCta: "Aktivitaten ansehen",
    coastrentTitle: "Und an Land?",
    coastrentIntro: "Roller, Fahrrad oder SUP in Lloret de Mar mit Coast Rent, dem Schwesterladen zehn Minuten vom Hafen. Ab 1. Februar 2027 ist sein Laden im Centro Comercial Carabela auch unser Buchungsburo in Lloret.",
    coastrentCta: "Coast Rent ansehen",
    reviewTitle: "Ihre Meinung ist uns wichtig",
    reviewDesc: "Wenn Sie das Erlebnis genossen haben, wurden wir uns freuen, wenn Sie Ihre Bewertung auf Google teilen.",
    reviewButton: "Google-Bewertung hinterlassen",
    discountTitle: "10% Rabatt auf Ihre nachste Buchung",
    discountDesc: "Ein exklusives Geschenk fur Sie",
    discountFooter: "Geben Sie diesen Code bei Ihrer nachsten Buchung auf unserer Website ein.",
    bookAgain: "Erneut buchen",
    seeYouSoon: "Wir hoffen, Sie bald wieder an der Costa Brava zu sehen.",
    colBoat: "Boot", colDate: "Datum", colSchedule: "Zeitplan", colDuration: "Dauer",
    colPeople: "Personen", colBase: "Nettobetrag (ohne MwSt)", colVat: "MwSt (21%)", colTotal: "Gesamt (inkl. MwSt)",
    colHour: "Stunde", colHours: "Stunden",
    phone: "Telefon",
    emergencyCall: "Im Notfall rufen Sie uns an",
    cancelTitle: "Kostenlose Terminänderung bis 7 Tage vor Abfahrt (je nach Verfügbarkeit). Wenn wir wegen schlechten Wetters absagen: neuer Termin, Gutschein für 12 Monate oder volle Rückerstattung, nach Ihrer Wahl. Mit der Schlechtwetter-Garantie können Sie zusätzlich mit Rückerstattung stornieren, wenn die AEMET-Vorhersage vom Vortag eine Küstenwarnung oder 15 Knoten oder mehr zeigt.",
  },
  nl: {
    bookingConfirmed: "Boeking bevestigd",
    greeting: "Uw boeking is bevestigd. Hier zijn de details:",
    bookingDetails: "Uw boekingsdetails",
    meetingPoint: "Ontmoetingspunt",
    meetingPointDesc: "Haven van Blanes, Costa Brava, Girona",
    arriveEarly: "Kom <strong>15 minuten voor</strong> vertrek.",
    contact: "Contact",
    thanks: "Bedankt voor uw vertrouwen. Tot ziens in de haven.",
    reminderTitle: "Herinnering: uw boeking is morgen",
    reminderSubtitle: "Herinnering: uw boothuur is <strong>morgen</strong>.",
    tipsTitle: "Tips voor uw ervaring",
    tips: ["Neem zonnebrandcreme en een zonnebril mee", "Draag comfortabele kleding en schoenen die nat mogen worden", "Neem een handdoek en extra kleding mee", "Eten en drinken zijn aan boord toegestaan", "Controleer de weersvoorspelling voor vertrek"],
    emergency: "Noodnummer",
    parking: "Parkeren",
    parkingDesc: "Er is parkeergelegenheid bij de haven van Blanes. In het hoogseizoen raden wij aan vroeg aan te komen.",
    seeYouTomorrow: "We kijken ernaar uit u morgen te zien.",
    thankYouTitle: "Bedankt voor het varen met ons",
    thankYouIntro: "We hopen dat u heeft genoten van uw tijd aan boord",
    thankYouPreheader: "Een Google-review helpt ons enorm — en er wacht een cadeautje binnen",
    activitiesTitle: "En de rest van je verblijf?",
    activitiesIntro: "Parasailing, buggy's of wakeboarden op tien minuten van de haven. Te boeken via Activitatum, het activiteitenbureau waarmee we samenwerken.",
    activitiesCta: "Bekijk activiteiten",
    coastrentTitle: "En op het land?",
    coastrentIntro: "Scooter, fiets of sup in Lloret de Mar met Coast Rent, onze zusterwinkel op tien minuten van de haven. Vanaf 1 februari 2027 is hun winkel in het Centro Comercial Carabela ook ons boekingskantoor in Lloret.",
    coastrentCta: "Bekijk Coast Rent",
    reviewTitle: "Uw mening is belangrijk voor ons",
    reviewDesc: "Als u de ervaring heeft genoten, zouden we het fijn vinden als u een review op Google achterlaat.",
    reviewButton: "Google-review achterlaten",
    discountTitle: "10% korting op uw volgende boeking",
    discountDesc: "Een exclusief cadeau voor u",
    discountFooter: "Voer deze code in bij uw volgende boeking op onze website.",
    bookAgain: "Opnieuw boeken",
    seeYouSoon: "We hopen u snel weer te zien aan de Costa Brava.",
    colBoat: "Boot", colDate: "Datum", colSchedule: "Tijdschema", colDuration: "Duur",
    colPeople: "Personen", colBase: "Subtotaal (excl. btw)", colVat: "btw (21%)", colTotal: "Totaal (incl. btw)",
    colHour: "uur", colHours: "uur",
    phone: "Telefoon",
    emergencyCall: "In geval van een incident, bel ons op",
    cancelTitle: "Gratis datumwijziging tot 7 dagen voor vertrek (afhankelijk van beschikbaarheid). Als wij afzeggen wegens slecht weer: nieuwe datum, tegoedbon van 12 maanden of volledige terugbetaling, naar keuze. Met de Slechtweergarantie kunt u ook annuleren met terugbetaling als de AEMET-voorspelling van de dag ervoor een kustwaarschuwing of 15 knopen of meer aangeeft.",
  },
  it: {
    bookingConfirmed: "Prenotazione confermata",
    greeting: "La sua prenotazione e stata confermata. Ecco i dettagli:",
    bookingDetails: "Dettagli della sua prenotazione",
    meetingPoint: "Punto di incontro",
    meetingPointDesc: "Porto di Blanes, Costa Brava, Girona",
    arriveEarly: "Si presenti <strong>15 minuti prima</strong> della partenza.",
    contact: "Contatto",
    thanks: "Grazie per la sua fiducia. A presto in porto.",
    reminderTitle: "Promemoria: la sua prenotazione e domani",
    reminderSubtitle: "Promemoria: il noleggio barca e <strong>domani</strong>.",
    tipsTitle: "Consigli per la sua esperienza",
    tips: ["Portare crema solare e occhiali da sole", "Indossare abiti comodi e scarpe che possono bagnarsi", "Portare un asciugamano e vestiti di ricambio", "E possibile portare cibo e bevande a bordo", "Controllare le previsioni meteo prima di partire"],
    emergency: "Numero di emergenza",
    parking: "Parcheggio",
    parkingDesc: "Parcheggio disponibile vicino al porto di Blanes. In alta stagione si consiglia di arrivare presto.",
    seeYouTomorrow: "Non vediamo l'ora di vederla domani.",
    thankYouTitle: "Grazie per aver navigato con noi",
    thankYouIntro: "Speriamo che abbia apprezzato la sua esperienza a bordo",
    thankYouPreheader: "Una recensione su Google ci aiuta tantissimo — e dentro c'è un piccolo regalo",
    activitiesTitle: "E il resto del soggiorno?",
    activitiesIntro: "Parasailing, buggy o wakeboard a dieci minuti dal porto. Si prenotano su Activitatum, l'agenzia di attivita con cui lavoriamo.",
    activitiesCta: "Vedi le attivita",
    coastrentTitle: "E a terra?",
    coastrentIntro: "Scooter, bici o paddle surf a Lloret de Mar con Coast Rent, il negozio gemello a dieci minuti dal porto. Dal 1 febbraio 2027 il suo negozio nel Centro Comercial Carabela e anche il nostro ufficio prenotazioni a Lloret.",
    coastrentCta: "Vedi Coast Rent",
    reviewTitle: "La sua opinione e importante per noi",
    reviewDesc: "Se ha apprezzato l'esperienza, ci farebbe piacere se condividesse la sua recensione su Google.",
    reviewButton: "Lascia una recensione su Google",
    discountTitle: "10% di sconto sulla prossima prenotazione",
    discountDesc: "Un regalo esclusivo per lei",
    discountFooter: "Inserisca questo codice alla prossima prenotazione sul nostro sito.",
    bookAgain: "Prenota di nuovo",
    seeYouSoon: "Speriamo di rivederla presto in Costa Brava.",
    colBoat: "Barca", colDate: "Data", colSchedule: "Orario", colDuration: "Durata",
    colPeople: "Persone", colBase: "Imponibile (IVA esclusa)", colVat: "IVA (21%)", colTotal: "Totale (IVA inclusa)",
    colHour: "ora", colHours: "ore",
    phone: "Telefono",
    emergencyCall: "In caso di incidente, chiamateci al",
    cancelTitle: "Cambio data gratuito fino a 7 giorni prima della partenza (salvo disponibilità). Se annulliamo per maltempo: nuova data, buono valido 12 mesi o rimborso integrale, a scelta. Con la Garanzia maltempo può anche annullare con rimborso se la previsione AEMET del giorno prima indica un'allerta costiera o 15 nodi o più.",
  },
  ru: {
    bookingConfirmed: "Bronirovanie podtverzhdeno",
    greeting: "Vashe bronirovanie podtverzhdeno. Vot podrobnosti:",
    bookingDetails: "Detali vashego bronirovaniya",
    meetingPoint: "Mesto vstrechi",
    meetingPointDesc: "Port Blanesa, Kosta-Brava, Zhirona",
    arriveEarly: "Pozhaluysta, pribudte <strong>za 15 minut</strong> do otplytiya.",
    contact: "Kontakty",
    thanks: "Spasibo za doverie. Do vstrechi v portu.",
    reminderTitle: "Napominanie: vashe bronirovanie zavtra",
    reminderSubtitle: "Napominanie: vasha arenda lodki <strong>zavtra</strong>.",
    tipsTitle: "Sovety dlya vashego otdykha",
    tips: ["Vozmite solntsezashchitny krem i ochki", "Odente udobnuyu odezhdu i obuv, kotoraya mozhet namoknut", "Vozmite polotentse i smenu odezhdy", "Na bort mozhno brat edu i napitki", "Proverte prognoz pogody pered vyezdom"],
    emergency: "Nomer ekstrennoy svyazi",
    parking: "Parkovka",
    parkingDesc: "Parkovka dostupna ryadom s portom Blanesa. V vysokiy sezon rekomenduem priezhat zaranee.",
    seeYouTomorrow: "S neterpeniyem zhdem vstrechi zavtra.",
    thankYouTitle: "Spasibo, chto puteshestvovali s nami",
    thankYouIntro: "Nadeemsya, vam ponravilos na bortu",
    thankYouPreheader: "Otzyv na Google ochen nam pomogaet — i vnutri vas zhdyot nebolshoy podarok",
    activitiesTitle: "А остальные дни?",
    activitiesIntro: "Парасейлинг, багги или вейкборд в десяти минутах от порта. Бронирование через Activitatum, агентство, с которым мы работаем.",
    activitiesCta: "Смотреть активности",
    coastrentTitle: "А на суше?",
    coastrentIntro: "Скутер, велосипед или сапборд в Льорет-де-Мар с Coast Rent, нашим дочерним магазином в десяти минутах от порта. С 1 февраля 2027 года его магазин в торговом центре Carabela также является нашим офисом бронирования в Льорете.",
    coastrentCta: "Смотреть Coast Rent",
    reviewTitle: "Vashe mnenie vazhno dlya nas",
    reviewDesc: "Yesli vam ponravilos, my budem rady otzuvu na Google.",
    reviewButton: "Ostavit otzuv v Google",
    discountTitle: "Skidka 10% na sleduyushchee bronirovanie",
    discountDesc: "Eksklyuzivnyy podarok dlya vas",
    discountFooter: "Vvedite etot kod pri sleduyushchem bronirovanii na nashem sayte.",
    bookAgain: "Zabronirovat snova",
    seeYouSoon: "Nadeemsya snova uvidet vas na Kosta-Brave.",
    colBoat: "Lodka", colDate: "Data", colSchedule: "Raspisanie", colDuration: "Dlitelnost",
    colPeople: "Chelovek", colBase: "Summa bez NDS", colVat: "NDS (21%)", colTotal: "Itogo (vklyuchaya NDS)",
    colHour: "chas", colHours: "chasov",
    phone: "Телефон",
    emergencyCall: "В случае инцидента позвоните нам по номеру",
    cancelTitle: "Бесплатный перенос даты не позднее чем за 7 дней до выхода (при наличии свободных дат). Если мы отменяем выход из-за плохой погоды: новая дата, сертификат на 12 месяцев или полный возврат денег, на ваш выбор. С гарантией на случай плохой погоды вы также можете отменить с возвратом, если прогноз AEMET накануне показывает штормовое предупреждение или ветер от 15 узлов.",
  },
  ca: {
    bookingConfirmed: "Reserva confirmada",
    greeting: "La teva reserva ha estat confirmada. Aquí tens els detalls:",
    bookingDetails: "Detalls de la teva reserva",
    meetingPoint: "Punt de trobada",
    meetingPointDesc: "Port de Blanes, Costa Brava, Girona",
    arriveEarly: "Presenta't <strong>15 minuts abans</strong> de l'hora de sortida.",
    contact: "Contacte",
    thanks: "Gràcies per confiar en nosaltres. Ens veiem al port.",
    reminderTitle: "Recordatori: la teva reserva és demà",
    reminderSubtitle: "Et recordem que el teu lloguer de vaixell és <strong>demà</strong>. Aquí tens els detalls:",
    tipsTitle: "Consells per a la teva experiència",
    tips: ["Porta protecció solar i ulleres de sol", "Vesteix-te amb roba còmoda i calçat que es pugui mullar", "Porta una tovallola i roba de recanvi", "Pots portar menjar i begudes a bord", "Consulta la previsió meteorològica abans de sortir"],
    emergency: "Número d'emergència",
    parking: "Aparcament",
    parkingDesc: "Hi ha aparcament disponible a prop del port de Blanes. En temporada alta, recomanem arribar amb temps per trobar plaça.",
    seeYouTomorrow: "Estem desitjant veure't demà. Si tens cap pregunta, no dubtis a contactar-nos.",
    thankYouTitle: "Gràcies per navegar amb nosaltres",
    thankYouIntro: "Esperem que hagis gaudit de la teva experiència a bord",
    thankYouPreheader: "La teva ressenya a Google ens fa créixer — i tens un detall a dins",
    activitiesTitle: "I la resta de dies?",
    activitiesIntro: "Parasailing, buggies o wakeboard a deu minuts del port. Els reserva Activitatum, l'agència d'activitats amb qui treballem.",
    activitiesCta: "Veure activitats",
    coastrentTitle: "I a terra?",
    coastrentIntro: "Scooter, bici o paddle surf a Lloret de Mar amb Coast Rent, la botiga germana a deu minuts del port. Des de l'1 de febrer de 2027, el seu local del Centro Comercial Carabela és també la nostra oficina de reserves a Lloret.",
    coastrentCta: "Veure Coast Rent",
    reviewTitle: "La teva opinió ens importa",
    reviewDesc: "Si vas gaudir de l'experiència, ens encantaria que compartissis la teva opinió a Google.",
    reviewButton: "Deixar una ressenya a Google",
    discountTitle: "10% de descompte a la teva propera reserva",
    discountDesc: "Regal exclusiu per a tu",
    discountFooter: "Introdueix aquest codi en fer la teva propera reserva al nostre web.",
    bookAgain: "Reservar de nou",
    seeYouSoon: "Esperem tornar a veure't aviat a la Costa Brava.",
    colBoat: "Vaixell", colDate: "Data", colSchedule: "Horari", colDuration: "Durada",
    colPeople: "Persones", colBase: "Base imposable (sense IVA)", colVat: "IVA (21%)", colTotal: "Total (IVA inclòs)",
    colHour: "hora", colHours: "hores",
    phone: "Telèfon",
    emergencyCall: "En cas d'incidència, truca'ns al",
    cancelTitle: "Canvi de data gratuït fins a 7 dies abans (subjecte a disponibilitat). Si suspenem per mal temps: nova data, val de 12 mesos o devolució íntegra, a la teva elecció. Amb la Garantia de mal temps també pots cancel·lar amb devolució si la vigília AEMET preveu avís costaner o 15 nusos o més.",
    cancelLink: "Cancel·lar la meva reserva",
  },
};

function getEmailStrings(language?: string | null): EmailStrings {
  const lang = (language || "es") as EmailLang;
  return EMAIL_STRINGS[lang] || EMAIL_STRINGS.es;
}

// Lazy initialization of the mail transport.
let initialized = false;

/** Kept the SendGrid-era name so the 17 call sites read unchanged. */
function initSendGrid(): boolean {
  if (initialized) return true;
  // Resend only: feeding a leftover SendGrid key to the Resend API would fail
  // every send with a confusing 401 instead of skipping cleanly.
  const key = process.env.RESEND_API_KEY;
  if (key) {
    sgMail.setApiKey(key);
    initialized = true;
  }
  return initialized;
}

function getFromEmail(): string {
  // The sending domain has no MX record, so this address only ever sends;
  // every template sets an explicit replyTo to a mailbox that is actually read.
  return (
    process.env.MAIL_FROM_EMAIL ||
    process.env.SENDGRID_FROM_EMAIL ||
    "info@costabravarentaboat.com"
  );
}

interface EmailResult {
  success: boolean;
  error?: string;
}

// Booking data enriched with boat info and extras for email templates
interface BookingEmailData {
  booking: Booking;
  boat: Boat;
  extras: BookingExtra[];
}

// ===== HTML EMAIL TEMPLATE HELPERS =====

/**
 * Kept as a thin adapter so the 16 existing call sites read unchanged; the
 * shell itself lives in emailDesign.ts. The old one shipped an SVG logo (which
 * Gmail and Outlook drop) and white text over a linear-gradient (which Outlook
 * renders as white on white), so both bugs are fixed for every template at once.
 */
function emailWrapper(content: string, preheader?: string, lang?: string): string {
  return wrapper(content, { preheader, lang });
}

/**
 * Locale-aware and pinned to Madrid: without a timeZone the server's own zone
 * decides, so a UTC process could print the day before for anything scheduled
 * in the evening.
 */
function formatDate(date: Date, language?: string | null): string {
  const locale = language ? `${language}-${language.toUpperCase()}` : "es-ES";
  return date.toLocaleDateString(locale, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "Europe/Madrid",
  });
}

function formatTime(date: Date): string {
  return date.toLocaleTimeString("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Europe/Madrid",
  });
}

function bookingDetailsTable(data: BookingEmailData, strings: EmailStrings): string {
  const { booking, boat, extras } = data;

  const extrasHtml = extras.length > 0
    ? extras.map(e => `<tr>
        <td style="padding:8px 12px; color:#475569; font-size:14px; border-bottom:1px solid #f1f5f9;">Extra: ${e.extraName}</td>
        <td style="padding:8px 12px; color:#475569; font-size:14px; border-bottom:1px solid #f1f5f9; text-align:right;">${parseFloat(e.extraPrice).toFixed(2)} EUR</td>
      </tr>`).join("")
    : "";

  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8fafc; border-radius:8px; overflow:hidden; margin:16px 0;">
    <tr>
      <td style="padding:10px 12px; color:#1e3a5f; font-size:14px; font-weight:600; border-bottom:1px solid #e2e8f0; background-color:#eff6ff;">${strings.colBoat}</td>
      <td style="padding:10px 12px; color:#1e3a5f; font-size:14px; font-weight:600; border-bottom:1px solid #e2e8f0; background-color:#eff6ff; text-align:right;">${boat.name}</td>
    </tr>
    <tr>
      <td style="padding:8px 12px; color:#475569; font-size:14px; border-bottom:1px solid #f1f5f9;">${strings.colDate}</td>
      <td style="padding:8px 12px; color:#475569; font-size:14px; border-bottom:1px solid #f1f5f9; text-align:right;">${formatDate(booking.startTime)}</td>
    </tr>
    <tr>
      <td style="padding:8px 12px; color:#475569; font-size:14px; border-bottom:1px solid #f1f5f9;">${strings.colSchedule}</td>
      <td style="padding:8px 12px; color:#475569; font-size:14px; border-bottom:1px solid #f1f5f9; text-align:right;">${formatTime(booking.startTime)} - ${formatTime(booking.endTime)}</td>
    </tr>
    <tr>
      <td style="padding:8px 12px; color:#475569; font-size:14px; border-bottom:1px solid #f1f5f9;">${strings.colDuration}</td>
      <td style="padding:8px 12px; color:#475569; font-size:14px; border-bottom:1px solid #f1f5f9; text-align:right;">${booking.totalHours} ${booking.totalHours > 1 ? strings.colHours : strings.colHour}</td>
    </tr>
    <tr>
      <td style="padding:8px 12px; color:#475569; font-size:14px; border-bottom:1px solid #f1f5f9;">${strings.colPeople}</td>
      <td style="padding:8px 12px; color:#475569; font-size:14px; border-bottom:1px solid #f1f5f9; text-align:right;">${booking.numberOfPeople}</td>
    </tr>
    ${extrasHtml}
    <tr>
      <td style="padding:8px 12px; color:#475569; font-size:13px; border-bottom:1px solid #f1f5f9;">${strings.colBase}</td>
      <td style="padding:8px 12px; color:#475569; font-size:13px; border-bottom:1px solid #f1f5f9; text-align:right;">${(parseFloat(booking.totalAmount) / 1.21).toFixed(2)} EUR</td>
    </tr>
    <tr>
      <td style="padding:8px 12px; color:#475569; font-size:13px; border-bottom:1px solid #e2e8f0;">${strings.colVat}</td>
      <td style="padding:8px 12px; color:#475569; font-size:13px; border-bottom:1px solid #e2e8f0; text-align:right;">${(parseFloat(booking.totalAmount) - parseFloat(booking.totalAmount) / 1.21).toFixed(2)} EUR</td>
    </tr>
    <tr>
      <td style="padding:10px 12px; color:#1e3a5f; font-size:15px; font-weight:700; border-top:2px solid #2563eb;">${strings.colTotal}</td>
      <td style="padding:10px 12px; color:#1e3a5f; font-size:15px; font-weight:700; border-top:2px solid #2563eb; text-align:right;">${parseFloat(booking.totalAmount).toFixed(2)} EUR</td>
    </tr>
  </table>`;
}

/**
 * Cross-sell block towards Activitatum (sister activity agency). Links to the
 * Blanes collection rather than to single activities: the email does not have
 * the translated activity names, and one good link beats three vague ones.
 */
function activitiesBlock(strings: EmailStrings, lang: string, surface: ActivitatumSurface): string {
  if (!strings.activitiesTitle || !strings.activitiesIntro) return "";
  const url = activitatumTopicUrl("blanes", lang, surface);
  return `
    <div style="background-color:#f8fafc; border-radius:8px; padding:18px; margin:20px 0;">
      <p style="margin:0 0 6px; color:#1e3a5f; font-size:15px; font-weight:600;">${strings.activitiesTitle}</p>
      <p style="margin:0 0 12px; color:#475569; font-size:14px; line-height:1.5;">${strings.activitiesIntro}</p>
      <a href="${url}" target="_blank" style="color:#2563eb; font-size:14px; font-weight:600; text-decoration:underline;">${strings.activitiesCta || "activitatum.com"}</a>
    </div>`;
}

/**
 * Bloque gemelo hacia Coast Rent (tierra: scooter, bici, paddle; misma propiedad, a 10 min del
 * puerto). Enlaza a su home en el idioma del cliente; campaña "email" para que GA4 lo separe
 * del puente y del post-reserva. Sin precios: son suyos y cambian.
 */
function coastrentBlock(strings: EmailStrings, lang: string): string {
  if (!strings.coastrentTitle || !strings.coastrentIntro) return "";
  const url = coastrentUrl("home", lang, "email");
  return `
    <div style="background-color:#f8fafc; border-radius:8px; padding:18px; margin:20px 0;">
      <p style="margin:0 0 6px; color:#1e3a5f; font-size:15px; font-weight:600;">${strings.coastrentTitle}</p>
      <p style="margin:0 0 12px; color:#475569; font-size:14px; line-height:1.5;">${strings.coastrentIntro}</p>
      <a href="${url}" target="_blank" style="color:#2563eb; font-size:14px; font-weight:600; text-decoration:underline;">${strings.coastrentCta || "coastrent.es"}</a>
    </div>`;
}

// ===== EMAIL SENDING FUNCTIONS =====

/**
 * Send booking confirmation email after a booking is confirmed.
 */
export async function sendBookingConfirmation(data: BookingEmailData): Promise<EmailResult> {
  if (!initSendGrid()) {
    logger.info("SendGrid not configured, skipping booking confirmation email");
    return { success: false, error: "SendGrid not configured" };
  }

  const { booking } = data;

  if (!booking.customerEmail) {
    return { success: false, error: "No customer email address" };
  }

  const strings = getEmailStrings(booking.language);

  const content = `
    <h2 style="margin:0 0 8px; color:#1e3a5f; font-size:20px;">${strings.bookingConfirmed}</h2>
    <p style="margin:0 0 20px; color:#475569; font-size:15px; line-height:1.6;">
      ${booking.customerName},<br>
      ${strings.greeting}
    </p>

    ${bookingDetailsTable(data, strings)}

    <div style="background-color:#eff6ff; border-left:4px solid #2563eb; border-radius:4px; padding:16px; margin:20px 0;">
      <p style="margin:0 0 6px; color:#1e3a5f; font-size:14px; font-weight:600;">${strings.meetingPoint}</p>
      <p style="margin:0; color:#475569; font-size:14px;">${strings.meetingPointDesc}</p>
      <p style="margin:8px 0 0; color:#475569; font-size:13px;">${strings.arriveEarly}</p>
    </div>

    <div style="background-color:#f0fdf4; border-left:4px solid #22c55e; border-radius:4px; padding:16px; margin:20px 0;">
      <p style="margin:0 0 6px; color:#166534; font-size:14px; font-weight:600;">${strings.contact}</p>
      <p style="margin:0; color:#475569; font-size:14px;">${strings.phone}: <a href="tel:+34611500372" style="color:#2563eb;">+34 611 500 372</a></p>
      <p style="margin:4px 0 0; color:#475569; font-size:14px;">Email: <a href="mailto:info@costabravarentaboat.com" style="color:#2563eb;">info@costabravarentaboat.com</a></p>
    </div>

    ${activitiesBlock(strings, booking.language || "es", "booking-confirmation")}
    ${coastrentBlock(strings, booking.language || "es")}

    <p style="margin:20px 0 0; color:#475569; font-size:14px; line-height:1.5;">
      ${strings.thanks}
    </p>
  `;

  const appUrl = process.env.APP_URL || "https://www.costabravarentaboat.com";
  const cancelUrl = booking.cancelationToken
    ? `${appUrl}/cancel/${booking.cancelationToken}`
    : null;

  const cancelBlock = cancelUrl ? `
    <div style="margin-top:24px; padding:16px; background-color:#f8fafc; border-radius:8px; border:1px solid #e2e8f0; text-align:center;">
      <p style="margin:0 0 8px; color:#64748b; font-size:13px;">${strings.cancelTitle || "Cambio de fecha gratis hasta 7 días antes. Si suspendemos por mal tiempo: nueva fecha, bono o devolución."}</p>
      <a href="${cancelUrl}" style="color:#dc2626; font-size:13px; text-decoration:underline;">${strings.cancelLink || "Cancelar mi reserva"}</a>
    </div>
  ` : "";

  try {
    await sendgridBreaker.call(() => sgMail.send({
      to: booking.customerEmail!,
      from: { email: getFromEmail(), name: "Iván — Costa Brava Rent a Boat" },
      replyTo: { email: "info@costabravarentaboat.com", name: "Costa Brava Rent a Boat" },
      subject: `${strings.bookingConfirmed} - ${data.boat.name} - ${formatDate(booking.startTime)}`,
      html: emailWrapper(content + cancelBlock),
    }));

    logger.info("Booking confirmation sent", { to: booking.customerEmail, bookingId: booking.id });
    return { success: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    logger.error(`[Email] Error sending booking confirmation to ${booking.customerEmail}`, { error: message });
    return { success: false, error: message };
  }
}

/**
 * Send booking reminder email 24h before the rental.
 */
export async function sendBookingReminder(data: BookingEmailData): Promise<EmailResult> {
  if (!initSendGrid()) {
    logger.info("SendGrid not configured, skipping booking reminder email");
    return { success: false, error: "SendGrid not configured" };
  }

  const { booking } = data;

  if (!booking.customerEmail) {
    return { success: false, error: "No customer email address" };
  }

  const strings = getEmailStrings(booking.language);

  const content = `
    <h2 style="margin:0 0 8px; color:#1e3a5f; font-size:20px;">${strings.reminderTitle}</h2>
    <p style="margin:0 0 20px; color:#475569; font-size:15px; line-height:1.6;">
      ${booking.customerName},<br>
      ${strings.reminderSubtitle}
    </p>

    ${bookingDetailsTable(data, strings)}

    <div style="background-color:#eff6ff; border-left:4px solid #2563eb; border-radius:4px; padding:16px; margin:20px 0;">
      <p style="margin:0 0 6px; color:#1e3a5f; font-size:14px; font-weight:600;">${strings.meetingPoint}</p>
      <p style="margin:0; color:#475569; font-size:14px;">${strings.meetingPointDesc}</p>
      <p style="margin:8px 0 0; color:#475569; font-size:13px;">${strings.arriveEarly}</p>
    </div>

    <div style="background-color:#fefce8; border-left:4px solid #eab308; border-radius:4px; padding:16px; margin:20px 0;">
      <p style="margin:0 0 8px; color:#854d0e; font-size:14px; font-weight:600;">${strings.tipsTitle}</p>
      <ul style="margin:0; padding:0 0 0 18px; color:#475569; font-size:14px; line-height:1.8;">
        ${strings.tips.map(tip => `<li>${tip}</li>`).join("")}
      </ul>
    </div>

    <div style="background-color:#fef2f2; border-left:4px solid #ef4444; border-radius:4px; padding:16px; margin:20px 0;">
      <p style="margin:0 0 6px; color:#991b1b; font-size:14px; font-weight:600;">${strings.emergency}</p>
      <p style="margin:0; color:#475569; font-size:14px;">${strings.emergencyCall}: <a href="tel:+34611500372" style="color:#2563eb; font-weight:600;">+34 611 500 372</a></p>
    </div>

    <div style="background-color:#f0fdf4; border-left:4px solid #22c55e; border-radius:4px; padding:16px; margin:20px 0;">
      <p style="margin:0 0 6px; color:#166534; font-size:14px; font-weight:600;">${strings.parking}</p>
      <p style="margin:0; color:#475569; font-size:14px;">${strings.parkingDesc}</p>
    </div>

    <p style="margin:20px 0 0; color:#475569; font-size:14px; line-height:1.5;">
      ${strings.seeYouTomorrow}
    </p>
  `;

  try {
    await sendgridBreaker.call(() => sgMail.send({
      to: booking.customerEmail!,
      from: { email: getFromEmail(), name: "Iván — Costa Brava Rent a Boat" },
      replyTo: { email: "info@costabravarentaboat.com", name: "Costa Brava Rent a Boat" },
      subject: `${strings.reminderTitle} - ${data.boat.name}`,
      html: emailWrapper(content),
    }));

    logger.info("Booking reminder sent", { to: booking.customerEmail, bookingId: booking.id });
    return { success: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    logger.error(`[Email] Error sending booking reminder to ${booking.customerEmail}`, { error: message });
    return { success: false, error: message };
  }
}

/**
 * Send thank-you email 24h after the rental with Google Review link and discount code.
 * @param discountCode - The actual discount code stored in the database
 */
export async function sendThankYouEmail(data: BookingEmailData, discountCode: string): Promise<EmailResult> {
  if (!initSendGrid()) {
    logger.info("SendGrid not configured, skipping thank-you email");
    return { success: false, error: "SendGrid not configured" };
  }

  const { booking } = data;

  if (!booking.customerEmail) {
    return { success: false, error: "No customer email address" };
  }

  const strings = getEmailStrings(booking.language);
  const googleReviewUrl = GOOGLE_REVIEW_URL;

  const content = `
    <h2 style="margin:0 0 8px; color:#1e3a5f; font-size:20px;">${strings.thankYouTitle}</h2>
    <p style="margin:0 0 20px; color:#475569; font-size:15px; line-height:1.6;">
      ${booking.customerName},<br>
      ${strings.thankYouIntro} <strong>${data.boat.name}</strong>.
    </p>

    <!-- Google Review CTA (primary) -->
    <div style="background-color:#eff6ff; border-radius:8px; padding:24px; margin:20px 0; text-align:center;">
      <p style="margin:0 0 8px; color:#1e3a5f; font-size:16px; font-weight:600;">${strings.reviewTitle}</p>
      <p style="margin:0 0 16px; color:#475569; font-size:14px; line-height:1.5;">
        ${strings.reviewDesc}
      </p>
      <a href="${googleReviewUrl}" target="_blank" style="display:inline-block; background-color:#2563eb; color:#ffffff; text-decoration:none; padding:14px 32px; border-radius:6px; font-size:16px; font-weight:700;">${strings.reviewButton}</a>
    </div>

    <!-- Social sharing -->
    <div style="text-align:center; margin:0 0 20px; padding:12px; background-color:#fafafa; border-radius:6px;">
      <p style="margin:0 0 8px; color:#64748b; font-size:12px; text-transform:uppercase; letter-spacing:1px;">Share your experience</p>
      <a href="https://www.facebook.com/sharer/sharer.php?u=https://www.costabravarentaboat.com" target="_blank" style="display:inline-block; margin:0 4px; padding:8px 14px; background-color:#1877f2; color:#fff; border-radius:4px; font-size:12px; font-weight:600; text-decoration:none;">Facebook</a>
      <a href="https://www.instagram.com/costabravarentaboat/" target="_blank" style="display:inline-block; margin:0 4px; padding:8px 14px; background:linear-gradient(45deg,#f09433,#e6683c,#dc2743,#cc2366,#bc1888); color:#fff; border-radius:4px; font-size:12px; font-weight:600; text-decoration:none;">Instagram</a>
    </div>

    ${activitiesBlock(strings, booking.language || "es", "thankyou-email")}
    ${coastrentBlock(strings, booking.language || "es")}

    <!-- Discount Code -->
    <div style="background: linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%); border-radius:8px; padding:24px; margin:20px 0; text-align:center;">
      <p style="margin:0 0 4px; color:#93c5fd; font-size:13px; text-transform:uppercase; letter-spacing:1px;">${strings.discountDesc}</p>
      <p style="margin:0 0 12px; color:#ffffff; font-size:18px; font-weight:700;">${strings.discountTitle}</p>
      <div style="background-color:rgba(255,255,255,0.15); border:2px dashed rgba(255,255,255,0.4); border-radius:6px; padding:12px; display:inline-block;">
        <span style="color:#ffffff; font-size:20px; font-weight:700; letter-spacing:2px;">${discountCode}</span>
      </div>
      <p style="margin:12px 0 0; color:#bfdbfe; font-size:12px;">${strings.discountFooter}</p>
    </div>

    <div style="text-align:center; margin:24px 0;">
      <a href="https://www.costabravarentaboat.com" target="_blank" style="display:inline-block; background-color:#2563eb; color:#ffffff; text-decoration:none; padding:12px 28px; border-radius:6px; font-size:15px; font-weight:600;">${strings.bookAgain}</a>
    </div>

    <p style="margin:20px 0 0; color:#475569; font-size:14px; line-height:1.5; text-align:center;">
      ${strings.seeYouSoon}
    </p>
  `;

  try {
    await sendgridBreaker.call(() => sgMail.send({
      to: booking.customerEmail!,
      from: { email: getFromEmail(), name: "Iván — Costa Brava Rent a Boat" },
      replyTo: { email: "info@costabravarentaboat.com", name: "Costa Brava Rent a Boat" },
      subject: `${strings.thankYouTitle}, ${booking.customerName}!`,
      html: emailWrapper(content, strings.thankYouPreheader),
    }));

    logger.info("Thank-you email sent", { to: booking.customerEmail, bookingId: booking.id, discountCode });
    return { success: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    logger.error(`[Email] Error sending thank-you email to ${booking.customerEmail}`, { error: message });
    return { success: false, error: message };
  }
}

/**
 * Send pre-season promotional email with a discount code.
 */
export async function sendPreSeasonEmail(
  customerEmail: string,
  customerName: string,
  discountCode: string
): Promise<EmailResult> {
  if (!initSendGrid()) {
    logger.info("SendGrid not configured, skipping pre-season email");
    return { success: false, error: "SendGrid not configured" };
  }

  const content = `
    <h2 style="margin:0 0 8px; color:#1e3a5f; font-size:20px;">La temporada empieza en abril</h2>
    <p style="margin:0 0 20px; color:#475569; font-size:15px; line-height:1.6;">
      Hola ${customerName},<br>
      La Costa Brava te espera. La nueva temporada de alquiler de barcos comienza en abril
      y queremos que seas de los primeros en disfrutarla.
    </p>

    <div style="background-color:#eff6ff; border-radius:8px; padding:24px; margin:20px 0; text-align:center;">
      <p style="margin:0 0 12px; color:#1e3a5f; font-size:16px; font-weight:600;">Reserva con descuento exclusivo</p>
      <p style="margin:0 0 16px; color:#475569; font-size:14px; line-height:1.5;">
        Como cliente habitual, tienes un <strong>10% de descuento</strong> en tu próxima reserva.
      </p>
      <div style="background: linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%); border-radius:6px; padding:16px; display:inline-block;">
        <span style="color:#ffffff; font-size:20px; font-weight:700; letter-spacing:2px;">${discountCode}</span>
      </div>
    </div>

    <div style="text-align:center; margin:24px 0;">
      <a href="https://www.costabravarentaboat.com" target="_blank" style="display:inline-block; background-color:#2563eb; color:#ffffff; text-decoration:none; padding:14px 32px; border-radius:6px; font-size:16px; font-weight:600;">Reservar ahora</a>
    </div>

    <p style="margin:20px 0 0; color:#475569; font-size:14px; line-height:1.5; text-align:center;">
      No pierdas la oportunidad de vivir una experiencia unica en el Mediterraneo.
    </p>
  `;

  try {
    await sendgridBreaker.call(() => sgMail.send({
      to: customerEmail,
      from: { email: getFromEmail(), name: "Iván — Costa Brava Rent a Boat" },
      replyTo: { email: "info@costabravarentaboat.com", name: "Costa Brava Rent a Boat" },
      subject: "La temporada empieza pronto - 10% descuento para ti",
      html: emailWrapper(content),
    }));

    logger.info("Pre-season email sent", { to: customerEmail });
    return { success: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    logger.error(`[Email] Error sending pre-season email to ${customerEmail}`, { error: message });
    return { success: false, error: message };
  }
}

/**
 * Send welcome email after new SaaS tenant registration.
 */
export async function sendWelcomeEmail(
  email: string,
  firstName: string,
  companyName: string,
  trialEndsAt: Date
): Promise<EmailResult> {
  if (!initSendGrid()) {
    logger.info("SendGrid not configured, skipping welcome email");
    return { success: false, error: "SendGrid not configured" };
  }

  const trialEnd = trialEndsAt.toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" });
  const safeName = firstName?.trim() || "usuario";

  const content = `
    <h2 style="margin:0 0 8px; color:#1e3a5f; font-size:20px;">Bienvenido/a a Costa Brava Rent a Boat</h2>
    <p style="margin:0 0 20px; color:#475569; font-size:15px; line-height:1.6;">
      Hola ${safeName},<br>
      Tu cuenta para <strong>${companyName}</strong> ha sido creada correctamente. Empieza a gestionar tu flota desde el panel de administracion.
    </p>

    <div style="background-color:#eff6ff; border-left:4px solid #2563eb; border-radius:4px; padding:16px; margin:0 0 20px;">
      <p style="margin:0 0 6px; color:#1e3a5f; font-size:14px; font-weight:600;">Periodo de prueba gratuito</p>
      <p style="margin:0; color:#475569; font-size:14px; line-height:1.6;">
        Tienes acceso completo hasta el <strong>${trialEnd}</strong>. Sin tarjeta de credito requerida.
      </p>
    </div>

    <div style="text-align:center; margin:24px 0;">
      <a href="https://www.costabravarentaboat.com/crm" target="_blank" style="display:inline-block; background-color:#2563eb; color:#ffffff; text-decoration:none; padding:12px 28px; border-radius:6px; font-size:15px; font-weight:600;">Ir a mi panel</a>
    </div>

    <p style="margin:0; color:#64748b; font-size:13px; line-height:1.6;">
      Si tienes cualquier duda, respondenos a este email o contactanos por WhatsApp.
    </p>
  `;

  try {
    await sendgridBreaker.call(() => sgMail.send({
      to: email,
      from: { email: getFromEmail(), name: "Iván — Costa Brava Rent a Boat" },
      replyTo: { email: "info@costabravarentaboat.com", name: "Costa Brava Rent a Boat" },
      subject: `Bienvenido/a a Costa Brava Rent a Boat — Tu prueba gratuita ha comenzado`,
      html: emailWrapper(content),
    }));

    logger.info("Welcome email sent", { to: email });
    return { success: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    logger.error(`[Email] Error sending welcome email to ${email}`, { error: message });
    return { success: false, error: message };
  }
}

/**
 * Send password reset email for SaaS authentication.
 */
export async function sendPasswordResetEmail(
  email: string,
  customerName: string,
  resetUrl: string
): Promise<EmailResult> {
  if (!initSendGrid()) {
    logger.info("SendGrid not configured, skipping password reset email");
    return { success: false, error: "SendGrid not configured" };
  }

  const safeName = customerName?.trim() || "cliente";

  const content = `
    <h2 style="margin:0 0 8px; color:#1e3a5f; font-size:20px;">Restablecer contrasena</h2>
    <p style="margin:0 0 20px; color:#475569; font-size:15px; line-height:1.6;">
      Hola ${safeName},<br>
      Hemos recibido una solicitud para restablecer la contrasena de tu cuenta.
    </p>

    <div style="background-color:#eff6ff; border-left:4px solid #2563eb; border-radius:4px; padding:16px; margin:20px 0;">
      <p style="margin:0 0 10px; color:#1e3a5f; font-size:14px; font-weight:600;">Accion requerida</p>
      <p style="margin:0; color:#475569; font-size:14px; line-height:1.6;">
        Haz clic en el siguiente boton para crear una nueva contrasena.
        Este enlace caduca en <strong>1 hora</strong>.
      </p>
    </div>

    <div style="text-align:center; margin:24px 0;">
      <a href="${resetUrl}" target="_blank" style="display:inline-block; background-color:#2563eb; color:#ffffff; text-decoration:none; padding:12px 28px; border-radius:6px; font-size:15px; font-weight:600;">Restablecer contrasena</a>
    </div>

    <p style="margin:0; color:#64748b; font-size:13px; line-height:1.6;">
      Si no solicitaste este cambio, puedes ignorar este email. Tu contrasena actual seguira siendo valida.
    </p>
  `;

  try {
    await sendgridBreaker.call(() => sgMail.send({
      to: email,
      from: { email: getFromEmail(), name: "Iván — Costa Brava Rent a Boat" },
      replyTo: { email: "info@costabravarentaboat.com", name: "Costa Brava Rent a Boat" },
      subject: "Restablece tu contrasena",
      html: emailWrapper(content),
    }));

    logger.info("Password reset email sent", { to: email });
    return { success: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    logger.error(`[Email] Error sending password reset email to ${email}`, { error: message });
    return { success: false, error: message };
  }
}

// ===== NEWSLETTER EMAIL =====

interface NewsletterPost {
  title: string;
  excerpt: string;
  slug: string;
  featuredImage: string | null;
}

const NEWSLETTER_STRINGS: Record<string, {
  subject: string;
  greeting: string;
  intro: string;
  readMore: string;
  unsubscribe: string;
  bookNow: string;
}> = {
  es: {
    subject: "Novedades de Costa Brava Rent a Boat",
    greeting: "Hola",
    intro: "Estas son las últimas novedades de nuestro blog. Descubre consejos, destinos y todo lo que necesitas para tu próxima aventura en barco por la Costa Brava.",
    readMore: "Leer artículo",
    unsubscribe: "Cancelar suscripción",
    bookNow: "Reservar ahora",
  },
  en: {
    subject: "News from Costa Brava Rent a Boat",
    greeting: "Hello",
    intro: "Here are the latest posts from our blog. Discover tips, destinations and everything you need for your next boat adventure on the Costa Brava.",
    readMore: "Read article",
    unsubscribe: "Unsubscribe",
    bookNow: "Book now",
  },
  fr: {
    subject: "Nouvelles de Costa Brava Rent a Boat",
    greeting: "Bonjour",
    intro: "Voici les derniers articles de notre blog. Decouvrez des conseils, des destinations et tout ce dont vous avez besoin pour votre prochaine aventure en bateau sur la Costa Brava.",
    readMore: "Lire l'article",
    unsubscribe: "Se desabonner",
    bookNow: "Reserver maintenant",
  },
  de: {
    subject: "Neuigkeiten von Costa Brava Rent a Boat",
    greeting: "Hallo",
    intro: "Hier sind die neuesten Beitrage aus unserem Blog. Entdecken Sie Tipps, Reiseziele und alles, was Sie fur Ihr nachstes Bootsabenteuer an der Costa Brava brauchen.",
    readMore: "Artikel lesen",
    unsubscribe: "Abmelden",
    bookNow: "Jetzt buchen",
  },
};

function getNewsletterStrings(lang: string) {
  return NEWSLETTER_STRINGS[lang] || NEWSLETTER_STRINGS.es;
}

/**
 * Send monthly newsletter with recent blog posts to a subscriber.
 */
export async function sendNewsletterEmail(
  email: string,
  language: string,
  posts: NewsletterPost[],
): Promise<EmailResult> {
  if (!initSendGrid()) {
    return { success: false, error: "SendGrid not configured" };
  }

  const strings = getNewsletterStrings(language);
  const appUrl = process.env.APP_URL || "https://www.costabravarentaboat.com";
  const unsubToken = generateOpaqueUnsubToken(email);
  const unsubUrl = `${appUrl}/api/newsletter/unsubscribe?token=${unsubToken}`;

  const postsHtml = posts.map(post => {
    const imgBlock = post.featuredImage
      ? `<img src="${post.featuredImage}" alt="${post.title}" style="width:100%; max-height:180px; object-fit:cover; border-radius:6px 6px 0 0;">`
      : "";
    return `
      <div style="background:#f8fafc; border-radius:6px; overflow:hidden; margin:0 0 16px;">
        ${imgBlock}
        <div style="padding:16px;">
          <h3 style="margin:0 0 8px; color:#1e3a5f; font-size:16px;">${post.title}</h3>
          <p style="margin:0 0 12px; color:#475569; font-size:13px; line-height:1.5;">${post.excerpt}</p>
          <a href="${appUrl}/blog/${post.slug}" target="_blank" style="color:#2563eb; font-size:13px; font-weight:600; text-decoration:none;">${strings.readMore} &rarr;</a>
        </div>
      </div>
    `;
  }).join("");

  const content = `
    <h2 style="margin:0 0 8px; color:#1e3a5f; font-size:20px;">${strings.subject}</h2>
    <p style="margin:0 0 24px; color:#475569; font-size:15px; line-height:1.6;">
      ${strings.greeting},<br>
      ${strings.intro}
    </p>

    ${postsHtml}

    <div style="text-align:center; margin:28px 0 16px;">
      <a href="${appUrl}" target="_blank" style="display:inline-block; background-color:#2563eb; color:#ffffff; text-decoration:none; padding:14px 32px; border-radius:6px; font-size:16px; font-weight:700;">${strings.bookNow}</a>
    </div>

    <p style="margin:24px 0 0; text-align:center;">
      <a href="${unsubUrl}" style="color:#94a3b8; font-size:11px; text-decoration:underline;">${strings.unsubscribe}</a>
    </p>
  `;

  try {
    await sendgridBreaker.call(() => sgMail.send({
      to: email,
      from: { email: getFromEmail(), name: "Iván — Costa Brava Rent a Boat" },
      replyTo: { email: "info@costabravarentaboat.com", name: "Costa Brava Rent a Boat" },
      subject: strings.subject,
      html: emailWrapper(content),
    }));
    return { success: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    logger.error(`[Email] Newsletter send error to ${email}`, { error: message });
    return { success: false, error: message };
  }
}

// ===== CANCELATION EMAIL =====

interface CancelationEmailData {
  booking: Booking;
  refundAmount: number;
  refundPercentage: number;
}

/**
 * Send cancelation confirmation email to customer and notification to owner.
 */
export async function sendCancelationEmail(data: CancelationEmailData): Promise<EmailResult> {
  if (!data.booking.customerEmail) {
    return { success: false, error: "No customer email" };
  }

  if (!initSendGrid()) {
    logger.info("SendGrid not configured, skipping cancelation email");
    return { success: false, error: "SendGrid not configured" };
  }

  const { booking } = data;
  const appUrl = process.env.APP_URL || "https://www.costabravarentaboat.com";

  const policyBlock = `
    <div style="background:#f1f5f9; border-radius:8px; padding:16px; margin:16px 0; font-size:14px; color:#334155;">
      <p style="margin:0 0 8px; font-weight:bold;">Política de cancelación</p>
      <p style="margin:0;">${CANCELLATION_POLICY_ES}</p>
    </div>
  `;

  const customerContent = `
    <h2 style="margin:0 0 16px; color:#1e3a5f; font-size:22px;">Reserva cancelada</h2>
    <p style="color:#475569; font-size:15px; margin:0 0 16px;">
      Hola ${booking.customerName}, hemos procesado la cancelación de tu reserva.
    </p>
    ${policyBlock}
    <p style="color:#64748b; font-size:13px; margin-top:24px;">
      Si tienes dudas, contactanos en <a href="mailto:info@costabravarentaboat.com" style="color:#2563eb;">info@costabravarentaboat.com</a> o al +34 611 500 372.
    </p>
    <p style="margin-top:16px;"><a href="${appUrl}" style="color:#2563eb; text-decoration:none;">Volver a costabravarentaboat.com</a></p>
  `;

  try {
    await sendgridBreaker.call(() => sgMail.send({
      to: booking.customerEmail!,
      from: { email: getFromEmail(), name: "Iván — Costa Brava Rent a Boat" },
      replyTo: { email: "info@costabravarentaboat.com", name: "Costa Brava Rent a Boat" },
      subject: `Cancelación confirmada — ${booking.customerName}`,
      html: emailWrapper(customerContent),
    }));

    logger.info("Cancelation email sent", { to: booking.customerEmail, bookingId: booking.id });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    logger.error(`[Email] Error sending cancelation email to ${booking.customerEmail}`, { error: message });
    return { success: false, error: message };
  }

  // Owner notification (fire-and-forget)
  const ownerEmail = process.env.OWNER_EMAIL || "costabravarentaboat@gmail.com";
  const ownerContent = `
    <h2 style="color:#dc2626;">Cancelación de reserva</h2>
    <p>Cliente: <strong>${booking.customerName} ${booking.customerSurname}</strong></p>
    <p>Email: ${booking.customerEmail}</p>
    <p>Teléfono: ${booking.customerPhone}</p>
    <p>Fecha: ${new Date(booking.startTime).toLocaleDateString("es-ES")}</p>
    <p>Total: ${booking.totalAmount} EUR</p>
  `;

  sendgridBreaker.call(() => sgMail.send({
    to: ownerEmail,
    from: { email: getFromEmail(), name: "Iván — Costa Brava Rent a Boat" },
      replyTo: { email: "info@costabravarentaboat.com", name: "Costa Brava Rent a Boat" },
    subject: `[CANCELACIÓN] ${booking.customerName} — ${new Date(booking.startTime).toLocaleDateString("es-ES")}`,
    html: emailWrapper(ownerContent),
  })).catch((err: unknown) => {
    logger.error("[Email] Error sending cancelation owner notification", { error: err instanceof Error ? err.message : String(err) });
  });

  return { success: true };
}

// ===== POST-RENTAL FLYWHEEL EMAILS =====

/**
 * Send referral code email (~3 days after trip).
 *
 * Hands out the customer's OWN referral code from the CRM (permanent, reusable):
 * whoever books with it gets a free Premium Pack, and the customer gets 20€ or
 * 10%+extra depending on how soon the friend books. Single source of the offer —
 * this app no longer mints its own referral discounts.
 */
export async function sendReferralEmail(
  booking: Booking,
  referralCode: string,
): Promise<EmailResult> {
  if (!initSendGrid()) {
    return { success: false, error: "SendGrid not configured" };
  }
  if (!booking.customerEmail) {
    return { success: false, error: "No customer email address" };
  }

  const lang = (booking.language || "es") as EmailLang;
  const strings = REFERRAL_STRINGS[lang] || REFERRAL_STRINGS.es;

  const content = `
    <h2 style="margin:0 0 8px; color:#1e3a5f; font-size:20px;">${strings.title}</h2>
    <p style="margin:0 0 20px; color:#475569; font-size:15px; line-height:1.6;">
      ${booking.customerName}, ${strings.intro}
    </p>

    <!-- The customer's own code: one code, always the same, reusable -->
    <div style="background-color:#eff6ff; border-radius:8px; padding:24px; margin:20px 0; text-align:center;">
      <p style="margin:0 0 4px; color:#1e3a5f; font-size:16px; font-weight:600;">${strings.friendTitle}</p>
      <p style="margin:0 0 16px; color:#475569; font-size:14px;">${strings.friendDesc}</p>
      <div style="background-color:#ffffff; border:2px dashed #2563eb; border-radius:6px; padding:12px; display:inline-block;">
        <span style="color:#2563eb; font-size:22px; font-weight:700;">${referralCode}</span>
      </div>
      <p style="margin:16px 0 0; color:#64748b; font-size:13px;">${strings.codeReusable}</p>
    </div>

    <!-- What the customer gets -->
    <div style="background: linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%); border-radius:8px; padding:24px; margin:20px 0; text-align:center;">
      <p style="margin:0 0 4px; color:#93c5fd; font-size:13px; text-transform:uppercase; letter-spacing:1px;">${strings.yourReward}</p>
      <p style="margin:0; color:#ffffff; font-size:18px; font-weight:700;">${strings.yourRewardDesc}</p>
    </div>

    <div style="text-align:center; margin:24px 0;">
      <a href="https://www.costabravarentaboat.com" target="_blank" style="display:inline-block; background-color:#2563eb; color:#ffffff; text-decoration:none; padding:12px 28px; border-radius:6px; font-size:15px; font-weight:600;">${strings.bookNow}</a>
    </div>
  `;

  try {
    await sendgridBreaker.call(() => sgMail.send({
      to: booking.customerEmail!,
      from: { email: getFromEmail(), name: "Iván — Costa Brava Rent a Boat" },
      replyTo: { email: "info@costabravarentaboat.com", name: "Costa Brava Rent a Boat" },
      subject: strings.subject.replace("{name}", booking.customerName),
      html: emailWrapper(content),
    }));

    logger.info("Referral email sent", { to: booking.customerEmail, bookingId: booking.id, referralCode });
    return { success: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    logger.error("[Email] Error sending referral email", { to: booking.customerEmail, error: message });
    return { success: false, error: message };
  }
}

/**
 * Send early bird offer email (~7 days after trip).
 * Includes a 20% discount code for next season.
 */
export async function sendEarlyBirdEmail(
  booking: Booking,
  earlyBirdCode: string,
  expiresAt: Date,
): Promise<EmailResult> {
  if (!initSendGrid()) {
    return { success: false, error: "SendGrid not configured" };
  }
  if (!booking.customerEmail) {
    return { success: false, error: "No customer email address" };
  }

  const lang = (booking.language || "es") as EmailLang;
  const strings = EARLY_BIRD_STRINGS[lang] || EARLY_BIRD_STRINGS.es;
  const expiresStr = expiresAt.toLocaleDateString(lang === "en" ? "en-GB" : `${lang}-ES`, {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const content = `
    <h2 style="margin:0 0 8px; color:#1e3a5f; font-size:20px;">${strings.title}</h2>
    <p style="margin:0 0 20px; color:#475569; font-size:15px; line-height:1.6;">
      ${booking.customerName}, ${strings.intro}
    </p>

    <div style="background: linear-gradient(135deg, #f59e0b 0%, #d97706 100%); border-radius:8px; padding:28px; margin:20px 0; text-align:center;">
      <p style="margin:0 0 8px; color:#ffffff; font-size:14px; text-transform:uppercase; letter-spacing:1.5px; font-weight:600;">${strings.offerLabel}</p>
      <p style="margin:0 0 16px; color:#ffffff; font-size:28px; font-weight:700;">20% OFF</p>
      <div style="background-color:rgba(255,255,255,0.2); border:2px dashed rgba(255,255,255,0.5); border-radius:6px; padding:12px; display:inline-block;">
        <span style="color:#ffffff; font-size:22px; font-weight:700; letter-spacing:2px;">${earlyBirdCode}</span>
      </div>
      <p style="margin:12px 0 0; color:#fef3c7; font-size:13px;">${strings.validUntil} ${expiresStr}</p>
    </div>

    <div style="text-align:center; margin:24px 0;">
      <a href="https://www.costabravarentaboat.com" target="_blank" style="display:inline-block; background-color:#2563eb; color:#ffffff; text-decoration:none; padding:12px 28px; border-radius:6px; font-size:15px; font-weight:600;">${strings.bookNow}</a>
    </div>

    <p style="margin:20px 0 0; color:#475569; font-size:14px; line-height:1.5; text-align:center;">
      ${strings.footer}
    </p>
  `;

  try {
    await sendgridBreaker.call(() => sgMail.send({
      to: booking.customerEmail!,
      from: { email: getFromEmail(), name: "Iván — Costa Brava Rent a Boat" },
      replyTo: { email: "info@costabravarentaboat.com", name: "Costa Brava Rent a Boat" },
      subject: strings.subject.replace("{name}", booking.customerName),
      html: emailWrapper(content),
    }));

    logger.info("Early bird email sent", { to: booking.customerEmail, bookingId: booking.id, earlyBirdCode });
    return { success: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    logger.error("[Email] Error sending early bird email", { to: booking.customerEmail, error: message });
    return { success: false, error: message };
  }
}

// ===== FLYWHEEL EMAIL STRINGS =====

interface ReferralStrings {
  subject: string;
  title: string;
  intro: string;
  friendTitle: string;
  friendDesc: string;
  /** The CRM code is permanent and reusable — the old REF- ones were single-use. */
  codeReusable: string;
  yourReward: string;
  yourRewardDesc: string;
  bookNow: string;
}

const REFERRAL_STRINGS: Record<EmailLang, ReferralStrings> = {
  es: {
    subject: "{name}, comparte el mar con tus amigos",
    title: "Comparte el mar",
    intro: "nos encanta que hayas disfrutado de tu experiencia en la Costa Brava. Ahora puedes regalar esa experiencia a tus amigos.",
    friendTitle: "Pack Premium gratis para tu amigo",
    friendDesc: "Comparte tu codigo personal: quien reserve con el se lleva el Pack Premium (valor 30 EUR)",
    codeReusable: "Es tu codigo de siempre: puedes compartirlo con todos los amigos que quieras.",
    yourReward: "Tu recompensa",
    yourRewardDesc: "20 EUR o un extra premium si reserva en 14 dias; 10% + extra gratis si viene mas adelante",
    bookNow: "Reservar ahora",
  },
  en: {
    subject: "{name}, share the sea with your friends",
    title: "Share the sea",
    intro: "we loved having you on the Costa Brava waters. Now you can give your friends the same experience.",
    friendTitle: "Free Premium Pack for your friend",
    friendDesc: "Share your personal code: whoever books with it gets the Premium Pack (worth 30 EUR)",
    codeReusable: "This is your permanent code: share it with as many friends as you like.",
    yourReward: "Your reward",
    yourRewardDesc: "20 EUR or a premium extra if they book within 14 days; 10% + a free extra if they come later",
    bookNow: "Book now",
  },
  fr: {
    subject: "{name}, partagez la mer avec vos amis",
    title: "Partagez la mer",
    intro: "nous sommes ravis que vous ayez profite de votre experience sur la Costa Brava. Offrez la meme experience a vos amis.",
    friendTitle: "Pack Premium offert a votre ami",
    friendDesc: "Partagez votre code personnel : celui qui reserve avec recoit le Pack Premium (valeur 30 EUR)",
    codeReusable: "C'est votre code permanent : partagez-le avec autant d'amis que vous voulez.",
    yourReward: "Votre recompense",
    yourRewardDesc: "20 EUR ou un extra premium s'il reserve sous 14 jours ; 10% + un extra offert s'il vient plus tard",
    bookNow: "Reservez maintenant",
  },
  de: {
    subject: "{name}, teilen Sie das Meer mit Ihren Freunden",
    title: "Teilen Sie das Meer",
    intro: "wir freuen uns, dass Sie Ihr Erlebnis an der Costa Brava genossen haben. Schenken Sie Ihren Freunden dasselbe Erlebnis.",
    friendTitle: "Gratis Premium-Paket fur Ihren Freund",
    friendDesc: "Teilen Sie Ihren personlichen Code: wer damit bucht, bekommt das Premium-Paket (Wert 30 EUR)",
    codeReusable: "Das ist Ihr fester Code: Sie konnen ihn mit beliebig vielen Freunden teilen.",
    yourReward: "Ihre Belohnung",
    yourRewardDesc: "20 EUR oder ein Premium-Extra bei Buchung innerhalb von 14 Tagen; 10% + Gratis-Extra, wenn sie spater kommen",
    bookNow: "Jetzt buchen",
  },
  nl: {
    subject: "{name}, deel de zee met je vrienden",
    title: "Deel de zee",
    intro: "we vonden het geweldig dat je van je ervaring aan de Costa Brava hebt genoten. Geef je vrienden dezelfde ervaring.",
    friendTitle: "Gratis Premium Pack voor je vriend",
    friendDesc: "Deel je persoonlijke code: wie ermee boekt krijgt het Premium Pack (waarde 30 EUR)",
    codeReusable: "Dit is je vaste code: deel hem met zoveel vrienden als je wilt.",
    yourReward: "Jouw beloning",
    yourRewardDesc: "20 EUR of een premium extra als hij binnen 14 dagen boekt; 10% + gratis extra als hij later komt",
    bookNow: "Nu boeken",
  },
  it: {
    subject: "{name}, condividi il mare con i tuoi amici",
    title: "Condividi il mare",
    intro: "siamo felici che tu abbia apprezzato la tua esperienza sulla Costa Brava. Ora puoi regalare la stessa esperienza ai tuoi amici.",
    friendTitle: "Pack Premium gratis per il tuo amico",
    friendDesc: "Condividi il tuo codice personale: chi prenota con quello riceve il Pack Premium (valore 30 EUR)",
    codeReusable: "E il tuo codice di sempre: condividilo con tutti gli amici che vuoi.",
    yourReward: "La tua ricompensa",
    yourRewardDesc: "20 EUR o un extra premium se prenota entro 14 giorni; 10% + extra gratis se viene piu avanti",
    bookNow: "Prenota ora",
  },
  ru: {
    subject: "{name}, podelites morem s druzyami",
    title: "Podelites morem",
    intro: "nam priyatno, chto vam ponravilos na Kosta Brave. Teper vy mozhete podarit eto zhe vpechatlenie svoim druzyam.",
    friendTitle: "Pack Premium besplatno dlya vashego druga",
    friendDesc: "Podelites svoim kodom: tot, kto zabroniruet s nim, poluchit Pack Premium (30 EUR)",
    codeReusable: "Eto vash postoyannyy kod: delites im so vsemi druzyami.",
    yourReward: "Vasha nagrada",
    yourRewardDesc: "20 EUR ili premium-ekstra pri bronirovanii v techenie 14 dney; 10% + besplatnyy ekstra pozzhe",
    bookNow: "Zabronirovat",
  },
  ca: {
    subject: "{name}, comparteix el mar amb els teus amics",
    title: "Comparteix el mar",
    intro: "ens encanta que hagis gaudit de la teva experiència a la Costa Brava. Ara pots regalar aquesta experiència als teus amics.",
    friendTitle: "Pack Premium gratis per al teu amic",
    friendDesc: "Comparteix el teu codi personal: qui reservi amb ell s'emporta el Pack Premium (valor 30 EUR)",
    codeReusable: "Es el teu codi de sempre: comparteix-lo amb tots els amics que vulguis.",
    yourReward: "La teva recompensa",
    yourRewardDesc: "20 EUR o un extra premium si reserva en 14 dies; 10% + extra gratis si ve mes endavant",
    bookNow: "Reservar ara",
  },
};

interface EarlyBirdStrings {
  subject: string;
  title: string;
  intro: string;
  offerLabel: string;
  validUntil: string;
  bookNow: string;
  footer: string;
}

const EARLY_BIRD_STRINGS: Record<EmailLang, EarlyBirdStrings> = {
  es: {
    subject: "{name}, reserva la proxima temporada con 20% de descuento",
    title: "Reserva anticipada",
    intro: "la temporada pasada fue increible. Asegura tu lugar para la proxima temporada con un descuento exclusivo.",
    offerLabel: "Oferta exclusiva",
    validUntil: "Valido hasta",
    bookNow: "Reservar temporada",
    footer: "Este descuento es exclusivo para ti como cliente. No es acumulable con otras ofertas.",
  },
  en: {
    subject: "{name}, book next season with 20% off",
    title: "Early bird offer",
    intro: "last season was amazing. Secure your spot for next season with an exclusive discount.",
    offerLabel: "Exclusive offer",
    validUntil: "Valid until",
    bookNow: "Book next season",
    footer: "This discount is exclusive to you as a customer. Cannot be combined with other offers.",
  },
  fr: {
    subject: "{name}, reservez la prochaine saison avec 20% de reduction",
    title: "Offre anticipee",
    intro: "la saison derniere etait incroyable. Assurez votre place pour la prochaine saison avec une reduction exclusive.",
    offerLabel: "Offre exclusive",
    validUntil: "Valable jusqu'au",
    bookNow: "Reservez la saison",
    footer: "Cette reduction vous est exclusivement reservee. Non cumulable avec d'autres offres.",
  },
  de: {
    subject: "{name}, buchen Sie nachste Saison mit 20% Rabatt",
    title: "Fruhbucher-Angebot",
    intro: "die letzte Saison war fantastisch. Sichern Sie sich Ihren Platz fur die nachste Saison mit einem exklusiven Rabatt.",
    offerLabel: "Exklusives Angebot",
    validUntil: "Gultig bis",
    bookNow: "Saison buchen",
    footer: "Dieser Rabatt ist exklusiv fur Sie als Kunde. Nicht mit anderen Angeboten kombinierbar.",
  },
  nl: {
    subject: "{name}, boek volgend seizoen met 20% korting",
    title: "Vroegboek-aanbieding",
    intro: "vorig seizoen was geweldig. Verzeker je plek voor volgend seizoen met een exclusieve korting.",
    offerLabel: "Exclusieve aanbieding",
    validUntil: "Geldig tot",
    bookNow: "Seizoen boeken",
    footer: "Deze korting is exclusief voor jou als klant. Niet te combineren met andere aanbiedingen.",
  },
  it: {
    subject: "{name}, prenota la prossima stagione con il 20% di sconto",
    title: "Offerta anticipata",
    intro: "la scorsa stagione e stata incredibile. Assicurati il tuo posto per la prossima stagione con uno sconto esclusivo.",
    offerLabel: "Offerta esclusiva",
    validUntil: "Valido fino al",
    bookNow: "Prenota la stagione",
    footer: "Questo sconto e esclusivo per te come cliente. Non cumulabile con altre offerte.",
  },
  ru: {
    subject: "{name}, zabroniruyte sleduyushchiy sezon so skidkoy 20%",
    title: "Ranneye bronirovanie",
    intro: "proshlyy sezon byl potryasayushchim. Obespechte sebe mesto na sleduyushchiy sezon s eksklyuzivnoy skidkoy.",
    offerLabel: "Eksklyuzivnoye predlozheniye",
    validUntil: "Deystvitelno do",
    bookNow: "Zabronirovat sezon",
    footer: "Eta skidka eksklyuzivna dlya vas kak klienta. Ne summiruyetsya s drugimi predlozheniyami.",
  },
  ca: {
    subject: "{name}, reserva la propera temporada amb un 20% de descompte",
    title: "Reserva anticipada",
    intro: "la temporada passada va ser increïble. Assegura el teu lloc per a la propera temporada amb un descompte exclusiu.",
    offerLabel: "Oferta exclusiva",
    validUntil: "Vàlid fins al",
    bookNow: "Reservar temporada",
    footer: "Aquest descompte és exclusiu per a tu com a client. No és acumulable amb altres ofertes.",
  },
};

// ===== PARTNERSHIP OUTREACH EMAIL =====

interface PartnershipEmailData {
  email: string;
  hotelName: string;
  contactName?: string;
  town: string;
  unsubscribeUrl: string;
}

const TOWN_NAMES: Record<string, string> = {
  blanes: "Blanes",
  lloret: "Lloret de Mar",
  tossa: "Tossa de Mar",
  malgrat: "Malgrat de Mar",
  "santa-susanna": "Santa Susanna",
  calella: "Calella",
};

export async function sendPartnershipProposal(data: PartnershipEmailData): Promise<EmailResult> {
  if (!initSendGrid()) {
    return { success: false, error: "SendGrid not configured" };
  }

  const townName = TOWN_NAMES[data.town] || data.town;
  const greeting = data.contactName ? `Estimado/a ${data.contactName}` : `Estimado equipo de ${data.hotelName}`;

  const content = `
    <!-- 1. Saludo personal -->
    <p style="margin:0 0 16px; color:#334155; font-size:15px; line-height:1.7;">
      ${greeting},
    </p>

    <!-- 2. Pitch + social proof inline -->
    <p style="margin:0 0 16px; color:#334155; font-size:15px; line-height:1.7;">
      Soy Iv&aacute;n, de <strong>Costa Brava Rent a Boat</strong>, la empresa de alquiler de embarcaciones del <strong>Puerto de Blanes</strong> con <strong>4.8 estrellas en Google</strong>, m&aacute;s de <strong>5.000 clientes satisfechos</strong> y <strong>6 temporadas consecutivas</strong> operando en la Costa Brava.
    </p>

    <!-- 3. Puente contextual hotel -->
    <p style="margin:0 0 28px; color:#334155; font-size:15px; line-height:1.7;">
      Sabemos que los hu&eacute;spedes de <strong>${data.hotelName}</strong> en ${townName} buscan experiencias &uacute;nicas durante su estancia. Queremos que puedas ofrecerles la mejor actividad n&aacute;utica de la zona &mdash; y que tu equipo gane dinero por ello.
    </p>

    <!-- 4. Hero: 10% comision -->
    <div style="background:linear-gradient(135deg,#0d1a2d,#1a2a4a); border-radius:12px; padding:40px 32px; margin:0 0 28px; text-align:center; border:1px solid rgba(168,196,221,0.2);">
      <p style="margin:0 0 12px; color:#A8C4DD; font-size:12px; text-transform:uppercase; letter-spacing:2px; font-weight:600;">PROPUESTA DE COLABORACI&Oacute;N</p>
      <p style="margin:0 0 12px; color:#ffffff; font-size:32px; font-weight:700; font-family:'Clash Display',Arial,sans-serif; line-height:1.2;">10% de comisi&oacute;n por cada reserva</p>
      <p style="margin:0; color:#A8C4DD; font-size:16px; line-height:1.5;">Para ti o tu equipo de recepci&oacute;n.</p>
    </div>

    <!-- 5. Social Proof Strip -->
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 28px;">
      <tr>
        <td width="33%" style="text-align:center; padding:16px 8px; border-right:1px solid #e2e8f0;">
          <p style="margin:0 0 4px; color:#0d1a2d; font-size:24px; font-weight:700; font-family:'Clash Display',Arial,sans-serif;">4.8 <span style="color:#f59e0b;">&#9733;</span></p>
          <p style="margin:0; color:#64748b; font-size:11px; text-transform:uppercase; letter-spacing:1px;">Google Reviews</p>
        </td>
        <td width="33%" style="text-align:center; padding:16px 8px; border-right:1px solid #e2e8f0;">
          <p style="margin:0 0 4px; color:#0d1a2d; font-size:24px; font-weight:700; font-family:'Clash Display',Arial,sans-serif;">5.000+</p>
          <p style="margin:0; color:#64748b; font-size:11px; text-transform:uppercase; letter-spacing:1px;">Clientes</p>
        </td>
        <td width="33%" style="text-align:center; padding:16px 8px;">
          <p style="margin:0 0 4px; color:#0d1a2d; font-size:24px; font-weight:700; font-family:'Clash Display',Arial,sans-serif;">6+</p>
          <p style="margin:0; color:#64748b; font-size:11px; text-transform:uppercase; letter-spacing:1px;">Temporadas</p>
        </td>
      </tr>
    </table>

    <!-- 6. Como funciona (3 pasos) -->
    <div style="margin:0 0 28px;">
      <h3 style="margin:0 0 20px; color:#0d1a2d; font-size:17px; font-weight:700; font-family:'Clash Display', Arial, sans-serif;">C&oacute;mo funciona</h3>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
        <tr>
          <td style="padding:0 0 16px; vertical-align:top; width:48px;">
            <div style="width:36px; height:36px; background:linear-gradient(135deg,#0d1a2d,#1a2a4a); color:#A8C4DD; border-radius:50%; text-align:center; line-height:36px; font-size:15px; font-weight:700;">1</div>
          </td>
          <td style="padding:6px 0 16px 12px; color:#334155; font-size:14px; line-height:1.6; border-bottom:1px solid #e2e8f0;">Ll&aacute;manos para reservar la actividad para tu hu&eacute;sped</td>
        </tr>
        <tr>
          <td style="padding:16px 0 16px; vertical-align:top; width:48px;">
            <div style="width:36px; height:36px; background:linear-gradient(135deg,#0d1a2d,#1a2a4a); color:#A8C4DD; border-radius:50%; text-align:center; line-height:36px; font-size:15px; font-weight:700;">2</div>
          </td>
          <td style="padding:22px 0 16px 12px; color:#334155; font-size:14px; line-height:1.6; border-bottom:1px solid #e2e8f0;">El cliente paga la se&ntilde;al en tu recepci&oacute;n &mdash; cobras tu comisi&oacute;n al momento</td>
        </tr>
        <tr>
          <td style="padding:16px 0 0; vertical-align:top; width:48px;">
            <div style="width:36px; height:36px; background:linear-gradient(135deg,#0d1a2d,#1a2a4a); color:#A8C4DD; border-radius:50%; text-align:center; line-height:36px; font-size:15px; font-weight:700;">3</div>
          </td>
          <td style="padding:22px 0 0 12px; color:#334155; font-size:14px; line-height:1.6;">Enviamos la confirmaci&oacute;n de reserva por WhatsApp directamente al cliente</td>
        </tr>
      </table>
    </div>

    <!-- 7. Nuestra flota (checklist verde) -->
    <div style="background:rgba(168, 196, 221, 0.15); border-radius:12px; padding:24px; margin:0 0 28px;">
      <h3 style="margin:0 0 16px; color:#0d1a2d; font-size:17px; font-weight:700; font-family:'Clash Display', Arial, sans-serif;">Nuestra flota</h3>
      <table role="presentation" cellpadding="0" cellspacing="0">
        <tr><td style="padding:0 8px 8px 0; color:#22c55e; font-size:16px; vertical-align:top;">&#10003;</td><td style="padding:0 0 8px; color:#334155; font-size:14px; line-height:1.6;">9 barcos (con y sin licencia) para 4-7 personas</td></tr>
        <tr><td style="padding:0 8px 8px 0; color:#22c55e; font-size:16px; vertical-align:top;">&#10003;</td><td style="padding:0 0 8px; color:#334155; font-size:14px; line-height:1.6;">Gasolina incluida en barcos sin licencia (desde 70 EUR/h)</td></tr>
        <tr><td style="padding:0 8px 8px 0; color:#22c55e; font-size:16px; vertical-align:top;">&#10003;</td><td style="padding:0 0 8px; color:#334155; font-size:14px; line-height:1.6;">Excursiones a calas, Lloret de Mar, Tossa de Mar</td></tr>
        <tr><td style="padding:0 8px 8px 0; color:#22c55e; font-size:16px; vertical-align:top;">&#10003;</td><td style="padding:0 0 8px; color:#334155; font-size:14px; line-height:1.6;">Reserva online inmediata o por WhatsApp</td></tr>
        <tr><td style="padding:0 8px 8px 0; color:#22c55e; font-size:16px; vertical-align:top;">&#10003;</td><td style="padding:0 0 8px; color:#334155; font-size:14px; line-height:1.6;">Seguro de responsabilidad civil y accidentes</td></tr>
        <tr><td style="padding:0 8px 0 0; color:#22c55e; font-size:16px; vertical-align:top;">&#10003;</td><td style="padding:0; color:#334155; font-size:14px; line-height:1.6;">Una experiencia n&aacute;utica premium para tus hu&eacute;spedes</td></tr>
      </table>
    </div>

    <!-- 8. Que ofrecemos a ${data.hotelName} -->
    <div style="background:#f8fafc; border:1px solid #e2e8f0; border-radius:12px; padding:24px; margin:0 0 28px;">
      <h3 style="margin:0 0 16px; color:#0d1a2d; font-size:17px; font-weight:700; font-family:'Clash Display', Arial, sans-serif;">Qu&eacute; ofrecemos a ${data.hotelName}</h3>
      <table role="presentation" cellpadding="0" cellspacing="0">
        <tr><td style="padding:0 8px 8px 0; color:#22c55e; font-size:16px; vertical-align:top;">&#10003;</td><td style="padding:0 0 8px; color:#334155; font-size:14px; line-height:1.6;"><strong>10% de comisi&oacute;n</strong> por cada reserva referida</td></tr>
        <tr><td style="padding:0 8px 8px 0; color:#22c55e; font-size:16px; vertical-align:top;">&#10003;</td><td style="padding:0 0 8px; color:#334155; font-size:14px; line-height:1.6;"><strong>Flyers y c&oacute;digos QR gratis</strong> personalizados para recepci&oacute;n</td></tr>
        <tr><td style="padding:0 8px 8px 0; color:#22c55e; font-size:16px; vertical-align:top;">&#10003;</td><td style="padding:0 0 8px; color:#334155; font-size:14px; line-height:1.6;"><strong>Reserva por tel&eacute;fono en 2 minutos</strong> &mdash; nos llamas y lo gestionamos todo</td></tr>
        <tr><td style="padding:0 8px 0 0; color:#22c55e; font-size:16px; vertical-align:top;">&#10003;</td><td style="padding:0; color:#334155; font-size:14px; line-height:1.6;"><strong>Empresa certificada</strong> &mdash; Centres N&agrave;utica y Cl&uacute;ster N&agrave;utic de Catalunya</td></tr>
      </table>
    </div>

    <!-- 9. Urgencia estacional -->
    <p style="margin:0 0 28px; color:#64748b; font-size:14px; font-style:italic; line-height:1.6; text-align:center;">
      La temporada n&aacute;utica comienza en abril. Aseg&uacute;rate de ofrecer esta experiencia a tus hu&eacute;spedes desde el primer d&iacute;a.
    </p>

    <!-- 10. CTA WhatsApp (principal) -->
    <div style="text-align:center; margin:0 0 16px;">
      <a href="https://wa.me/34611500372?text=${encodeURIComponent(`Hola, soy de ${data.hotelName} en ${townName}. Me interesa la propuesta de colaboración.`)}"
         target="_blank"
         style="display:block; background-color:#25d366; color:#ffffff; text-decoration:none; padding:16px 32px; border-radius:50px; font-size:17px; font-weight:700; text-align:center;">
        Contactar por WhatsApp
      </a>
    </div>

    <!-- 11. CTAs secundarios: Email + Llamar -->
    <div style="text-align:center; margin:0 0 12px;">
      <a href="mailto:info@costabravarentaboat.com"
         style="display:inline-block; background-color:#A8C4DD; color:#0d1a2d; text-decoration:none; padding:12px 28px; border-radius:50px; font-size:14px; font-weight:700;">
        Escr&iacute;benos por email
      </a>
      &nbsp;&nbsp;
      <a href="tel:+34611500372"
         style="display:inline-block; background-color:#A8C4DD; color:#0d1a2d; text-decoration:none; padding:12px 28px; border-radius:50px; font-size:14px; font-weight:700;">
        Llamar: +34 611 500 372
      </a>
    </div>

    <!-- 12. CTA Ghost: Ver web -->
    <div style="text-align:center; margin:12px 0 0;">
      <a href="https://www.costabravarentaboat.com" style="display:inline-block; border:2px solid #A8C4DD; color:#0d1a2d; padding:11px 24px; border-radius:50px; font-size:13px; font-weight:600; text-decoration:none;">
        Ver nuestra web &#8594;
      </a>
    </div>

    <!-- 13. Firma -->
    <div style="border-top:1px solid #e2e8f0; margin:28px 0 0; padding:24px 0 0;">
      <p style="margin:0; color:#334155; font-size:15px; line-height:1.7;">
        Un cordial saludo,<br>
        <strong>Iv&aacute;n</strong><br>
        <span style="color:#64748b; font-size:13px;">Costa Brava Rent a Boat &middot; Puerto de Blanes</span>
      </p>
    </div>

    <!-- 14. Unsubscribe -->
    <p style="margin:24px 0 0; text-align:center;">
      <a href="${data.unsubscribeUrl}" style="color:#94a3b8; font-size:11px; text-decoration:underline;">No deseo recibir m&aacute;s correos de este tipo</a>
    </p>
  `;

  try {
    await sendgridBreaker.call(() => sgMail.send({
      to: data.email,
      from: { email: getFromEmail(), name: "Iván — Costa Brava Rent a Boat" },
      replyTo: { email: "info@costabravarentaboat.com", name: "Ivan - Costa Brava Rent a Boat" },
      subject: `${data.hotelName} x Costa Brava Rent a Boat — 10% comisión por reserva`,
      html: emailWrapper(content),
    }));

    logger.info("[Email] Partnership proposal sent", { to: data.email, hotel: data.hotelName });
    return { success: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    logger.error("[Email] Error sending partnership proposal", { to: data.email, error: message });
    return { success: false, error: message };
  }
}

// ============================================================================
// Booking REQUEST flow (no-payment / awaiting Ivan's manual confirmation)
// ============================================================================
//
// Used when the customer submits a reservation request through the website but
// no online payment is collected. Ivan reviews the request, contacts the
// customer to coordinate payment in person, and only then promotes the
// booking to "confirmed". Two emails fire:
//   - Customer: "we received your request, we'll be in touch within 24h"
//   - Admin (Ivan): "new booking request — full details, action needed"
//
// Copy is intentionally hardcoded in Spanish for v1. i18n added in next pass
// once the flow is validated in production.

// ⚠ El buzón interno NO va en costabravarentaboat.com, porque ese dominio tiene
// el correo REENVIADO (Cloudflare Email Routing) y el reenvío pierde mensajes.
// El 2026-08-06 estos avisos se dirigieron a info@ y no llegó NINGUNO en media
// hora — solicitudes de clientes perdidas, con Resend aceptando y el log
// diciendo "sent". Al apuntar aquí una dirección directa, empezaron a llegar
// todos. Se intentó acotar la causa (¿mismo dominio? ¿misma dirección?) y
// ninguna hipótesis se sostuvo: el mismo patrón entregaba unas veces sí y otras
// no. Así que la regla no es teórica sino práctica: lo que solo llega una vez
// —un lead— no pasa por el reenvío. Una dirección FUERA del dominio, directa.
const ADMIN_NOTIFICATION_EMAIL = process.env.ADMIN_NOTIFICATION_EMAIL || "costabravarentaboat@gmail.com";

/**
 * Customer-facing email after submitting a booking request.
 * Tone: warm, sets expectation of personal contact within 24h.
 */
export async function sendBookingRequestReceived(data: BookingEmailData): Promise<EmailResult> {
  if (!initSendGrid()) {
    logger.info("SendGrid not configured, skipping booking request email");
    return { success: false, error: "SendGrid not configured" };
  }
  const { booking, boat, extras } = data;
  if (!booking.customerEmail) {
    return { success: false, error: "No customer email address" };
  }

  const extrasLine = extras.length > 0
    ? `<tr><td style="padding:6px 12px; color:#475569; font-size:14px;">Extras</td><td style="padding:6px 12px; color:#475569; font-size:14px; text-align:right;">${extras.map(e => e.extraName).join(", ")}</td></tr>`
    : "";

  const content = `
    <h2 style="margin:0 0 8px; color:#1e3a5f; font-size:22px;">Hemos recibido tu solicitud</h2>
    <p style="margin:0 0 20px; color:#475569; font-size:15px; line-height:1.6;">
      Hola ${booking.customerName},<br>
      Gracias por tu inter&eacute;s en reservar con Costa Brava Rent a Boat.
      <strong>Te contactaremos en menos de 24h</strong> para confirmar disponibilidad
      y coordinar el pago.
    </p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8fafc; border-radius:8px; overflow:hidden; margin:16px 0;">
      <tr>
        <td style="padding:10px 12px; color:#1e3a5f; font-size:14px; font-weight:600; background-color:#eff6ff;">Barco</td>
        <td style="padding:10px 12px; color:#1e3a5f; font-size:14px; font-weight:600; background-color:#eff6ff; text-align:right;">${boat.name}</td>
      </tr>
      <tr><td style="padding:6px 12px; color:#475569; font-size:14px;">Fecha</td><td style="padding:6px 12px; color:#475569; font-size:14px; text-align:right;">${formatDate(booking.startTime)}</td></tr>
      <tr><td style="padding:6px 12px; color:#475569; font-size:14px;">Hora</td><td style="padding:6px 12px; color:#475569; font-size:14px; text-align:right;">${formatTime(booking.startTime)} &mdash; ${formatTime(booking.endTime)}</td></tr>
      <tr><td style="padding:6px 12px; color:#475569; font-size:14px;">Personas</td><td style="padding:6px 12px; color:#475569; font-size:14px; text-align:right;">${booking.numberOfPeople}</td></tr>
      ${extrasLine}
      <tr>
        <td style="padding:10px 12px; color:#1e3a5f; font-size:15px; font-weight:600; background-color:#eff6ff; border-top:2px solid #cbd5e1;">Importe estimado</td>
        <td style="padding:10px 12px; color:#1e3a5f; font-size:15px; font-weight:600; background-color:#eff6ff; border-top:2px solid #cbd5e1; text-align:right;">${parseFloat(booking.totalAmount).toFixed(2)} EUR</td>
      </tr>
    </table>

    <div style="background-color:#fef3c7; border-left:4px solid #f59e0b; border-radius:4px; padding:14px 16px; margin:20px 0;">
      <p style="margin:0; color:#78350f; font-size:14px; line-height:1.5;">
        <strong>Importante:</strong> esta es una <strong>solicitud</strong>, no una reserva confirmada.
        Te contactaremos por WhatsApp o email para confirmar disponibilidad y coordinar el pago
        antes de garantizar tu plaza.
      </p>
    </div>

    <div style="background-color:#f0fdf4; border-left:4px solid #22c55e; border-radius:4px; padding:14px 16px; margin:20px 0;">
      <p style="margin:0 0 4px; color:#166534; font-size:14px; font-weight:600;">&iquest;Tienes prisa?</p>
      <p style="margin:0; color:#475569; font-size:14px;">Escr&iacute;benos directamente:</p>
      <p style="margin:6px 0 0; color:#475569; font-size:14px;">WhatsApp: <a href="https://wa.me/34611500372" style="color:#2563eb;">+34 611 500 372</a></p>
      <p style="margin:4px 0 0; color:#475569; font-size:14px;">Email: <a href="mailto:info@costabravarentaboat.com" style="color:#2563eb;">info@costabravarentaboat.com</a></p>
    </div>

    <p style="margin:24px 0 0; color:#475569; font-size:14px; line-height:1.5;">
      Un saludo,<br>
      <strong>Iv&aacute;n</strong> &mdash; Costa Brava Rent a Boat
    </p>
  `;

  try {
    await sendgridBreaker.call(() => sgMail.send({
      to: booking.customerEmail!,
      from: { email: getFromEmail(), name: "Iván — Costa Brava Rent a Boat" },
      // Este email lo recibe el CLIENTE: aquí sí va la dirección de marca. Un
      // cliente que responde es remitente externo, así que el reenvío de
      // Cloudflare lo entrega — al revés que los avisos internos, que salen de
      // info@ y por eso no pueden ir dirigidos al propio dominio.
      replyTo: { email: "info@costabravarentaboat.com", name: "Ivan - Costa Brava Rent a Boat" },
      subject: `Hemos recibido tu solicitud - ${data.boat.name} - ${formatDate(booking.startTime)}`,
      html: emailWrapper(content),
    }));
    logger.info("[Email] Booking request received email sent", { to: booking.customerEmail, bookingId: booking.id });
    return { success: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    logger.error("[Email] Error sending booking request email", { to: booking.customerEmail, error: message });
    return { success: false, error: message };
  }
}

/**
 * Admin-facing notification when a new booking request comes in.
 * Includes all customer contact info so Ivan can reach out directly.
 */
export async function sendBookingRequestAdminNotification(data: BookingEmailData): Promise<EmailResult> {
  if (!initSendGrid()) {
    logger.info("SendGrid not configured, skipping admin booking request notification");
    return { success: false, error: "SendGrid not configured" };
  }
  const { booking, boat, extras } = data;

  const appUrl = process.env.APP_URL || "https://www.costabravarentaboat.com";
  const adminUrl = `${appUrl}/crm/bookings`;
  const phoneFull = (booking.customerPhone || "").trim();
  const whatsappLink = phoneFull
    ? `https://wa.me/${phoneFull.replace(/\D/g, "")}`
    : null;

  const extrasLine = extras.length > 0
    ? `<tr><td style="padding:6px 12px; color:#475569; font-size:14px;">Extras</td><td style="padding:6px 12px; color:#475569; font-size:14px; text-align:right;">${extras.map(e => e.extraName).join(", ")}</td></tr>`
    : "";

  const content = `
    <h2 style="margin:0 0 8px; color:#dc2626; font-size:22px;">📩 Nueva solicitud de reserva</h2>
    <p style="margin:0 0 20px; color:#475569; font-size:15px; line-height:1.5;">
      Te ha llegado una solicitud por la web. Cont&aacute;ctale por WhatsApp o tel&eacute;fono
      para confirmar disponibilidad y coordinar el pago.
    </p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8fafc; border-radius:8px; overflow:hidden; margin:16px 0;">
      <tr>
        <td style="padding:10px 12px; color:#1e3a5f; font-size:14px; font-weight:600; background-color:#eff6ff;">Cliente</td>
        <td style="padding:10px 12px; color:#1e3a5f; font-size:14px; font-weight:600; background-color:#eff6ff; text-align:right;">${booking.customerName} ${booking.customerSurname || ""}</td>
      </tr>
      <tr><td style="padding:6px 12px; color:#475569; font-size:14px;">Email</td><td style="padding:6px 12px; color:#475569; font-size:14px; text-align:right;"><a href="mailto:${booking.customerEmail}" style="color:#2563eb;">${booking.customerEmail || "(no proporcionado)"}</a></td></tr>
      <tr><td style="padding:6px 12px; color:#475569; font-size:14px;">Tel&eacute;fono</td><td style="padding:6px 12px; color:#475569; font-size:14px; text-align:right;">${phoneFull || "(no proporcionado)"} ${whatsappLink ? `&middot; <a href="${whatsappLink}" style="color:#22c55e;">WhatsApp</a>` : ""}</td></tr>
      <tr><td style="padding:6px 12px; color:#475569; font-size:14px;">Idioma</td><td style="padding:6px 12px; color:#475569; font-size:14px; text-align:right;">${booking.language || "es"}</td></tr>
      <tr>
        <td style="padding:10px 12px; color:#1e3a5f; font-size:14px; font-weight:600; background-color:#eff6ff;">Barco</td>
        <td style="padding:10px 12px; color:#1e3a5f; font-size:14px; font-weight:600; background-color:#eff6ff; text-align:right;">${boat.name}</td>
      </tr>
      <tr><td style="padding:6px 12px; color:#475569; font-size:14px;">Fecha</td><td style="padding:6px 12px; color:#475569; font-size:14px; text-align:right;">${formatDate(booking.startTime)}</td></tr>
      <tr><td style="padding:6px 12px; color:#475569; font-size:14px;">Hora</td><td style="padding:6px 12px; color:#475569; font-size:14px; text-align:right;">${formatTime(booking.startTime)} &mdash; ${formatTime(booking.endTime)}</td></tr>
      <tr><td style="padding:6px 12px; color:#475569; font-size:14px;">Personas</td><td style="padding:6px 12px; color:#475569; font-size:14px; text-align:right;">${booking.numberOfPeople}</td></tr>
      ${extrasLine}
      <tr>
        <td style="padding:10px 12px; color:#1e3a5f; font-size:15px; font-weight:600; background-color:#eff6ff; border-top:2px solid #cbd5e1;">Importe</td>
        <td style="padding:10px 12px; color:#1e3a5f; font-size:15px; font-weight:600; background-color:#eff6ff; border-top:2px solid #cbd5e1; text-align:right;">${parseFloat(booking.totalAmount).toFixed(2)} EUR</td>
      </tr>
    </table>

    <div style="text-align:center; margin:24px 0;">
      ${whatsappLink ? `<a href="${whatsappLink}" style="display:inline-block; background-color:#22c55e; color:#ffffff; padding:12px 24px; border-radius:6px; text-decoration:none; font-weight:600; font-size:14px; margin:0 6px;">Contactar por WhatsApp</a>` : ""}
      <a href="${adminUrl}" style="display:inline-block; background-color:#1e3a5f; color:#ffffff; padding:12px 24px; border-radius:6px; text-decoration:none; font-weight:600; font-size:14px; margin:0 6px;">Ver en panel admin</a>
    </div>

    <p style="margin:20px 0 0; color:#94a3b8; font-size:12px; line-height:1.5;">
      Booking ID: <code>${booking.id}</code> &middot; Estado actual: <code>${booking.bookingStatus}</code>
    </p>
  `;

  try {
    await sendgridBreaker.call(() => sgMail.send({
      to: ADMIN_NOTIFICATION_EMAIL,
      from: { email: getFromEmail(), name: "Costa Brava Rent a Boat - Solicitudes" },
      replyTo: booking.customerEmail
        ? { email: booking.customerEmail, name: `${booking.customerName} ${booking.customerSurname || ""}` }
        : undefined,
      subject: `🆕 Solicitud: ${boat.name} - ${formatDate(booking.startTime)} - ${booking.customerName}`,
      html: emailWrapper(content),
    }));
    logger.info("[Email] Booking request admin notification sent", { to: ADMIN_NOTIFICATION_EMAIL, bookingId: booking.id });
    return { success: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    logger.error("[Email] Error sending admin booking request notification", { error: message });
    return { success: false, error: message };
  }
}

/**
 * Admin notification for a lightweight inquiry captured by the Hero wizard
 * (/api/booking-inquiries). Unlike the payment flow, this path's only "ping"
 * to the team was the customer-initiated WhatsApp — so a visitor who fills the
 * form but never sends the WhatsApp left a warm lead sitting unseen in the CRM.
 * This is the safety net. Best-effort: no-ops gracefully when SendGrid is not
 * configured (same as every other email in the app).
 */
/**
 * Price to show on the owner's lead notification.
 *
 * `estimatedTotal` is nullable and arrives empty from three form paths (the
 * shared-sailing page never sends the field at all), which is why this email
 * used to say "(estimado no disponible)" and forced a trip to the CRM before
 * answering. When the client did not send a figure we recompute it here from
 * the same pricing rules the site quotes with. Extras, packs and coupons are
 * NOT included, so it is labelled as a base price and never presented as the
 * final quote.
 */
function resolveInquiryEstimate(inquiry: WhatsappInquiry): { label: string; value: string } {
  if (inquiry.estimatedTotal) {
    const parsed = parseFloat(inquiry.estimatedTotal);
    if (Number.isFinite(parsed)) {
      return { label: "Estimado", value: `${parsed.toFixed(2).replace(".", ",")} EUR` };
    }
  }
  try {
    const date = new Date(`${inquiry.bookingDate}T12:00:00`);
    if (Number.isNaN(date.getTime())) throw new Error("bad date");
    const price = calculateBasePrice(inquiry.boatId, date, inquiry.duration as Duration);
    if (Number.isFinite(price) && price > 0) {
      return { label: "Precio base", value: `${price.toFixed(2).replace(".", ",")} EUR` };
    }
  } catch (error: unknown) {
    logger.warn("[Email] Could not compute inquiry estimate", {
      inquiryId: inquiry.id,
      boatId: inquiry.boatId,
      duration: inquiry.duration,
      error: error instanceof Error ? error.message : String(error),
    });
  }
  return { label: "Estimado", value: "a confirmar" };
}

export async function sendInquiryAdminNotification(inquiry: WhatsappInquiry): Promise<EmailResult> {
  if (!initSendGrid()) {
    logger.info("SendGrid not configured, skipping inquiry admin notification");
    return { success: false, error: "SendGrid not configured" };
  }

  const appUrl = process.env.APP_URL || "https://www.costabravarentaboat.com";
  const adminUrl = `${appUrl}/crm/inquiries`;
  const phoneFull = `${inquiry.phonePrefix || ""}${inquiry.phoneNumber || ""}`.trim();
  const whatsappLink = phoneFull ? `https://wa.me/${phoneFull.replace(/\D/g, "")}` : null;
  const customerName = `${inquiry.firstName} ${inquiry.lastName || ""}`.trim();
  const estimate = resolveInquiryEstimate(inquiry);

  // The job this email triggers is a phone call, so the contact details and the
  // WhatsApp button come first and everything else supports them.
  const content = `
    ${emailHeading("Nueva solicitud", 1)}
    ${emailParagraph("Contactale para confirmar disponibilidad y coordinar el pago.")}
    ${emailDataRows([
      { label: "Cliente", value: emailEsc(customerName), strong: true },
      {
        label: "Telefono",
        value: phoneFull
          ? `<a href="tel:${emailEsc(phoneFull)}" style="color:${EC.ink}; text-decoration:none;">${emailEsc(phoneFull)}</a>`
          : "(no proporcionado)",
      },
      {
        label: "Email",
        value: inquiry.email
          ? `<a href="mailto:${emailEsc(inquiry.email)}" style="color:${EC.ink}; text-decoration:none;">${emailEsc(inquiry.email)}</a>`
          : "(no proporcionado)",
      },
      { label: "Idioma", value: emailEsc(inquiry.language || "es") },
    ])}
    ${whatsappLink ? emailButton({ href: whatsappLink, label: "Escribir por WhatsApp" }) : ""}
    ${emailHeading("La salida")}
    ${emailDataRows([
      { label: "Barco", value: emailEsc(inquiry.boatName), strong: true },
      {
        label: "Fecha",
        value: `${emailEsc(inquiry.bookingDate)}${inquiry.preferredTime ? ` &middot; ${emailEsc(inquiry.preferredTime)}` : ""}`,
      },
      { label: "Duracion", value: emailEsc(inquiry.duration) },
      { label: "Personas", value: String(inquiry.numberOfPeople) },
      { label: estimate.label, value: estimate.value, strong: true },
    ])}
    <p style="margin:22px 0 0; font-family:${EF}; font-size:12px; line-height:1.6; color:${EC.border};">
      <a href="${adminUrl}" style="color:${EC.inkSoft};">Ver en el panel</a>
      &nbsp;&middot;&nbsp; ${emailEsc(inquiry.id)} &nbsp;&middot;&nbsp; origen ${emailEsc(inquiry.source || "web")}
    </p>
  `;

  try {
    await sendgridBreaker.call(() => sgMail.send({
      to: ADMIN_NOTIFICATION_EMAIL,
      from: { email: getFromEmail(), name: "Costa Brava Rent a Boat - Solicitudes" },
      replyTo: inquiry.email
        ? { email: inquiry.email, name: customerName }
        : undefined,
      subject: `🆕 ${customerName} · ${inquiry.boatName} · ${inquiry.bookingDate}${inquiry.preferredTime ? ` ${inquiry.preferredTime}` : ""} · ${inquiry.numberOfPeople}p`,
      html: emailWrapper(content),
      text: [
        `Nueva solicitud web`,
        `${customerName} - ${phoneFull || "sin telefono"} - ${inquiry.email || "sin email"} (${inquiry.language || "es"})`,
        `${inquiry.boatName} - ${inquiry.bookingDate}${inquiry.preferredTime ? ` ${inquiry.preferredTime}` : ""} - ${inquiry.duration} - ${inquiry.numberOfPeople} personas`,
        `${estimate.label}: ${estimate.value}`,
        whatsappLink ? `WhatsApp: ${whatsappLink}` : "",
        `Panel: ${adminUrl}`,
      ].filter(Boolean).join("\n"),
    }));
    logger.info("[Email] Inquiry admin notification sent", { to: ADMIN_NOTIFICATION_EMAIL, inquiryId: inquiry.id });
    return { success: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    logger.error("[Email] Error sending inquiry admin notification", { error: message });
    return { success: false, error: message };
  }
}

// ===== MERCH SHOP EMAILS (collaboration with Laura Cabanas) =====

function formatEuros(cents: number): string {
  return `${(cents / 100).toFixed(2).replace(".", ",")} EUR`;
}


/**
 * Customer confirmation for a paid shop order. Best-effort: callers must
 * .catch() — never blocks the webhook response.
 */
export async function sendShopOrderConfirmation(
  order: ShopOrder,
  items: ShopOrderItem[],
): Promise<EmailResult> {
  if (!order.customerEmail) {
    return { success: false, error: "No customer email" };
  }
  if (!initSendGrid()) {
    logger.info("SendGrid not configured, skipping shop order confirmation");
    return { success: false, error: "SendGrid not configured" };
  }

  const strings = getShopStrings(order.language);
  const deliveryBlock = deliveryInstructions(order.deliveryMethod, strings);

  // The buyer's two questions are "did it go through" and "how do I get it".
  // Reference and total answer the first; the delivery panel answers the second,
  // so it is the loudest block on the page rather than a footnote.
  const summaryRows = [
    ...items.map((item) => ({
      label: `${emailEsc(shopItemLabel(item.sku, order.language))}${item.quantity > 1 ? ` &times;${item.quantity}` : ""}`,
      value: formatEuros(item.unitPriceCents * item.quantity),
    })),
    // Lines are billed at full price, so without this the total does not add up
    // for anyone who bought the bundle.
    ...(order.discountCents > 0
      ? [{ label: emailEsc(strings.packDiscount), value: `-${formatEuros(order.discountCents)}` }]
      : []),
    ...(order.shippingCents > 0
      ? [{ label: emailEsc(strings.shippingCostLabel), value: formatEuros(order.shippingCents) }]
      : []),
    { label: emailEsc(strings.totalLabel), value: formatEuros(order.totalCents), strong: true },
  ];

  const content = `
    ${emailHeading(emailEsc(strings.orderConfirmedTitle), 1)}
    ${emailParagraph(emailEsc(strings.orderConfirmedIntro))}
    <p style="margin:0 0 4px; font-family:${EF}; font-size:13px; font-weight:600; letter-spacing:0.04em; text-transform:uppercase; color:${EC.inkSoft};">${emailEsc(strings.orderSummary)}</p>
    <p style="margin:0 0 10px; font-family:${EF}; font-size:24px; font-weight:700; color:${EC.ink};">${formatOrderNumber(order.orderNumber)}</p>
    ${emailDataRows(summaryRows)}
    ${emailCallout({ tone: "neutral", title: emailEsc(strings.deliveryTitle), body: emailEsc(deliveryBlock) })}
    ${emailParagraph(emailEsc(strings.questions))}
    ${emailButton({ href: "https://wa.me/34611500372", label: "WhatsApp" })}
  `;

  const text = [
    strings.orderConfirmedTitle,
    "",
    `${strings.orderSummary}: ${formatOrderNumber(order.orderNumber)}`,
    ...summaryRows.map((r) => `- ${r.label.replace(/&times;/g, "x").replace(/&amp;/g, "&")}: ${r.value}`),
    "",
    `${strings.deliveryTitle}: ${deliveryBlock}`,
    "",
    strings.questions,
  ].join("\n");

  try {
    await sendgridBreaker.call(() => sgMail.send({
      to: order.customerEmail!,
      from: { email: getFromEmail(), name: "Costa Brava Rent a Boat" },
      // The sending domain has no MX records, so a reply to the From address
      // goes nowhere. Every delivery detail of this shop gets settled by
      // conversation, so the reply has to land in a mailbox someone reads.
      replyTo: { email: "info@costabravarentaboat.com", name: "Costa Brava Rent a Boat" },
      subject: `${strings.orderConfirmedSubject} ${formatOrderNumber(order.orderNumber)}`,
      html: emailWrapper(content, strings.orderConfirmedIntro, order.language),
      text,
    }));
    logger.info("[Email] Shop order confirmation sent", { to: order.customerEmail, orderId: order.id });
    return { success: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    logger.error("[Email] Error sending shop order confirmation", { error: message, orderId: order.id });
    return { success: false, error: message };
  }
}

/** Owner notification for a new paid shop order (always in Spanish). */
export async function sendShopOrderOwnerNotification(
  order: ShopOrder,
  items: ShopOrderItem[],
  stockShortfall: string[] = [],
): Promise<EmailResult> {
  if (!initSendGrid()) {
    logger.info("SendGrid not configured, skipping shop owner notification");
    return { success: false, error: "SendGrid not configured" };
  }

  const ownerEmail = process.env.OWNER_EMAIL || "costabravarentaboat@gmail.com";
  const address = order.shippingAddress as { address?: { line1?: string; line2?: string; postal_code?: string; city?: string } } | null;
  const addressLine = address?.address
    ? [address.address.line1, address.address.line2, address.address.postal_code, address.address.city].filter(Boolean).join(", ")
    : "";

  const deliveryLabel =
    order.deliveryMethod === "shipping"
      ? "Envio a domicilio"
      : order.deliveryMethod === "pickup_laura"
        ? "Recogida en Laura Cabanas (Lloret)"
        : "Recogida en el puerto de Blanes";

  // Read on a phone at the port: what to prepare and how it leaves go first,
  // money and identifiers after. A stock shortfall outranks everything because
  // the order is already paid.
  const shortfallBlock = stockShortfall.length
    ? emailCallout({
        tone: "danger",
        title: "Stock insuficiente",
        body: `No se ha podido descontar ${emailEsc(stockShortfall.join(", "))}. El pedido ya esta cobrado, hay que resolverlo a mano.`,
      })
    : "";

  const content = `
    ${shortfallBlock}
    ${emailHeading("Nuevo pedido", 1)}
    ${emailDataRows([
      ...items.map((item) => ({
        label: `${emailEsc(shopItemLabel(item.sku, "es"))}${item.quantity > 1 ? ` &times;${item.quantity}` : ""}`,
        value: formatEuros(item.unitPriceCents * item.quantity),
      })),
      ...(order.discountCents > 0
        ? [{ label: "Descuento pack", value: `-${formatEuros(order.discountCents)}` }]
        : []),
      ...(order.shippingCents > 0
        ? [{ label: "Envio", value: formatEuros(order.shippingCents) }]
        : []),
      { label: "Total cobrado", value: formatEuros(order.totalCents), strong: true },
    ])}
    ${emailCallout({
      tone: "neutral",
      title: deliveryLabel,
      body: addressLine
        ? emailEsc(addressLine)
        : "Escribele para acordar el momento de la recogida.",
    })}
    ${emailDataRows([
      { label: "Cliente", value: emailEsc(order.customerName || "(sin nombre)") },
      { label: "Email", value: emailEsc(order.customerEmail || "(sin email)") },
      { label: "Referencia", value: formatOrderNumber(order.orderNumber) },
    ])}
    ${order.customerEmail ? emailButton({ href: `mailto:${order.customerEmail}`, label: "Responder al cliente" }) : ""}
    <p style="margin:22px 0 0; font-family:${EF}; font-size:12px; color:${EC.border};">Pedido ${emailEsc(order.id)}</p>
  `;

  try {
    await sendgridBreaker.call(() => sgMail.send({
      to: ownerEmail,
      from: { email: getFromEmail(), name: "Costa Brava Rent a Boat - Tienda" },
      // Replying to this notification should reach the buyer, which is the whole
      // point of getting it: coordinating pickup or delivery.
      ...(order.customerEmail
        ? { replyTo: { email: order.customerEmail, name: order.customerName || "Cliente" } }
        : {}),
      subject: `[TIENDA] ${formatOrderNumber(order.orderNumber)} · ${order.customerName || "cliente"} · ${formatEuros(order.totalCents)} · ${deliveryLabel}`,
      html: emailWrapper(content),
      text: [
        `Nuevo pedido ${formatOrderNumber(order.orderNumber)} - ${formatEuros(order.totalCents)}`,
        `Entrega: ${deliveryLabel}${addressLine ? ` (${addressLine})` : ""}`,
        `Cliente: ${order.customerName || "(sin nombre)"} - ${order.customerEmail || "(sin email)"}`,
        ...items.map((i) => `- ${shopItemLabel(i.sku, "es")} x${i.quantity}: ${formatEuros(i.unitPriceCents * i.quantity)}`),
        ...(stockShortfall.length ? ["", `ATENCION: stock insuficiente en ${stockShortfall.join(", ")}`] : []),
      ].join("\n"),
    }));
    logger.info("[Email] Shop owner notification sent", { to: ownerEmail, orderId: order.id });
    return { success: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    logger.error("[Email] Error sending shop owner notification", { error: message, orderId: order.id });
    return { success: false, error: message };
  }
}

// ===== CRM SENAL EMAILS (paga y señal cobrada por Stripe desde el CRM DAMAR) =====

export interface CrmSenalOwnerEmailInput {
  rentalId: number;
  clientName: string;
  boatName: string;
  dateLabel: string;
  amountCents: number;
  clientEmail?: string;
}

export interface CrmSenalClientEmailInput {
  to: string;
  lang: "es" | "en";
  clientName: string;
  boatName: string;
  dateLabel: string;
  amountCents: number;
}

/** Owner notification for a señal collected via Stripe (always in Spanish). */
export async function sendCrmSenalOwnerNotification(
  input: CrmSenalOwnerEmailInput,
): Promise<EmailResult> {
  if (!initSendGrid()) {
    logger.info("SendGrid not configured, skipping señal owner notification");
    return { success: false, error: "SendGrid not configured" };
  }

  const ownerEmail = process.env.OWNER_EMAIL || "costabravarentaboat@gmail.com";
  const amount = formatEuros(input.amountCents);

  const content = `
    ${emailHeading("Señal cobrada por Stripe", 1)}
    ${emailParagraph("La reserva ya está marcada como prereserva con señal en el CRM. No hay nada que comprobar en el banco.")}
    ${emailDataRows([
      { label: "Cliente", value: emailEsc(input.clientName || "(sin nombre)") },
      { label: "Barco", value: emailEsc(input.boatName || "(sin barco)") },
      { label: "Fecha", value: emailEsc(input.dateLabel || "(sin fecha)") },
      { label: "Reserva", value: `#${input.rentalId}` },
      { label: "Señal cobrada", value: amount, strong: true },
    ])}
    ${input.clientEmail ? emailButton({ href: `mailto:${input.clientEmail}`, label: "Responder al cliente" }) : ""}
  `;

  try {
    await sendgridBreaker.call(() => sgMail.send({
      to: ownerEmail,
      from: { email: getFromEmail(), name: "Costa Brava Rent a Boat - CRM" },
      ...(input.clientEmail
        ? { replyTo: { email: input.clientEmail, name: input.clientName || "Cliente" } }
        : {}),
      subject: `[SEÑAL] ${input.clientName || "Cliente"} · ${amount} · ${input.boatName} ${input.dateLabel}`,
      html: emailWrapper(content),
      text: [
        `Señal cobrada por Stripe: ${amount}`,
        `Cliente: ${input.clientName || "(sin nombre)"}`,
        `Barco: ${input.boatName} - ${input.dateLabel}`,
        `Reserva #${input.rentalId} marcada como prereserva con señal en el CRM.`,
      ].join("\n"),
    }));
    logger.info("[Email] Señal owner notification sent", { to: ownerEmail, rentalId: input.rentalId });
    return { success: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    logger.error("[Email] Error sending señal owner notification", { error: message, rentalId: input.rentalId });
    return { success: false, error: message };
  }
}

// The CRM derives the customer language from the phone prefix as es/en only
// (phoneLang), so this template deliberately covers just those two. The copy
// promises nothing beyond the payment itself: the rest plus the security
// deposit are settled at the port, per the canonical booking model.
const SENAL_CLIENT_STRINGS: Record<"es" | "en", {
  subject: string; title: string; intro: (name: string) => string;
  boat: string; date: string; paid: string;
  rest: string; questions: string;
}> = {
  es: {
    subject: "Señal recibida: tu reserva está confirmada",
    title: "Reserva confirmada",
    intro: (name) => `Hola ${name}, hemos recibido tu señal y tu reserva queda confirmada.`,
    boat: "Barco",
    date: "Fecha",
    paid: "Señal pagada",
    rest: "El resto del alquiler y la fianza se abonan el día de la salida en el puerto de Blanes.",
    questions: "Si tienes cualquier duda, escríbenos por WhatsApp.",
  },
  en: {
    subject: "Deposit received: your booking is confirmed",
    title: "Booking confirmed",
    intro: (name) => `Hello ${name}, we have received your deposit and your booking is confirmed.`,
    boat: "Boat",
    date: "Date",
    paid: "Deposit paid",
    rest: "The remaining balance and the security deposit are settled on departure day at the port of Blanes.",
    questions: "If you have any questions, message us on WhatsApp.",
  },
};

// El perdedor de una carrera de links rivales (o un pago duplicado) recibe su dinero de
// vuelta automáticamente; este email se lo cuenta antes de que pregunte. Sin promesas
// extra: importe íntegro devuelto y un canal para buscar otra fecha.
const SENAL_REFUND_STRINGS: Record<"es" | "en", {
  subject: string; title: string; intro: (name: string) => string;
  refunded: string; timing: string; questions: string;
}> = {
  es: {
    subject: "Te hemos devuelto tu pago: la fecha ya no estaba disponible",
    title: "Pago devuelto",
    intro: (name) => `Hola ${name}, justo antes de completarse tu pago la fecha quedó confirmada por otra reserva, así que no hemos podido asignártela.`,
    refunded: "Importe devuelto",
    timing: "La devolución es íntegra y automática; según tu banco puede tardar de 1 a 5 días laborables en reflejarse.",
    questions: "Si quieres, escríbenos por WhatsApp y te buscamos otra fecha u otro barco.",
  },
  en: {
    subject: "Your payment has been refunded: the date was no longer available",
    title: "Payment refunded",
    intro: (name) => `Hello ${name}, right before your payment completed the date was confirmed by another booking, so we could not assign it to you.`,
    refunded: "Amount refunded",
    timing: "The refund is full and automatic; depending on your bank it may take 1 to 5 business days to show up.",
    questions: "Message us on WhatsApp and we will find you another date or boat.",
  },
};

export interface CrmSenalRefundEmailInput {
  to: string;
  lang: "es" | "en";
  clientName: string;
  boatName: string;
  dateLabel: string;
  amountCents: number;
}

/** Tells the payer their redundant señal was auto-refunded. Best-effort: callers must .catch(). */
export async function sendCrmSenalRefundNotification(
  input: CrmSenalRefundEmailInput,
): Promise<EmailResult> {
  if (!initSendGrid()) {
    logger.info("SendGrid not configured, skipping señal refund notification");
    return { success: false, error: "SendGrid not configured" };
  }

  const s = SENAL_REFUND_STRINGS[input.lang] ?? SENAL_REFUND_STRINGS.es;
  const amount = formatEuros(input.amountCents);

  const content = `
    ${emailHeading(emailEsc(s.title), 1)}
    ${emailParagraph(emailEsc(s.intro(input.clientName || "")))}
    ${emailDataRows([
      ...(input.boatName ? [{ label: input.lang === "en" ? "Boat" : "Barco", value: emailEsc(input.boatName) }] : []),
      ...(input.dateLabel ? [{ label: input.lang === "en" ? "Date" : "Fecha", value: emailEsc(input.dateLabel) }] : []),
      { label: emailEsc(s.refunded), value: amount, strong: true },
    ])}
    ${emailParagraph(emailEsc(s.timing))}
    ${emailParagraph(emailEsc(s.questions))}
    ${emailButton({ href: "https://wa.me/34611500372", label: "WhatsApp" })}
  `;

  const text = [
    s.title,
    "",
    s.intro(input.clientName || ""),
    `${s.refunded}: ${amount}`,
    "",
    s.timing,
    s.questions,
  ].join("\n");

  try {
    await sendgridBreaker.call(() => sgMail.send({
      to: input.to,
      from: { email: getFromEmail(), name: "Costa Brava Rent a Boat" },
      replyTo: { email: "info@costabravarentaboat.com", name: "Costa Brava Rent a Boat" },
      subject: s.subject,
      html: emailWrapper(content, s.intro(input.clientName || ""), input.lang),
      text,
    }));
    logger.info("[Email] Señal refund notification sent", { to: input.to });
    return { success: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    logger.error("[Email] Error sending señal refund notification", { error: message });
    return { success: false, error: message };
  }
}

/** Customer confirmation for a señal paid via Stripe. Best-effort: callers must .catch(). */
export async function sendCrmSenalClientConfirmation(
  input: CrmSenalClientEmailInput,
): Promise<EmailResult> {
  if (!initSendGrid()) {
    logger.info("SendGrid not configured, skipping señal client confirmation");
    return { success: false, error: "SendGrid not configured" };
  }

  const s = SENAL_CLIENT_STRINGS[input.lang] ?? SENAL_CLIENT_STRINGS.es;
  const amount = formatEuros(input.amountCents);

  const content = `
    ${emailHeading(emailEsc(s.title), 1)}
    ${emailParagraph(emailEsc(s.intro(input.clientName || "")))}
    ${emailDataRows([
      { label: emailEsc(s.boat), value: emailEsc(input.boatName) },
      { label: emailEsc(s.date), value: emailEsc(input.dateLabel) },
      { label: emailEsc(s.paid), value: amount, strong: true },
    ])}
    ${emailCallout({ tone: "neutral", title: "", body: emailEsc(s.rest) })}
    ${emailParagraph(emailEsc(s.questions))}
    ${emailButton({ href: "https://wa.me/34611500372", label: "WhatsApp" })}
  `;

  const text = [
    s.title,
    "",
    s.intro(input.clientName || ""),
    `${s.boat}: ${input.boatName}`,
    `${s.date}: ${input.dateLabel}`,
    `${s.paid}: ${amount}`,
    "",
    s.rest,
    s.questions,
  ].join("\n");

  try {
    await sendgridBreaker.call(() => sgMail.send({
      to: input.to,
      from: { email: getFromEmail(), name: "Costa Brava Rent a Boat" },
      replyTo: { email: "info@costabravarentaboat.com", name: "Costa Brava Rent a Boat" },
      subject: s.subject,
      html: emailWrapper(content, s.intro(input.clientName || ""), input.lang),
      text,
    }));
    logger.info("[Email] Señal client confirmation sent", { to: input.to });
    return { success: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    logger.error("[Email] Error sending señal client confirmation", { error: message });
    return { success: false, error: message };
  }
}


// ===== SITE ACCOUNT: ACCESS LINK =====

const ACCOUNT_LINK_STRINGS: Record<string, { subject: string; title: string; intro: (n: string) => string; cta: string; expires: string; ignore: string }> = {
  es: {
    subject: "Tu enlace de acceso a Costa Brava Rent a Boat",
    title: "Confirma tu correo y entra",
    intro: (n) => `Hola ${n}, pulsa el botón para confirmar tu correo y entrar en tu cuenta.`,
    cta: "Entrar en mi cuenta",
    expires: "El enlace sirve una sola vez y caduca en 1 hora.",
    ignore: "Si no has sido tú, ignora este mensaje: nadie entrará sin el enlace.",
  },
  en: {
    subject: "Your sign-in link for Costa Brava Rent a Boat",
    title: "Confirm your email and sign in",
    intro: (n) => `Hi ${n}, press the button to confirm your email and sign in to your account.`,
    cta: "Go to my account",
    expires: "The link works once and expires in 1 hour.",
    ignore: "If this wasn't you, ignore this message: nobody can get in without the link.",
  },
};

export async function sendAccountLinkEmail(input: {
  to: string;
  firstName: string;
  url: string;
  lang: string;
}): Promise<EmailResult> {
  if (!initSendGrid()) {
    logger.info("SendGrid not configured, skipping account link email");
    return { success: false, error: "SendGrid not configured" };
  }
  const s = ACCOUNT_LINK_STRINGS[input.lang] ?? ACCOUNT_LINK_STRINGS.es;
  const name = emailEsc(input.firstName);
  const content = `
    ${emailHeading(emailEsc(s.title), 1)}
    ${emailParagraph(s.intro(name))}
    ${emailButton({ href: input.url, label: emailEsc(s.cta) })}
    ${emailParagraph(emailEsc(s.expires))}
    ${emailParagraph(emailEsc(s.ignore))}
  `;
  try {
    await sendgridBreaker.call(() => sgMail.send({
      to: input.to,
      from: { email: getFromEmail(), name: "Costa Brava Rent a Boat" },
      replyTo: { email: "info@costabravarentaboat.com", name: "Costa Brava Rent a Boat" },
      subject: s.subject,
      html: emailWrapper(content, s.intro(name), input.lang),
      text: `${s.title}\n\n${s.intro(input.firstName)}\n${input.url}\n\n${s.expires}\n${s.ignore}`,
    }));
    logger.info("[Email] Account link sent");
    return { success: true };
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    logger.error("[Email] Error sending account link", { error: message });
    return { success: false, error: message };
  }
}
