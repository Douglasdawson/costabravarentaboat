/**
 * Copy of the course plans shown on the titulin pillar (es/ca/en): prices by group size, what else you get and the
 * small print. The WORDS are the school's own (`planesCopy.ts` and `planesTiersCopy.ts` in its repo):
 * change them THERE first and then here; `gemela.test.ts` fails if they drift. The only text of this site is `lead`,
 * which says whose prices these are and that nothing can be booked yet.
 *
 * It lives here and not in i18n because the school exists in three languages (see `escolaNauticaHub.ts`, which also
 * holds the figures: `SCHOOL_PRICES`). Placeholders: {amount} {each} {max} {club} {amigo} {tope}.
 */
import type { SchoolHubLang } from "./i18n-routes";

/** Waiting-list discount and the cap of the course discounts (school: DESCUENTO_LISTA_ESPERA, TOPE_DESCUENTO_CURSO). */
export const SCHOOL_WAITLIST_DISCOUNT = 0.1;
export const SCHOOL_DISCOUNT_CAP = 0.3;
export const SCHOOL_GROUP_MAX = 6;

export type SchoolPerkIcon = "date" | "organizer" | "priority" | "rental" | "meal" | "gift";

export interface SchoolToteCopy {
  title: string;
  text: string;
  close: string;
  prev: string;
  next: string;
  views: Array<{ label: string; alt: string }>;
}

export interface SchoolPlansCopy {
  /** Two lines beside the 10 % of the hero. */
  heroBadge: string[];
  title: string;
  lead: string;
  daysLabel: string;
  days: string[];
  common: { theory: string; practice: string; licence: string };
  solo: { name: string; summary: string };
  duo: { name: string; summary: string; people: string };
  group: { name: string; summary: string; boat: string };
  best: string;
  from: string;
  perPerson: string;
  groupLine: string;
  saving: string;
  total: { solo: string; pair: string; group: string };
  early: { one: string; many: string };
  block: {
    title: string;
    rental: { pct: string; first: string; where: string; then: string; link: string };
    tote: { title: string; text: string; link: string };
    apart: { title: string; text: string };
    pending: { title: string; text: string; club: string };
    later: { title: string; text: string };
  };
  friend: { question: string; answer: string };
  footnote: string;
  accountNote: string;
  tote: SchoolToteCopy;
  groupExtras: {
    title: string;
    /** Width of the title in em (Clash 600), so it fits one line on a phone. */
    titleK: number;
    more: string;
    close: string;
    items: Array<{ icon: SchoolPerkIcon; title: string; text: string; status?: string }>;
  };
}

const COPY: Record<SchoolHubLang, SchoolPlansCopy> = {
  es: {
    heroBadge: ["de descuento", "antes de abrir"],
    title: "Precios y opciones del curso",
    lead: "Son los de Escola Nàutica Blanes, nuestra escuela. Todavía no está autorizada: los precios son los previstos y hoy no se puede reservar.",
    daysLabel: "Días del curso",
    days: ["Entre semana", "Fin de semana"],
    common: {
      theory: "2 h de teoría presencial",
      practice: "4 h de prácticas con un profesor habilitado",
      licence: "¡Licencia conseguida! Y\u00a0sin\u00a0examen",
    },
    solo: {
      name: "Individual",
      summary: "Para hacerlo tú solo.",
    },
    duo: {
      name: "Pack Dúo",
      summary: "Para hacerlo en pareja o con un amigo.",
      people: "Los dos, en la misma sesión",
    },
    group: {
      name: "Grupo Privado",
      summary: "Para un grupo de amigos, familia o compañeros.",
      boat: "Experiencia 100\u00a0% privada",
    },
    best: "Mejor precio por persona",
    from: "desde",
    perPerson: "por persona",
    groupLine: "{each} por persona si sois {max}",
    saving: "Ahorras {amount}",
    total: {
      solo: "{amount} en total",
      pair: "{amount} en total para dos",
      group: "{amount} en total, hasta {max} personas",
    },
    early: {
      one: "si te apuntas antes de abrir",
      many: "si os apuntáis antes de abrir",
    },
    block: {
      title: "Y además, con el curso",
      rental: {
        pct: "15\u00a0%",
        first: "en tu primer alquiler",
        where: "Con tu licencia, en los barcos de Costa Brava Rent a Boat.",
        then: "En los siguientes, un 10\u00a0% de por vida.",
        link: "Ver los barcos",
      },
      tote: {
        title: "Tote bag de regalo",
        text: "Una para cada alumno.",
        link: "Ver fotos",
      },
      apart: {
        title: "Se paga aparte",
        text: "El reconocimiento psicofísico. Se hace en un centro de reconocimiento de conductores, vale 2 años y no lo gestiona la escuela.",
      },
      pending: {
        title: "Por confirmar",
        text: "Menú de mediodía en el restaurante Port de Blanes con precio para alumnos, y descuento y prioridad para entrar en el {club}.",
        club: "Boat Club",
      },
      later: {
        title: "Más adelante",
        text: "Recibir la licencia en casa y regalar el curso con un bono. Hoy no se venden.",
      },
    },
    friend: {
      question: "¿Vienes de parte de un amigo?",
      answer: "Otro {amigo}. Los descuentos se suman, hasta un {tope}.",
    },
    footnote:
      "Precios previstos para el lanzamiento, IVA incluido. Te lo confirmamos todo por escrito antes de que pagues nada. Hoy no se puede reservar: apúntate a la lista de espera.",
    accountNote:
      "Para usar los descuentos tendrás que crearte una cuenta: ahí estarán todas tus ventajas.",
    tote: {
      title: "Tu tote bag de regalo",
      text: "Bolsa de tela azul royal con la ilustración Costa Brava Culture, de la tienda de Costa Brava Rent a Boat. Para la playa, la compra o el día de barco.",
      close: "Cerrar",
      prev: "Foto anterior",
      next: "Foto siguiente",
      views: [
        {
          label: "Ver en la calle",
          alt: "Tote bag Costa Brava Culture azul royal, en la calle",
        },
        {
          label: "Ver delante",
          alt: "Tote bag Costa Brava Culture azul royal, vista de frente",
        },
      ],
    },
    groupExtras: {
      title: "Además, solo en el Grupo Privado",
      titleK: 16.41,
      more: "Ver las 6 ventajas del grupo",
      close: "Cerrar",
      items: [
        {
          icon: "date",
          title: "Elegís la fecha y la hora",
          text: "Dentro de entre semana o de fin de semana, y la cambiamos sin coste si el tiempo no acompaña.",
          status: "Por confirmar",
        },
        {
          icon: "organizer",
          title: "Una persona organiza al grupo",
          text: "Desde su cuenta ve quién ha pagado y quién falta.",
          status: "Próximamente",
        },
        {
          icon: "priority",
          title: "Prioridad en las primeras fechas",
          text: "Los grupos eligen fecha antes cuando abramos la primera convocatoria.",
        },
        {
          icon: "rental",
          title: "Primer alquiler con descuento",
          text: "Para celebrar la licencia, cada alumno tiene un 15\u00a0% de descuento en su primer alquiler con Costa Brava Rent a Boat.",
        },
        {
          icon: "meal",
          title: "Menú de mediodía en el Port de Blanes",
          text: "Mesa para el grupo, con precio especial para alumnos.",
          status: "Por confirmar",
        },
        {
          icon: "gift",
          title: "Bono regalo para el grupo",
          text: "Cumpleaños, despedidas: el curso, para regalarlo.",
          status: "Próximamente",
        },
      ],
    },
  },
  ca: {
    heroBadge: ["de descompte", "abans d'obrir"],
    title: "Preus i opcions del curs",
    lead: "Són els d'Escola Nàutica Blanes, la nostra escola. Encara no està autoritzada: els preus són els previstos i avui no es pot reservar.",
    daysLabel: "Dies del curs",
    days: ["Entre setmana", "Cap de setmana"],
    common: {
      theory: "2 h de teoria presencial",
      practice: "4 h de pràctiques amb un professor habilitat",
      licence: "Llicència aconseguida! I\u00a0sense\u00a0examen",
    },
    solo: {
      name: "Individual",
      summary: "Per fer-ho tu sol.",
    },
    duo: {
      name: "Pack Dúo",
      summary: "Per fer-ho en parella o amb un amic.",
      people: "Els dos, a la mateixa sessió",
    },
    group: {
      name: "Grup Privat",
      summary: "Per a un grup d'amics, família o companys.",
      boat: "Experiència 100\u00a0% privada",
    },
    best: "Millor preu per persona",
    from: "des de",
    perPerson: "per persona",
    groupLine: "{each} per persona si sou {max}",
    saving: "Estalvies {amount}",
    total: {
      solo: "{amount} en total",
      pair: "{amount} en total per a dos",
      group: "{amount} en total, fins a {max} persones",
    },
    early: {
      one: "si t'apuntes abans d'obrir",
      many: "si us apunteu abans d'obrir",
    },
    block: {
      title: "I a més, amb el curs",
      rental: {
        pct: "15\u00a0%",
        first: "en el teu primer lloguer",
        where: "Amb la teva llicència, en els vaixells de Costa Brava Rent a Boat.",
        then: "En els següents, un 10\u00a0% per a tota la vida.",
        link: "Veure els vaixells",
      },
      tote: {
        title: "Tote bag de regal",
        text: "Una per a cada alumne.",
        link: "Veure fotos",
      },
      apart: {
        title: "Es paga a part",
        text: "El reconeixement psicofísic. Es fa en un centre de reconeixement de conductors, val 2 anys i no el gestiona l'escola.",
      },
      pending: {
        title: "Per confirmar",
        text: "Menú de migdia al restaurant Port de Blanes amb preu per a alumnes, i descompte i prioritat per entrar al {club}.",
        club: "Boat Club",
      },
      later: {
        title: "Més endavant",
        text: "Rebre la llicència a casa i regalar el curs amb un bo. Avui no es venen.",
      },
    },
    friend: {
      question: "Vens de part d'un amic?",
      answer: "Un altre {amigo}. Els descomptes se sumen, fins a un {tope}.",
    },
    footnote:
      "Preus previstos per al llançament, IVA inclòs. T'ho confirmem tot per escrit abans que paguis res. Avui no es pot reservar: apunta't a la llista d'espera.",
    accountNote:
      "Per fer servir els descomptes hauràs de crear-te un compte: allà hi tindràs totes les teves avantatges.",
    tote: {
      title: "La teva tote bag de regal",
      text: "Bossa de tela blau royal amb la il·lustració Costa Brava Culture, de la botiga de Costa Brava Rent a Boat. Per a la platja, la compra o el dia de vaixell.",
      close: "Tanca",
      prev: "Foto anterior",
      next: "Foto següent",
      views: [
        {
          label: "Veure al carrer",
          alt: "Tote bag Costa Brava Culture blau royal, al carrer",
        },
        {
          label: "Veure davant",
          alt: "Tote bag Costa Brava Culture blau royal, vista de front",
        },
      ],
    },
    groupExtras: {
      title: "A més, només al Grup Privat",
      titleK: 13.83,
      more: "Veure els 6 avantatges del grup",
      close: "Tanca",
      items: [
        {
          icon: "date",
          title: "Trieu la data i l'hora",
          text: "Dins d'entre setmana o de cap de setmana, i la canviem sense cost si el temps no acompanya.",
          status: "Per confirmar",
        },
        {
          icon: "organizer",
          title: "Una persona organitza el grup",
          text: "Des del seu compte veu qui ha pagat i qui falta.",
          status: "Aviat",
        },
        {
          icon: "priority",
          title: "Prioritat en les primeres dates",
          text: "Els grups trien data abans quan obrim la primera convocatòria.",
        },
        {
          icon: "rental",
          title: "Primer lloguer amb descompte",
          text: "Per celebrar la llicència, cada alumne té un 15\u00a0% de descompte en el seu primer lloguer amb Costa Brava Rent a Boat.",
        },
        {
          icon: "meal",
          title: "Menú de migdia al Port de Blanes",
          text: "Taula per al grup, amb preu especial per a alumnes.",
          status: "Per confirmar",
        },
        {
          icon: "gift",
          title: "Bo regal per al grup",
          text: "Aniversaris, comiats: el curs, per regalar-lo.",
          status: "Aviat",
        },
      ],
    },
  },
  en: {
    heroBadge: ["off if you join", "before we open"],
    title: "Course prices and options",
    lead: "They are those of Escola Nàutica Blanes, our own school. It is not authorised yet: the prices are the expected ones and you can't book today.",
    daysLabel: "Course days",
    days: ["Weekdays", "Weekends"],
    common: {
      theory: "2 h of in-person theory",
      practice: "4 h of practice with a licensed instructor",
      licence: "Licence achieved! And\u00a0no\u00a0exam",
    },
    solo: {
      name: "Individual",
      summary: "To do it on your own.",
    },
    duo: {
      name: "Pack Dúo",
      summary: "To do it as a couple or with a friend.",
      people: "Both of you, in the same session",
    },
    group: {
      name: "Private Group",
      summary: "For a group of friends, family or colleagues.",
      boat: "A 100\u00a0% private experience",
    },
    best: "Best price per person",
    from: "from",
    perPerson: "per person",
    groupLine: "{each} per person if there are {max} of you",
    saving: "You save {amount}",
    total: {
      solo: "{amount} in total",
      pair: "{amount} in total for two",
      group: "{amount} in total, up to {max} people",
    },
    early: {
      one: "if you sign up before we open",
      many: "if you sign up before we open",
    },
    block: {
      title: "And with the course, you also get",
      rental: {
        pct: "15\u00a0%",
        first: "off your first rental",
        where: "With your licence, on Costa Brava Rent a Boat's boats.",
        then: "After that, 10\u00a0% off for life.",
        link: "See the boats",
      },
      tote: {
        title: "Free tote bag",
        text: "One for every student.",
        link: "See photos",
      },
      apart: {
        title: "Paid separately",
        text: "The medical certificate. You get it at a driver medical centre, it is valid for 2 years and the school does not arrange it.",
      },
      pending: {
        title: "To be confirmed",
        text: "Set lunch at the Port de Blanes restaurant with a student price, and a discount and priority to join the {club}.",
        club: "Boat Club",
      },
      later: {
        title: "Later on",
        text: "Getting your licence by post and giving the course as a gift voucher. Not on sale yet.",
      },
    },
    friend: {
      question: "Coming recommended by a friend?",
      answer: "Another {amigo} off. Discounts add up, to a maximum of {tope}.",
    },
    footnote:
      "Expected prices for launch, VAT included. We confirm everything in writing before you pay anything. You can't book yet: join the waitlist.",
    accountNote:
      "To use the discounts you will need to create an account: all your perks will be kept there.",
    tote: {
      title: "Your free tote bag",
      text: "Royal blue canvas bag with the Costa Brava Culture illustration, from the Costa Brava Rent a Boat shop. For the beach, the shopping or a day on the boat.",
      close: "Close",
      prev: "Previous photo",
      next: "Next photo",
      views: [
        {
          label: "See it in the street",
          alt: "Royal blue Costa Brava Culture tote bag, in the street",
        },
        {
          label: "See the front",
          alt: "Royal blue Costa Brava Culture tote bag, front view",
        },
      ],
    },
    groupExtras: {
      title: "Plus, only in the Private Group",
      titleK: 14.52,
      more: "See the 6 group perks",
      close: "Close",
      items: [
        {
          icon: "date",
          title: "You pick the date and time",
          text: "Within weekdays or weekends, and we move it at no cost if the weather doesn't cooperate.",
          status: "To be confirmed",
        },
        {
          icon: "organizer",
          title: "One person organises the group",
          text: "From their account they see who has paid and who hasn't.",
          status: "Coming soon",
        },
        {
          icon: "priority",
          title: "Priority on the first dates",
          text: "Groups choose their date first when we open the first course.",
        },
        {
          icon: "rental",
          title: "First rental, discounted",
          text: "To celebrate your licence, every student gets 15\u00a0% off their first rental with Costa Brava Rent a Boat.",
        },
        {
          icon: "meal",
          title: "Midday menu at Port de Blanes",
          text: "A table for the group, with a special price for students.",
          status: "To be confirmed",
        },
        {
          icon: "gift",
          title: "Gift voucher for the group",
          text: "Birthdays, send-offs: the course, as a gift.",
          status: "Coming soon",
        },
      ],
    },
  },
};

/** The plans copy, or null in a language the school does not have. */
export const schoolPlansCopy = (lang: string): SchoolPlansCopy | null =>
  COPY[lang as SchoolHubLang] ?? null;
