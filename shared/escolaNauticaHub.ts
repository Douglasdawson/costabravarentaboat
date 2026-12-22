/**
 * Copy of the Escola Nàutica Blanes hub (`/es/escuela-nautica-blanes`, `/ca/escola-nautica-blanes`,
 * `/en/nautical-school-blanes`): the school's course page inside this site.
 *
 * ONE source for everything a visitor or a crawler reads of that page: the React page, the SSR
 * `<title>`/description, the crawler body (`bodyFallback`) and the JSON-LD all read `COPY`, so the
 * server and the client cannot drift apart (there is no seo-config entry on purpose).
 *
 * It lives here and not in i18n for the same reason as `escolaNauticaLinks.ts`:
 * `scripts/validate-translations.ts` demands every es.ts key in the 8 languages, and this page
 * exists in three. The `Record<SchoolHubLang, ...>` type IS the gate: a language that is not in
 * `SCHOOL_HUB_SLUGS` has no copy, no URL and a real 404 (see `shared/i18n-routes.ts`).
 *
 * The school's rules are the sister site's, and `shared/escolaNauticaLinks.test.ts` polices this file:
 *  - FUTURE tense for anything the school does ("impartirá", "will teach"), with its status first.
 *    The AGR163 is unresolved: it does not run courses nor certify anything yet.
 *  - No opening date, no places, no claim that it is authorised. The only prices are the six EXPECTED ones
 *    the school publishes (`SCHOOL_PRICES`), always next to "you cannot book yet".
 *  - The only call to action is the waiting list (no sale, no payment).
 * The copy is adapted from the school's own public pages (course and FAQ), not invented here.
 * Never write the school's domain or e-mail in this file: the domain test allows it only in the
 * link module.
 */
import { SCHOOL_MAILBOX } from "./escolaNauticaLinks";
import { SCHOOL_PROGRAM, type SchoolProgramCopy } from "./escolaNauticaHubProgram";
import { getSchoolHubPath, type SchoolHubLang } from "./i18n-routes";

export interface SchoolHubCopy {
  seoTitle: string;
  seoDescription: string;
  /** Breadcrumb names (and the label of internal links to this page). */
  crumbHome: string;
  crumbHub: string;
  hero: { title: string; subtitle: string; cta: string };
  /** The limits of the licence, in one strip. */
  facts: string[];
  status: { title: string; callout: string; body: string };
  course: { title: string; intro: string; steps: Array<{ title: string; text: string }> };
  /** Expected prices: `plans` in the order of `SCHOOL_PRICES`, where the figures live. */
  prices: {
    title: string;
    note: string;
    planColumn: string;
    weekday: string;
    weekend: string;
    plans: Array<{ name: string; desc: string }>;
    details: Array<{ title: string; desc: string }>;
    siteLink: string;
  };
  requirements: { title: string; items: Array<{ title: string; desc: string }> };
  allows: { title: string; body: string; pillarLink: string };
  /** How to reach Blanes from the two towns the school will serve (Lloret de Mar, Malgrat de Mar). */
  towns: { title: string; intro: string; items: Array<{ title: string; desc: string }> };
  /** The visitor's version of the course: what to bring, what the licence is not. */
  tourists: { title: string; lead: string; blocks: Array<{ title: string; items: string[] }> };
  faqTitle: string;
  faq: Array<{ q: string; a: string }>;
  /** "Trae a un amigo" and the early-bird conditions, in the school's own words (see the module). */
  program: SchoolProgramCopy;
  /** First layer of the data-protection notice, next to the form. */
  dataInfo: { title: string; items: Array<{ title: string; desc: string }> };
  form: {
    title: string;
    intro: string;
    name: string;
    email: string;
    phone: string;
    ref: string;
    optional: string;
    consent: string;
    privacyLink: string;
    submit: string;
    submitting: string;
    errors: {
      name: string;
      email: string;
      phone: string;
      consent: string;
      send: string;
      tooMany: string;
    };
    whatsapp: string;
    success: {
      title: string;
      body: string;
      refNotApplied: string;
      /** The school's text that introduces the code and the 10 % early bird, shown with the code it returns. */
      yourCode: string;
      earlyBird: string;
    };
  };
}

/**
 * Expected prices (EUR, VAT included) of Individual, Pack Dúo and Grupo Privado. Same figures as the school's
 * `client/src/components/nueva/precios.ts`; `gemela.test.ts` fails if they drift.
 */
export const SCHOOL_PRICES = [
  { weekday: 160, weekend: 180 },
  { weekday: 280, weekend: 320 },
  { weekday: 750, weekend: 850 },
] as const;

export const schoolPrice = (lang: SchoolHubLang, amount: number): string =>
  lang === "en" ? `€${amount}` : `${amount}\u00a0€`;

const RAW_COPY: Record<SchoolHubLang, SchoolHubCopy> = {
  es: {
    seoTitle: "Escola Nàutica Blanes: escuela náutica y Licencia de Navegación",
    seoDescription:
      "Escola Nàutica Blanes: curso de Licencia de Navegación en un día y sin examen, con precios previstos desde 160 €. Aún sin autorizar: lista de espera.",
    crumbHome: "Inicio",
    crumbHub: "Escola Nàutica Blanes",
    hero: {
      title: "Escola Nàutica Blanes: el curso de la Licencia de Navegación",
      subtitle:
        "Todavía no está autorizada: hoy no hay matrícula ni fechas, solo precios previstos. Cuando lo esté, impartirá el curso en el puerto de Blanes, en un solo día. Deja tu correo en la lista de espera y te avisamos.",
      cta: "Apuntarme a la lista de espera",
    },
    facts: ["Hasta 6 m de eslora", "Hasta 2 millas de un puerto", "Un solo día", "Sin examen"],
    status: {
      title: "Escuela náutica en Blanes: en qué punto está",
      callout:
        "Escola Nàutica Blanes está en trámite de autorización. Hasta que la obtenga no hay matrícula abierta, ni fechas, ni plazas, y los precios publicados son los previstos, no los definitivos: lo único abierto es la lista de espera.",
      body: "Es la escuela náutica de DAMAR COSTA BRAVA S.L., la misma empresa que Costa Brava Rent a Boat, y tendrá su base en el mismo puerto de Blanes. Se dedicará solo a la Licencia de Navegación.",
    },
    course: {
      title: "Cómo será el curso",
      intro:
        "Seis horas en un solo día, en el puerto de Blanes. Estos son los tres tramos, en este orden.",
      steps: [
        {
          title: "Teoría (2 h)",
          text: "Seguridad, balizamiento, reglas de paso y emergencias: lo que se usa a dos millas. Será presencial, porque la Generalitat exige que la teoría de la licencia sea presencial.",
        },
        {
          title: "Prácticas a bordo (4 h)",
          text: "Maniobra, gobierno y fondeo en una lancha, con un patrón con titulación profesional (PPER), como exige la norma.",
        },
        {
          title: "Licencia (el mismo día)",
          text: "La escuela certificará la formación y expedirá la licencia bajo su responsabilidad. Sin examen ni convocatorias.",
        },
      ],
    },
    prices: {
      title: "Precios previstos del curso",
      note: "Precios previstos para el lanzamiento, IVA incluido. Te lo confirmamos todo por escrito antes de que pagues nada. Hoy no se puede reservar: apúntate a la lista de espera.",
      planColumn: "Opción",
      weekday: "Entre semana",
      weekend: "Fin de semana",
      plans: [
        { name: "Individual", desc: "Por persona." },
        { name: "Pack Dúo", desc: "Precio para dos, en pareja o con un amigo." },
        { name: "Grupo Privado", desc: "Precio para todo el grupo, hasta 6 personas." },
      ],
      details: [
        {
          title: "Incluido",
          desc: "2 h de teoría presencial, 4 h de prácticas, la licencia y una tote bag de regalo para cada alumno.",
        },
        {
          title: "No incluido",
          desc: "El reconocimiento médico, que el alumno paga en el centro donde se lo haga.",
        },
        {
          title: "Ventajas de ser alumno",
          desc: "15\u00a0% de descuento en tu primer alquiler con Costa Brava Rent a Boat y 10\u00a0% de descuento de por vida en tus alquileres.",
        },
      ],
      siteLink: "Ver la web de la escuela",
    },
    requirements: {
      title: "Lo que hace falta",
      items: [
        { title: "18 años", desc: "O 16 y 17 con el consentimiento por escrito de los tutores." },
        {
          title: "Reconocimiento psicofísico",
          desc: "En un centro de reconocimiento de conductores, el mismo tipo de centro donde se renueva el carnet. Corre a cargo del alumno y vale dos años.",
        },
        {
          title: "DNI o NIE en vigor",
          desc: "Es lo que va en la licencia. Nada más: ni experiencia previa ni saber nadar.",
        },
      ],
    },
    allows: {
      title: "Lo que permite la licencia",
      body: "Gobernar embarcaciones de motor de hasta 6 metros de eslora, a un máximo de 2 millas de un puerto o lugar de abrigo y solo de día, o una moto de agua de clase C de menos de 55 CV. No caduca. Desde el 1 de octubre de 2026 es también lo mínimo que pide la ley para alquilar una lancha a motor.",
      pillarLink: "Qué es el titulín y qué barcos puedes alquilar con él",
    },
    towns: {
      title: "Desde Lloret de Mar y Malgrat de Mar",
      intro:
        "El curso se dará en el puerto de Blanes, a unos 15 minutos de Lloret de Mar y a unos 10 de Malgrat de Mar. Las prácticas son en el mar, así que el sitio lo marca el barco: saldrá del pantalán de Blanes.",
      items: [
        {
          title: "Desde Lloret de Mar (unos 15 minutos)",
          desc: "Por la carretera de la costa, la GI-682, son unos 15 minutos hasta el puerto de Blanes, con aparcamiento junto al pantalán. También hay autobús entre Lloret y Blanes durante todo el día. Si vienes de Fenals o de Santa Clotilde, la salida por la costa es la más directa.",
        },
        {
          title: "Desde Malgrat de Mar (unos 10 minutos)",
          desc: "Son unos 10 minutos por la N-II, cruzando el Tordera; el puerto está al final del paseo de Blanes, con aparcamiento junto al pantalán. En tren, el Rodalies R1 llega a Blanes en una parada desde Malgrat, y la estación queda a un par de kilómetros del puerto.",
        },
      ],
    },
    tourists: {
      title: "Si vienes de vacaciones",
      lead: "Seis horas en el puerto de Blanes, sin examen, y la Licencia de Navegación será tuya. Desde ese momento podrás alquilar una lancha de hasta 6 metros cualquier día de tus vacaciones. No hace falta vivir en España: basta con el pasaporte, y el curso se podrá hacer también en inglés.",
      blocks: [
        {
          title: "Por qué ahora hace falta",
          items: [
            "Desde el 1 de octubre de 2026 (RD 1188/2025), alquilar una lancha a motor en España exige título náutico, también las pequeñas que antes se alquilaban sin él. Si en tu país no tienes ninguna titulación, la Licencia de Navegación es la forma más corta de cumplirlo: un día y sin examen.",
          ],
        },
        {
          title: "Lo que tienes que traer",
          items: [
            "Pasaporte o documento de identidad en vigor. No hace falta NIE ni residencia.",
            "El reconocimiento psicofísico: una revisión corta en un centro de reconocimiento de conductores. En Blanes hay dos, y se puede hacer el día antes. Lo paga el alumno y vale dos años.",
            "Tener 18 años, o 16 con autorización escrita de los padres.",
          ],
        },
        {
          title: "Si vuelves a casa antes que la licencia",
          items: [
            "La escuela expedirá la licencia al terminar el curso. Si por lo que sea el documento no está listo antes de que te vayas, te lo mandaremos por correo certificado a tu dirección, en cualquier país.",
          ],
        },
        {
          title: "Lo que la licencia no es",
          items: [
            "No es un permiso internacional. Es un título español para navegar en España, y fuera de aquí no cuentes con que te lo reconozcan.",
            "No tiene parte online. La teoría es presencial por ley: se dará en persona, dentro de las mismas seis horas.",
            "No vale para cualquier barco: motor, hasta 6 metros de eslora, de día y a un máximo de 2 millas de un puerto o lugar de abrigo. Ni para cualquier moto de agua: solo las de clase C y menos de 55 CV.",
          ],
        },
      ],
    },
    faqTitle: "Preguntas sobre el curso",
    faq: [
      {
        q: "¿Puedo apuntarme ya al curso?",
        a: "Todavía no. Escola Nàutica Blanes está en trámite de autorización, así que no hay matrícula abierta, ni fechas, ni plazas. Si dejas tu correo en la lista de espera, te avisamos cuando haya fecha.",
      },
      {
        q: "¿Cuánto costará el curso?",
        a: `Los precios previstos, IVA incluido, son ${schoolPrice("es", 160)} entre semana y ${schoolPrice("es", 180)} en fin de semana por persona. El Pack Dúo, para dos, ${schoolPrice("es", 280)} o ${schoolPrice("es", 320)}, y el Grupo Privado, hasta 6 personas, ${schoolPrice("es", 750)} o ${schoolPrice("es", 850)}. No son definitivos y hoy no se puede reservar.`,
      },
      {
        q: "¿Cuánto durará el curso de la Licencia de Navegación?",
        a: "Seis horas en un solo día: dos de teoría, presenciales, y cuatro de prácticas a bordo.",
      },
      {
        q: "¿Hay examen?",
        a: "No. La Licencia de Navegación no lleva examen: la escuela certificará la formación y expedirá la licencia bajo su responsabilidad, así que no habrá convocatorias de examen.",
      },
      {
        q: "¿La teoría se puede hacer online?",
        a: "No. La Generalitat exige que las dos horas de teoría de la licencia sean presenciales. Se darán en persona, el mismo día que las prácticas.",
      },
      {
        q: "¿Qué necesito llevar?",
        a: "El DNI o NIE en vigor y el reconocimiento psicofísico, que se hace en un centro de reconocimiento de conductores y corre a cargo del alumno. No hace falta experiencia previa ni saber nadar.",
      },
      {
        q: "¿Qué podré gobernar con la licencia?",
        a: "Embarcaciones de motor de hasta 6 metros de eslora, hasta 2 millas de un puerto o lugar de abrigo y solo de día. También motos de agua de clase C de menos de 55 CV. Por encima de esa eslora hace falta el PER.",
      },
      {
        q: "¿Dará también el PNB o el PER?",
        a: "No. Escola Nàutica Blanes se dedicará solo a la Licencia de Navegación. El PNB y el PER son titulaciones con examen oficial de la Administración; si necesitas una de ellas, te orientamos sobre dónde prepararla.",
      },
      {
        q: "¿Qué relación tiene con Costa Brava Rent a Boat?",
        a: "Son la misma empresa, DAMAR COSTA BRAVA S.L., y comparten puerto en Blanes. Escola Nàutica Blanes será la escuela y Costa Brava Rent a Boat es el alquiler de barcos.",
      },
      { q: "¿Caduca la licencia?", a: "No caduca. Se saca una vez." },
      {
        q: "¿Sirve para la moto de agua?",
        a: "Sí, para las de clase C con menos de 55 CV y con los mismos límites: de día y a un máximo de 2 millas de un puerto o lugar de abrigo. Las motos de más potencia piden otra titulación, así que comprueba la potencia antes de alquilar una. Las prácticas del curso serán en lancha, no en moto.",
      },
      {
        q: "¿En qué barco serán las prácticas?",
        a: "En el Trimarchi 57S, una lancha de 5,70 metros de eslora, en el puerto de Blanes. Serán en lancha, no en moto de agua, en grupos de seis alumnos como mucho y con un patrón con titulación profesional (PPER), que es la que exige la norma para impartir las prácticas.",
      },
      {
        q: "Vivo en Lloret de Mar o en Malgrat de Mar: ¿dónde será el curso?",
        a: "El curso se dará en el puerto de Blanes, a unos 15 minutos en coche de Lloret de Mar y a unos 10 de Malgrat de Mar. Las prácticas son en el mar, así que el sitio lo marca el barco: saldrá del pantalán de Blanes.",
      },
      {
        q: "¿Necesito licencia para alquilar un barco en España?",
        a: "Desde el 1 de octubre de 2026, sí: el RD 1188/2025 exige titulación náutica para alquilar una embarcación a motor, también las pequeñas que antes se alquilaban sin ella. Si no tienes ninguna, la Licencia de Navegación es la vía más corta: un día de curso y sin examen. Si ya tienes un título de un país del Espacio Económico Europeo, puede que te sirva.",
      },
      {
        q: "¿Puedo sacar la licencia si no vivo en España?",
        a: "Sí. La norma no pide nacionalidad ni residencia: basta con un pasaporte o documento de identidad en vigor y el reconocimiento psicofísico, que se hace en un centro de Blanes.",
      },
      {
        q: "¿El curso se dará en inglés?",
        a: "Sí. Se podrá hacer en inglés, además de en castellano y en catalán.",
      },
      {
        q: "¿La licencia vale en mi país?",
        a: "Es un título español para navegar en España. No es un permiso internacional y fuera de España no se reconoce por norma general: si quieres navegar en tu país, consulta allí qué piden.",
      },
      {
        q: "Ya tengo un título náutico de mi país. ¿Necesito el curso?",
        a: "Puede que no. España reconoce para gobernar barcos españoles las titulaciones de recreo de los países del Espacio Económico Europeo y de algunos otros. Escríbenos con el título que tienes y te decimos si te sirve.",
      },
      {
        q: "¿Y si me voy antes de tener la licencia en la mano?",
        a: "Te la enviaremos por correo certificado a tu casa, en cualquier país.",
      },
    ],
    program: SCHOOL_PROGRAM.es,
    dataInfo: {
      title: "Información básica sobre protección de datos",
      items: [
        {
          title: "Responsable",
          desc: "DAMAR COSTA BRAVA S.L., titular de Costa Brava Rent a Boat y de Escola Nàutica Blanes.",
        },
        {
          title: "Finalidad",
          desc: "Avisarte por correo cuando la escuela tenga la primera convocatoria y darte tu código de invitación; si nos das el teléfono, también comprobar tu descuento de cliente. Nada de publicidad de terceros ni de venta de datos.",
        },
        {
          title: "Base legal",
          desc: "Tu consentimiento (art. 6.1.a del RGPD), que das marcando la casilla. Guardamos la fecha y la hora en que lo diste. Puedes retirarlo cuando quieras y eso no afecta al tratamiento anterior.",
        },
        {
          title: "Conservación",
          desc: "Hasta que te avisemos de la apertura y decidas si te interesa, o hasta que pidas que los borremos. Si el proyecto de escuela no sale adelante, se borran igualmente.",
        },
        {
          title: "Destinatarios",
          desc: "Nadie más, salvo los proveedores técnicos necesarios para que el sitio funcione (alojamiento del servidor y de la base de datos), que actúan como encargados del tratamiento. La lista de espera la guarda el sistema propio de la escuela. A Google Analytics solo llega que alguien se ha apuntado, sin nombre, correo ni teléfono.",
        },
        {
          title: "Tus derechos",
          desc: "Puedes pedir acceso a tus datos, su rectificación, su supresión, la limitación del tratamiento, su portabilidad, y oponerte al tratamiento. Escribe a {email} y lo resolvemos. Si tienes cuenta, lo ves y lo borras tú mismo. Si crees que no lo hemos hecho bien, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).",
        },
      ],
    },
    form: {
      title: "Avísame cuando haya fecha",
      intro:
        "Te avisamos una sola vez, cuando la primera convocatoria esté confirmada. Si cambias de idea, escríbenos y borramos tus datos.",
      name: "Nombre y apellidos",
      email: "Correo electrónico",
      phone: "Teléfono",
      ref: "Código de quien te invita",
      optional: "(opcional)",
      consent:
        "Acepto que DAMAR COSTA BRAVA S.L. guarde estos datos para avisarme de la apertura de la escuela. Puedo pedir que los borren cuando quiera.",
      privacyLink: "Política de privacidad",
      submit: "Avísame cuando abra",
      submitting: "Enviando",
      errors: {
        name: "Escribe tu nombre.",
        email: "Revisa el correo, parece incompleto.",
        phone: "Revisa el teléfono.",
        consent: "Necesitamos tu permiso para guardar tus datos.",
        send: "No hemos podido guardar tu solicitud. Inténtalo de nuevo en unos minutos o escríbenos por WhatsApp.",
        tooMany: "Demasiados intentos seguidos. Prueba de nuevo dentro de un rato.",
      },
      whatsapp: "Escribir por WhatsApp",
      success: {
        yourCode: SCHOOL_PROGRAM.es.yourCode,
        earlyBird: SCHOOL_PROGRAM.es.successEarlyBird,
        title: "Anotado. Te escribimos cuando haya fecha.",
        body: "En unos minutos te llegará un correo de confirmación, con un enlace para crear tu cuenta y poder ver o borrar tus datos. El aviso con la fecha llegará una sola vez, cuando la primera convocatoria esté confirmada. Si cambias de idea, responde a ese correo y borramos tus datos.",
        refNotApplied:
          "El código de invitación no existe, así que no se ha aplicado. Pídeselo otra vez a quien te invitó.",
      },
    },
  },

  ca: {
    seoTitle: "Escola Nàutica Blanes: curs Llicència de Navegació, en tràmit",
    seoDescription:
      "Escola Nàutica Blanes: curs de Llicència de Navegació en un dia i sense examen, amb preus previstos des de 160 €. Encara sense autoritzar: llista d'espera.",
    crumbHome: "Inici",
    crumbHub: "Escola Nàutica Blanes",
    hero: {
      title: "Escola Nàutica Blanes: el curs de la Llicència de Navegació",
      subtitle:
        "Encara no està autoritzada: avui no hi ha matrícula ni dates, només preus previstos. Quan ho estigui, impartirà el curs al port de Blanes, en un sol dia. Deixa el teu correu a la llista d'espera i t'avisem.",
      cta: "Apuntar-me a la llista d'espera",
    },
    facts: ["Fins a 6 m d'eslora", "Fins a 2 milles d'un port", "Un sol dia", "Sense examen"],
    status: {
      title: "Escola nàutica a Blanes: en quin punt està",
      callout:
        "Escola Nàutica Blanes està en tràmit d'autorització. Fins que l'obtingui no hi ha matrícula oberta, ni dates, ni places, i els preus publicats són els previstos, no els definitius: l'única cosa oberta és la llista d'espera.",
      body: "És l'escola nàutica de DAMAR COSTA BRAVA S.L., la mateixa empresa que Costa Brava Rent a Boat, i tindrà la base al mateix port de Blanes. Es dedicarà només a la Llicència de Navegació.",
    },
    course: {
      title: "Com serà el curs",
      intro:
        "Sis hores en un sol dia, al port de Blanes. Aquests són els tres trams, en aquest ordre.",
      steps: [
        {
          title: "Teoria (2 h)",
          text: "Seguretat, abalisament, regles de pas i emergències: el que es fa servir a dues milles. Serà presencial, perquè la Generalitat exigeix que la teoria de la llicència sigui presencial.",
        },
        {
          title: "Pràctiques a bord (4 h)",
          text: "Maniobra, govern i fondeig en una llanxa, amb un patró amb titulació professional (PPER), com exigeix la norma.",
        },
        {
          title: "Llicència (el mateix dia)",
          text: "L'escola certificarà la formació i expedirà la llicència sota la seva responsabilitat. Sense examen ni convocatòries.",
        },
      ],
    },
    prices: {
      title: "Preus previstos del curs",
      note: "Preus previstos per al llançament, IVA inclòs. T'ho confirmem tot per escrit abans que paguis res. Avui no es pot reservar: apunta't a la llista d'espera.",
      planColumn: "Opció",
      weekday: "Entre setmana",
      weekend: "Cap de setmana",
      plans: [
        { name: "Individual", desc: "Per persona." },
        { name: "Pack Dúo", desc: "Preu per a dos, en parella o amb un amic." },
        { name: "Grup Privat", desc: "Preu per a tot el grup, fins a 6 persones." },
      ],
      details: [
        {
          title: "Inclòs",
          desc: "2 h de teoria presencial, 4 h de pràctiques, la llicència i una tote bag de regal per a cada alumne.",
        },
        {
          title: "No inclòs",
          desc: "El reconeixement mèdic, que l'alumne paga al centre on se'l faci.",
        },
        {
          title: "Avantatges de ser alumne",
          desc: "15\u00a0% de descompte en el teu primer lloguer amb Costa Brava Rent a Boat i 10\u00a0% de descompte per a tota la vida en els teus lloguers.",
        },
      ],
      siteLink: "Veure el web de l'escola",
    },
    requirements: {
      title: "El que cal",
      items: [
        { title: "18 anys", desc: "O 16 i 17 amb el consentiment per escrit dels tutors." },
        {
          title: "Reconeixement psicofísic",
          desc: "En un centre de reconeixement de conductors, el mateix tipus de centre on es renova el carnet. Va a càrrec de l'alumne i val dos anys.",
        },
        {
          title: "DNI o NIE en vigor",
          desc: "És el que va a la llicència. Res més: ni experiència prèvia ni saber nedar.",
        },
      ],
    },
    allows: {
      title: "Què permet la llicència",
      body: "Governar embarcacions de motor de fins a 6 metres d'eslora, a un màxim de 2 milles d'un port o lloc d'abric i només de dia, o una moto aquàtica de classe C de menys de 55 CV. No caduca. Des de l'1 d'octubre del 2026 és també el mínim que demana la llei per llogar una llanxa a motor.",
      pillarLink: "Què és el titulí i quins vaixells pots llogar amb ell",
    },
    towns: {
      title: "Des de Lloret de Mar i Malgrat de Mar",
      intro:
        "El curs es farà al port de Blanes, a uns 15 minuts de Lloret de Mar i a uns 10 de Malgrat de Mar. Les pràctiques són al mar, així que el lloc el marca l'embarcació: sortirà del pantalà de Blanes.",
      items: [
        {
          title: "Des de Lloret de Mar (uns 15 minuts)",
          desc: "Per la carretera de la costa, la GI-682, són uns 15 minuts fins al port de Blanes, amb aparcament al costat del pantalà. També hi ha autobús entre Lloret i Blanes durant tot el dia. Si véns de Fenals o de Santa Clotilde, la sortida per la costa és la més directa.",
        },
        {
          title: "Des de Malgrat de Mar (uns 10 minuts)",
          desc: "Són uns 10 minuts per la N-II, creuant la Tordera; el port és al final del passeig de Blanes, amb aparcament al costat del pantalà. En tren, el Rodalies R1 arriba a Blanes en una parada des de Malgrat, i l'estació queda a un parell de quilòmetres del port.",
        },
      ],
    },
    tourists: {
      title: "Si véns de vacances",
      lead: "Sis hores al port de Blanes, sense examen, i la Llicència de Navegació serà teva. A partir d'aquell moment podràs llogar una llanxa de fins a 6 metres qualsevol dia de les vacances. No cal viure a Espanya: n'hi ha prou amb el passaport, i el curs es podrà fer també en anglès.",
      blocks: [
        {
          title: "Per què ara cal",
          items: [
            "Des de l'1 d'octubre de 2026 (RD 1188/2025), llogar una llanxa a motor a Espanya exigeix títol nàutic, també les petites que abans es llogaven sense. Si al teu país no tens cap titulació, la Llicència de Navegació és la manera més curta de complir-ho: un dia i sense examen.",
          ],
        },
        {
          title: "El que has de portar",
          items: [
            "Passaport o document d'identitat vigent. No cal NIE ni residència.",
            "El reconeixement psicofísic: una revisió curta en un centre de reconeixement de conductors. A Blanes n'hi ha dos, i es pot fer el dia abans. El paga l'alumne i val dos anys.",
            "Tenir 18 anys, o 16 amb autorització escrita dels pares.",
          ],
        },
        {
          title: "Si tornes a casa abans que la llicència",
          items: [
            "L'escola expedirà la llicència en acabar el curs. Si per algun motiu el document no és a punt abans que marxis, te l'enviarem per correu certificat a la teva adreça, a qualsevol país.",
          ],
        },
        {
          title: "El que la llicència no és",
          items: [
            "No és un permís internacional. És un títol espanyol per navegar a Espanya, i fora d'aquí no comptis que te'l reconeguin.",
            "No té part en línia. La teoria és presencial per llei: es farà en persona, dins de les mateixes sis hores.",
            "No serveix per a qualsevol barca: motor, fins a 6 metres d'eslora, de dia i a un màxim de 2 milles d'un port o lloc d'abric. Ni per a qualsevol moto aquàtica: només les de classe C i de menys de 55 CV.",
          ],
        },
      ],
    },
    faqTitle: "Preguntes sobre el curs",
    faq: [
      {
        q: "Puc apuntar-me ja al curs?",
        a: "Encara no. Escola Nàutica Blanes està en tràmit d'autorització, així que no hi ha matrícula oberta, ni dates, ni places. Si deixes el teu correu a la llista d'espera, t'avisem quan hi hagi data.",
      },
      {
        q: "Quant costarà el curs?",
        a: `Els preus previstos, IVA inclòs, són ${schoolPrice("ca", 160)} entre setmana i ${schoolPrice("ca", 180)} en cap de setmana per persona. El Pack Dúo, per a dos, ${schoolPrice("ca", 280)} o ${schoolPrice("ca", 320)}, i el Grup Privat, fins a 6 persones, ${schoolPrice("ca", 750)} o ${schoolPrice("ca", 850)}. No són definitius i avui no es pot reservar.`,
      },
      {
        q: "Quant durarà el curs de la Llicència de Navegació?",
        a: "Sis hores en un sol dia: dues de teoria, presencials, i quatre de pràctiques a bord.",
      },
      {
        q: "Hi ha examen?",
        a: "No. La Llicència de Navegació no porta examen: l'escola certificarà la formació i expedirà la llicència sota la seva responsabilitat, així que no hi haurà convocatòries d'examen.",
      },
      {
        q: "La teoria es pot fer en línia?",
        a: "No. La Generalitat exigeix que les dues hores de teoria de la llicència siguin presencials. Es faran en persona, el mateix dia que les pràctiques.",
      },
      {
        q: "Què necessito portar?",
        a: "El DNI o NIE en vigor i el reconeixement psicofísic, que es fa en un centre de reconeixement de conductors i va a càrrec de l'alumne. No cal experiència prèvia ni saber nedar.",
      },
      {
        q: "Què podré governar amb la llicència?",
        a: "Embarcacions de motor de fins a 6 metres d'eslora, fins a 2 milles d'un port o lloc d'abric i només de dia. També motos aquàtiques de classe C de menys de 55 CV. Per sobre d'aquesta eslora cal el PER.",
      },
      {
        q: "Donarà també el PNB o el PER?",
        a: "No. Escola Nàutica Blanes es dedicarà només a la Llicència de Navegació. El PNB i el PER són titulacions amb examen oficial de l'Administració; si en necessites una, t'orientem sobre on preparar-la.",
      },
      {
        q: "Quina relació té amb Costa Brava Rent a Boat?",
        a: "Són la mateixa empresa, DAMAR COSTA BRAVA S.L., i comparteixen port a Blanes. Escola Nàutica Blanes serà l'escola i Costa Brava Rent a Boat és el lloguer de vaixells.",
      },
      { q: "Caduca la llicència?", a: "No caduca. Es treu una vegada." },
      {
        q: "Serveix per a la moto aquàtica?",
        a: "Sí, per a les de classe C amb menys de 55 CV i amb els mateixos límits: de dia i a un màxim de 2 milles d'un port o lloc d'abric. Les motos de més potència demanen una altra titulació, així que comprova la potència abans de llogar-ne una. Les pràctiques del curs seran en llanxa, no en moto.",
      },
      {
        q: "En quina embarcació seran les pràctiques?",
        a: "Al Trimarchi 57S, una llanxa de 5,70 metres d'eslora, al port de Blanes. Seran en llanxa, no en moto aquàtica, en grups de sis alumnes com a màxim i amb un patró amb titulació professional (PPER), que és la que exigeix la norma per impartir les pràctiques.",
      },
      {
        q: "Visc a Lloret de Mar o a Malgrat de Mar: on serà el curs?",
        a: "El curs es farà al port de Blanes, a uns 15 minuts en cotxe de Lloret de Mar i a uns 10 de Malgrat de Mar. Les pràctiques són al mar, així que el lloc el marca l'embarcació: sortirà del pantalà de Blanes.",
      },
      {
        q: "Necessito llicència per llogar una barca a Espanya?",
        a: "Des de l'1 d'octubre de 2026, sí: el RD 1188/2025 exigeix titulació nàutica per llogar una embarcació a motor, també les petites que abans es llogaven sense. Si no en tens cap, la Llicència de Navegació és la via més curta: un dia de curs i sense examen. Si ja tens un títol d'un país de l'Espai Econòmic Europeu, potser et serveix.",
      },
      {
        q: "Puc treure'm la llicència si no visc a Espanya?",
        a: "Sí. La norma no demana nacionalitat ni residència: n'hi ha prou amb un passaport o document d'identitat vigent i el reconeixement psicofísic, que es fa en un centre de Blanes.",
      },
      {
        q: "El curs es farà en anglès?",
        a: "Sí. Es podrà fer en anglès, a més de en català i en castellà.",
      },
      {
        q: "La llicència val al meu país?",
        a: "És un títol espanyol per navegar a Espanya. No és un permís internacional i fora d'Espanya no es reconeix per norma general: si vols navegar al teu país, consulta-hi què demanen.",
      },
      {
        q: "Ja tinc un títol nàutic del meu país. Necessito el curs?",
        a: "Potser no. Espanya reconeix per governar barques espanyoles les titulacions d'esbarjo dels països de l'Espai Econòmic Europeu i d'alguns altres. Escriu-nos amb el títol que tens i et diem si et serveix.",
      },
      {
        q: "I si marxo abans de tenir la llicència a la mà?",
        a: "Te l'enviarem per correu certificat a casa, a qualsevol país.",
      },
    ],
    program: SCHOOL_PROGRAM.ca,
    dataInfo: {
      title: "Informació bàsica sobre protecció de dades",
      items: [
        {
          title: "Responsable",
          desc: "DAMAR COSTA BRAVA S.L., titular de Costa Brava Rent a Boat i d'Escola Nàutica Blanes.",
        },
        {
          title: "Finalitat",
          desc: "Avisar-te per correu quan l'escola tingui la primera convocatòria i donar-te el teu codi d'invitació; si ens dónes el telèfon, també comprovar el teu descompte de client. Res de publicitat de tercers ni de venda de dades.",
        },
        {
          title: "Base legal",
          desc: "El teu consentiment (art. 6.1.a del RGPD), que dónes marcant la casella. Guardem la data i l'hora en què el vas donar. Pots retirar-lo quan vulguis i això no afecta el tractament anterior.",
        },
        {
          title: "Conservació",
          desc: "Fins que t'avisem de l'obertura i decideixis si t'interessa, o fins que demanis que els esborrem. Si el projecte d'escola no tira endavant, s'esborren igualment.",
        },
        {
          title: "Destinataris",
          desc: "Ningú més, tret dels proveïdors tècnics necessaris perquè el lloc funcioni (allotjament del servidor i de la base de dades), que actuen com a encarregats del tractament. La llista d'espera la guarda el sistema propi de l'escola. A Google Analytics només arriba que algú s'ha apuntat, sense nom, correu ni telèfon.",
        },
        {
          title: "Els teus drets",
          desc: "Pots demanar l'accés a les teves dades, la rectificació, la supressió, la limitació del tractament, la portabilitat, i oposar-t'hi. Escriu a {email} i ho resolem. Si tens compte, ho veus i ho esborres tu mateix. Si creus que no ho hem fet bé, pots reclamar davant l'Agència Espanyola de Protecció de Dades (aepd.es).",
        },
      ],
    },
    form: {
      title: "Avisa'm quan hi hagi data",
      intro:
        "T'avisem una sola vegada, quan la primera convocatòria estigui confirmada. Si canvies d'idea, escriu-nos i esborrem les teves dades.",
      name: "Nom i cognoms",
      email: "Correu electrònic",
      phone: "Telèfon",
      ref: "Codi de qui et convida",
      optional: "(opcional)",
      consent:
        "Accepto que DAMAR COSTA BRAVA S.L. guardi aquestes dades per avisar-me de l'obertura de l'escola. Puc demanar que les esborrin quan vulgui.",
      privacyLink: "Política de privacitat",
      submit: "Avisa'm quan obri",
      submitting: "Enviant",
      errors: {
        name: "Escriu el teu nom.",
        email: "Revisa el correu, sembla incomplet.",
        phone: "Revisa el telèfon.",
        consent: "Necessitem el teu permís per guardar les teves dades.",
        send: "No hem pogut guardar la teva sol·licitud. Torna-ho a provar d'aquí uns minuts o escriu-nos per WhatsApp.",
        tooMany: "Massa intents seguits. Torna-ho a provar d'aquí una estona.",
      },
      whatsapp: "Escriure per WhatsApp",
      success: {
        yourCode: SCHOOL_PROGRAM.ca.yourCode,
        earlyBird: SCHOOL_PROGRAM.ca.successEarlyBird,
        title: "Anotat. T'escrivim quan hi hagi data.",
        body: "D'aquí a uns minuts rebràs un correu de confirmació, amb un enllaç per crear el teu compte i poder veure o esborrar les teves dades. L'avís amb la data arribarà una sola vegada, quan la primera convocatòria estigui confirmada. Si canvies d'idea, respon a aquest correu i esborrem les teves dades.",
        refNotApplied:
          "El codi d'invitació no existeix, així que no s'ha aplicat. Demana'l una altra vegada a qui t'ha convidat.",
      },
    },
  },

  en: {
    seoTitle: "Escola Nàutica Blanes: nautical school and Navigation Licence",
    seoDescription:
      "Escola Nàutica Blanes: Navigation Licence course in a single day, no exam, with expected prices from €160. Not yet authorised: join the waiting list.",
    crumbHome: "Home",
    crumbHub: "Escola Nàutica Blanes",
    hero: {
      title: "Escola Nàutica Blanes: the Navigation Licence course",
      subtitle:
        "It is not authorised yet: today there is no enrolment and there are no dates, only expected prices. Once it is, it will teach the course in Blanes harbour, in a single day. Leave your email on the waiting list and we will let you know.",
      cta: "Join the waiting list",
    },
    facts: ["Boats up to 6 m", "Up to 2 miles from a port", "A single day", "No exam"],
    status: {
      title: "Nautical school in Blanes: where it stands",
      callout:
        "Escola Nàutica Blanes is awaiting authorisation. Until it has it there is no open enrolment, no dates and no places, and the published prices are the expected ones, not final: the waiting list is the only thing open.",
      body: "It is the nautical school of DAMAR COSTA BRAVA S.L., the same company as Costa Brava Rent a Boat, and it will be based in the same harbour in Blanes. It will focus only on the Navigation Licence.",
    },
    course: {
      title: "What the course will be like",
      intro:
        "Six hours in a single day, in Blanes harbour. These are the three parts, in this order.",
      steps: [
        {
          title: "Theory (2 h)",
          text: "Safety, buoyage, rules of the road and emergencies: what you use two miles out. It will be in person, because the Generalitat requires the licence theory to be taught in person.",
        },
        {
          title: "Practical on board (4 h)",
          text: "Manoeuvring, helming and anchoring in a powerboat, with a professionally qualified skipper (PPER), as the rules require.",
        },
        {
          title: "Licence (the same day)",
          text: "The school will certify the training and issue the licence on its own responsibility. No exam, no exam dates.",
        },
      ],
    },
    prices: {
      title: "Expected course prices",
      note: "Expected prices for launch, VAT included. We confirm everything in writing before you pay anything. You can't book yet: join the waitlist.",
      planColumn: "Option",
      weekday: "Weekdays",
      weekend: "Weekends",
      plans: [
        { name: "Individual", desc: "Per person." },
        { name: "Pack Dúo", desc: "Price for two, as a couple or with a friend." },
        { name: "Private Group", desc: "Price for the whole group, up to 6 people." },
      ],
      details: [
        {
          title: "Included",
          desc: "2 h of in-person theory, 4 h of practical training, the licence and a free tote bag for every student.",
        },
        {
          title: "Not included",
          desc: "The medical check, which the student pays for at the centre where they take it.",
        },
        {
          title: "Perks of being a student",
          desc: "15\u00a0% off your first rental with Costa Brava Rent a Boat and 10\u00a0% off for life on your rentals.",
        },
      ],
      siteLink: "Visit the school's website",
    },
    requirements: {
      title: "What you need",
      items: [
        {
          title: "18 years old",
          desc: "Or 16 and 17 with written consent from a parent or guardian.",
        },
        {
          title: "Medical certificate",
          desc: "From a driver's medical centre, the same type of centre where a driving licence is renewed. The student pays for it and it is valid for two years.",
        },
        {
          title: "A valid DNI or NIE",
          desc: "It is what goes on the licence. Nothing else: no previous experience and no need to swim.",
        },
      ],
    },
    allows: {
      title: "What the licence lets you do",
      body: "Helm motorboats up to 6 metres long, up to 2 miles from a port or shelter and only in daylight, or a class C jet ski under 55 hp. It does not expire. Since 1 October 2026 it is also the minimum the law asks for to rent a motorboat.",
      pillarLink: "What the titulín is and which boats you can rent with it",
    },
    towns: {
      title: "From Lloret de Mar and Malgrat de Mar",
      intro:
        "The course will be in the Port of Blanes, about 15 minutes from Lloret de Mar and about 10 from Malgrat de Mar. The practical hours are at sea, so the boat sets the place: it will leave from the Blanes pontoon.",
      items: [
        {
          title: "From Lloret de Mar (about 15 minutes)",
          desc: "Along the coast road, the GI-682, it is about 15 minutes to the Port of Blanes, with parking next to the pontoon. There is also a bus between Lloret and Blanes all day long. If you are coming from Fenals or Santa Clotilde, the coast road is the most direct way out.",
        },
        {
          title: "From Malgrat de Mar (about 10 minutes)",
          desc: "It is about 10 minutes on the N-II, crossing the Tordera; the port is at the end of the Blanes promenade, with parking next to the pontoon. By train, the Rodalies R1 reaches Blanes one stop from Malgrat, and the station is a couple of kilometres from the port.",
        },
      ],
    },
    tourists: {
      title: "If you are here on holiday",
      lead: "Six hours in the Port of Blanes, no exam, and the Licencia de Navegación, Spain's basic boating licence, will be yours. From then on you will be able to rent a motorboat up to 6 metres any day of your holiday. You don't need to live in Spain: your passport is enough, and the course will also be taught in English.",
      blocks: [
        {
          title: "Why you need it now",
          items: [
            "Since 1 October 2026 (Royal Decree 1188/2025), renting a motorboat in Spain requires a boating qualification, including the small boats that used to be rented without one. If you hold no qualification at home, the Licencia de Navegación is the shortest way to comply: one day, no exam.",
          ],
        },
        {
          title: "What to bring",
          items: [
            "A valid passport or national ID card. No NIE or Spanish residency needed.",
            "The medical check: a short test at a driver medical centre (centro de reconocimiento de conductores). There are two in Blanes, and you can do it the day before. The student pays for it and it's valid for two years.",
            "Be 18, or 16 with written permission from your parents.",
          ],
        },
        {
          title: "If you fly home before the licence is ready",
          items: [
            "The school will hand over the licence when the course ends. If for any reason the document isn't ready before you leave, we will send it to your home address by registered mail, in any country.",
          ],
        },
        {
          title: "What the licence is not",
          items: [
            "It's not an international permit. It's a Spanish qualification for boating in Spain, and you shouldn't count on it being recognised anywhere else.",
            "There's no online part. By law the theory has to be taught in person, within the same six hours.",
            "It's not for any boat: motor only, up to 6 metres long, in daylight and no more than 2 nautical miles from a port or shelter. Nor for just any jet ski: only class C, under 55 hp.",
          ],
        },
      ],
    },
    faqTitle: "Questions about the course",
    faq: [
      {
        q: "Can I already enrol on the course?",
        a: "Not yet. Escola Nàutica Blanes is awaiting authorisation, so there is no open enrolment, no dates and no places. Leave your email on the waiting list and we will tell you when there is a date.",
      },
      {
        q: "How much will the course cost?",
        a: `The expected prices, VAT included, are ${schoolPrice("en", 160)} on weekdays and ${schoolPrice("en", 180)} at weekends per person. The Pack Dúo, for two, is ${schoolPrice("en", 280)} or ${schoolPrice("en", 320)}, and the Private Group, up to 6 people, ${schoolPrice("en", 750)} or ${schoolPrice("en", 850)}. They are not final and you cannot book yet.`,
      },
      {
        q: "How long will the Navigation Licence course last?",
        a: "Six hours in a single day: two of theory, in person, and four of practical training on board.",
      },
      {
        q: "Is there an exam?",
        a: "No. The Navigation Licence has no exam: the school will certify the training and issue the licence on its own responsibility, so there will be no exam sittings.",
      },
      {
        q: "Can the theory be done online?",
        a: "No. The Generalitat requires the two hours of licence theory to be taught in person. They will be, on the same day as the practical training.",
      },
      {
        q: "What do I need to bring?",
        a: "A valid DNI or NIE and the medical certificate, which you get at a driver's medical centre and pay for yourself. No previous experience and no need to swim.",
      },
      {
        q: "What will I be able to helm with the licence?",
        a: "Motorboats up to 6 metres long, up to 2 miles from a port or shelter and only in daylight. Also class C jet skis under 55 hp. Above that length you need the PER.",
      },
      {
        q: "Will it also teach the PNB or the PER?",
        a: "No. Escola Nàutica Blanes will focus only on the Navigation Licence. The PNB and the PER are qualifications with an official exam run by the Administration; if you need one of them, we will point you to where to prepare for it.",
      },
      {
        q: "How is it related to Costa Brava Rent a Boat?",
        a: "They are the same company, DAMAR COSTA BRAVA S.L., and share a harbour in Blanes. Escola Nàutica Blanes will be the school and Costa Brava Rent a Boat is the boat rental.",
      },
      { q: "Does the licence expire?", a: "It doesn't expire. You get it once." },
      {
        q: "Does it cover jet skis?",
        a: "Yes, class C ones under 55 hp, with the same limits: daylight only and no more than 2 nautical miles from a port or shelter. More powerful jet skis need a different qualification, so check the power before you rent one. The practical hours on the course will be on a boat, not a jet ski.",
      },
      {
        q: "Which boat will the practical hours be on?",
        a: "On the Trimarchi 57S, a boat 5.70 metres long, in the Port of Blanes. They will be on a boat, not a jet ski, in groups of six students at most, with a skipper holding a professional qualification (PPER), which is the one the rules require to teach the practical hours.",
      },
      {
        q: "I live in Lloret de Mar or Malgrat de Mar: where will the course be?",
        a: "The course will be in the Port of Blanes, about 15 minutes by car from Lloret de Mar and about 10 from Malgrat de Mar. The practical hours are at sea, so the boat sets the place: it will leave from the Blanes pontoon.",
      },
      {
        q: "Do I need a licence to rent a boat in Spain?",
        a: "Since 1 October 2026, yes: Royal Decree 1188/2025 requires a boating qualification to rent a motorboat, including the small ones that used to be rented without one. If you hold none, the Licencia de Navegación is the shortest route: one day of training and no exam. If you already have a licence from a European Economic Area country, it might be valid here.",
      },
      {
        q: "Can I get the licence if I don't live in Spain?",
        a: "Yes. The rules don't ask for nationality or residency: all you need is a valid passport or ID card and the medical check, which you can do at a centre in Blanes.",
      },
      {
        q: "Will the course be taught in English?",
        a: "Yes. You will be able to take it in English, as well as in Spanish and Catalan.",
      },
      {
        q: "Is the licence valid in my country?",
        a: "It's a Spanish qualification for boating in Spain. It's not an international permit and, as a rule, it isn't recognised outside Spain: if you want to go boating at home, check what's required there.",
      },
      {
        q: "I already have a boating licence from my country. Do I need the course?",
        a: "Maybe not. Spain recognises recreational qualifications from European Economic Area countries and some others for skippering Spanish boats. Write to us with the licence you hold and we'll tell you if it works.",
      },
      {
        q: "What if I leave before I have the licence in my hands?",
        a: "We will send it to your home by registered mail, in any country.",
      },
    ],
    program: SCHOOL_PROGRAM.en,
    dataInfo: {
      title: "Basic data protection information",
      items: [
        {
          title: "Controller",
          desc: "DAMAR COSTA BRAVA S.L., the company behind Costa Brava Rent a Boat and Escola Nàutica Blanes.",
        },
        {
          title: "Purpose",
          desc: "To email you when the school has its first course date and to give you your invitation code; if you give us your phone number, also to check your customer discount. No third-party advertising and no selling of data.",
        },
        {
          title: "Legal basis",
          desc: "Your consent (art. 6.1.a GDPR), which you give by ticking the box. We keep the date and time you gave it. You can withdraw it whenever you like and that does not affect earlier processing.",
        },
        {
          title: "Retention",
          desc: "Until we let you know the school is opening and you decide whether you are interested, or until you ask us to delete it. If the school project does not go ahead, it is deleted anyway.",
        },
        {
          title: "Recipients",
          desc: "Nobody else, except the technical providers the site needs to work (server and database hosting), who act as processors. The waiting list is kept in the school's own system. Google Analytics only receives that someone signed up, with no name, email or phone number.",
        },
        {
          title: "Your rights",
          desc: "You can ask for access to your data, rectification, erasure, restriction of processing, portability, and object to the processing. Write to {email} and we will deal with it. If you have an account, you can see and delete your data yourself. If you think we have not handled it properly, you can complain to the Spanish Data Protection Agency (aepd.es).",
        },
      ],
    },
    form: {
      title: "Let me know when there is a date",
      intro:
        "We will let you know once, when the first course date is confirmed. If you change your mind, write to us and we delete your data.",
      name: "Full name",
      email: "Email",
      phone: "Phone",
      ref: "Code of the person who invited you",
      optional: "(optional)",
      consent:
        "I agree that DAMAR COSTA BRAVA S.L. stores this data to let me know when the school opens. I can ask for it to be deleted at any time.",
      privacyLink: "Privacy policy",
      submit: "Let me know when it opens",
      submitting: "Sending",
      errors: {
        name: "Enter your name.",
        email: "Check the email, it looks incomplete.",
        phone: "Check the phone number.",
        consent: "We need your permission to store your data.",
        send: "We could not save your request. Try again in a few minutes or message us on WhatsApp.",
        tooMany: "Too many attempts in a row. Try again in a while.",
      },
      whatsapp: "Message us on WhatsApp",
      success: {
        yourCode: SCHOOL_PROGRAM.en.yourCode,
        earlyBird: SCHOOL_PROGRAM.en.successEarlyBird,
        title: "Noted. We will write to you when there is a date.",
        body: "A confirmation email will reach you in a few minutes, with a link to create your account and view or delete your data. The notice with the date will come only once, when the first course is confirmed. If you change your mind, reply to that email and we delete your data.",
        refNotApplied:
          "The invitation code does not exist, so it was not applied. Ask the person who invited you for it again.",
      },
    },
  },
};

export { SCHOOL_MAILBOX };

function fillMailbox<T>(value: T): T {
  if (typeof value === "string") return value.replaceAll("{email}", SCHOOL_MAILBOX) as T;
  if (Array.isArray(value)) return value.map(fillMailbox) as T;
  if (value && typeof value === "object")
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fillMailbox(v)])) as T;
  return value;
}

const COPY = fillMailbox(RAW_COPY);

/** Languages with a hub page: the same three as `SCHOOL_HUB_SLUGS` (the Record type enforces it). */
export const ESCOLA_NAUTICA_HUB_LANGS = Object.keys(COPY) as SchoolHubLang[];

/** Copy of the hub, or null when the language has no hub (de/fr/it/nl/ru: the page is a 404 there). */
export function escolaNauticaHubCopy(lang: string): SchoolHubCopy | null {
  return (COPY as Record<string, SchoolHubCopy | undefined>)[lang] ?? null;
}

/**
 * JSON-LD nodes of the hub: WebPage + FAQPage + BreadcrumbList and nothing else. No Service, offers,
 * price node or aggregateRating (the school sells nothing yet; the FAQ text does state the expected prices) and no EducationalOrganization (that would
 * assert a school that is not authorised). Used by the SSR injector AND by the page.
 */
export function schoolHubJsonLd(
  lang: SchoolHubLang,
  baseUrl: string
): Array<Record<string, unknown>> {
  const c = COPY[lang];
  const url = `${baseUrl}${getSchoolHubPath(lang)}`;
  return [
    {
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: c.seoTitle,
      description: c.seoDescription,
      inLanguage: lang,
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: [...c.faq, ...c.program.faq].map(f => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${url}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: c.crumbHome, item: `${baseUrl}/${lang}/` },
        { "@type": "ListItem", position: 2, name: c.crumbHub, item: url },
      ],
    },
  ];
}
