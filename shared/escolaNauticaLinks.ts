/**
 * Cross-linking hacia Escola Nàutica Blanes (escolanauticablanes.com), la escuela náutica
 * hermana: misma empresa (DAMAR COSTA BRAVA S.L.), mismo puerto.
 *
 * Dos reglas de negocio, y las dos son del destino, no nuestras:
 *
 * 1. La escuela NO VENDE todavía. No tiene el AGR163 resuelto y hoy solo capta lista de
 *    espera. Ningún copy de aquí puede prometer plaza ni fecha, y los precios solo se
 *    nombran como previstos (las cifras viven en escolaNauticaHub.ts, no aquí).
 *
 *    🔴 **Y no puede dar FECHA DE APERTURA.** Hasta el 22-sep-2026 este copy decía «abre en
 *    abril de 2027» en las tres versiones. La escuela retiró esa fecha de su propia web a
 *    propósito —depende de una resolución que no controla nadie de aquí— y dos webs del
 *    mismo dueño no pueden prometer cosas distintas sobre la misma escuela. La fecha sigue
 *    viva en el calendario interno; lo que se retira es la promesa pública.
 *
 * 2. La escuela tiene castellano, catalán e inglés (22-sep-2026), y cada idioma enlaza al
 *    SUYO. Hasta esa fecha era monolingüe y los tres enlaces iban a la raíz castellana, con
 *    un aviso «(site in Spanish)» en el CTA inglés. Alemán, francés, italiano, neerlandés y
 *    ruso siguen sin enlace y con el WhatsApp: la escuela no los tiene, y mandar a un alemán
 *    a una página que no entiende es peor que no enlazar.
 *
 * El gate de idioma es el propio tipo: si el idioma no está en COPY, esta función devuelve
 * null y no hay nada que renderizar. No existe otra forma de construir la URL.
 */

import { getSchoolHubPath } from "./i18n-routes";

/** Sin www: su canonical es el apex, y el www responde 200 sin redirigir. */
export const ESCOLA_NAUTICA_DOMAIN = "https://escolanauticablanes.com";

/**
 * The school's mailbox, derived from the domain so the literal is written ONLY in this module. It fills the
 * `{email}` placeholder of the hub copy and the `{schoolEmail}` placeholder of the privacy policy.
 */
export const SCHOOL_MAILBOX = `info@${new URL(ESCOLA_NAUTICA_DOMAIN).hostname}`;

/** Id of the waiting-list form of the hub (same in the three languages). */
export const SCHOOL_HUB_WAITLIST_ANCHOR = "lista-de-espera";

/**
 * Links to the school's hub INSIDE this site (`/es/escuela-nautica-blanes`), or null in a language
 * that has no hub. The pillar of the titulín uses these instead of `escolaNauticaHandoff().url`
 * (external): the course intent now lives here and the pillar stays informational. The home, the
 * FAQ, llms.txt and the blog still go through `escolaNauticaHandoff` until the nav/footer phase.
 */
export function escolaNauticaHubLinks(lang: string): { url: string; waitlistUrl: string } | null {
  const url = getSchoolHubPath(lang);
  return url ? { url, waitlistUrl: `${url}#${SCHOOL_HUB_WAITLIST_ANCHOR}` } : null;
}

/**
 * Anclas verificadas de su home (13-sep-2026), por si hiciera falta un deep-link:
 * #el-dia, #la-flota, #limites, #preguntas, #lista-de-espera, #contenido.
 * Hoy solo se enlaza la raíz. Cuando haga falta la segunda, el parámetro `anchor` tiene que
 * poner el "?" ANTES del "#", o los UTM se pierden dentro del fragmento.
 */
const ESCOLA_NAUTICA_PATH: Record<string, string> = {
  es: "/",
  ca: "/ca",
  en: "/en",
};

/** Superficie desde la que sale el enlace. Se lee en su GA4 como utm_campaign. */
export type EscolaNauticaSurface =
  | "titulin-course"
  | "hub"
  | "faq"
  | "llms"
  | "category-small"
  | "blog"
  | "home";

export interface EscolaNauticaHandoff {
  url: string;
  title: string;
  body: string;
  cta: string;
  /** Enlace directo al formulario de la lista de espera de su home (ancla verificada 06-dic-2026). */
  waitlistUrl: string;
  /** Etiqueta del CTA que lleva a ese formulario. */
  waitlistCta: string;
  /** Copy del CTA final de la pillar, que en es/ca/en deja de mandar al WhatsApp. */
  finalTitle: string;
  finalBody: string;
}

/**
 * El copy vive aquí y no en i18n a propósito: `scripts/validate-translations.ts` exige que
 * toda clave de es.ts exista en los 8 idiomas, así que meterlo en i18n obligaría a traducirlo
 * a de/fr/it/nl/ru y luego gatearlo aparte. Aquí el Record ES el gate, y el copy no puede
 * separarse nunca de su enlace.
 */
const COPY: Record<string, Omit<EscolaNauticaHandoff, "url" | "waitlistUrl">> = {
  es: {
    title: "Nuestra escuela náutica abrirá en el puerto de Blanes",
    body: "El curso lo dan escuelas autorizadas y una será la nuestra: Escola Nàutica Blanes, de la misma empresa, en el puerto de Blanes. Todavía no está autorizada, así que no hay matrícula abierta y los precios son los previstos; puedes dejar tu correo en la lista de espera. Si lo necesitas ya, escríbenos por WhatsApp y te orientamos sobre otras escuelas autorizadas de la zona.",
    cta: "Conocer Escola Nàutica Blanes",
    waitlistCta: "Apuntarme a la lista de espera",
    finalTitle: "El titulín, con la escuela de la casa",
    finalBody:
      "Escola Nàutica Blanes abrirá en el puerto de Blanes en cuanto resuelva su autorización. Mira cómo será el curso y deja tu correo para que te avisemos en cuanto haya fecha.",
  },
  ca: {
    title: "La nostra escola nàutica obrirà al port de Blanes",
    body: "El curs el fan escoles autoritzades i una serà la nostra: Escola Nàutica Blanes, de la mateixa empresa, al port de Blanes. Encara no està autoritzada, així que no hi ha matrícula oberta i els preus són els previstos; pots deixar el teu correu a la llista d'espera. Si el necessites ja, escriu-nos per WhatsApp i t'orientem sobre altres escoles autoritzades de la zona.",
    cta: "Conèixer Escola Nàutica Blanes",
    waitlistCta: "Apuntar-me a la llista d'espera",
    finalTitle: "El titulí, amb l'escola de la casa",
    finalBody:
      "Escola Nàutica Blanes obrirà al port de Blanes quan resolgui la seva autorització. Mira com serà el curs i deixa el teu correu perquè t'avisem quan hi hagi data.",
  },
  en: {
    title: "Our own nautical school will open in Blanes harbour",
    body: "The course is run by authorised schools and one of them will be ours: Escola Nàutica Blanes, from the same company, in Blanes harbour. It is not authorised yet, so enrolment is not open and the prices are the expected ones; you can leave your email on the waiting list. If you need it now, message us on WhatsApp and we will point you to other authorised schools nearby.",
    cta: "Visit Escola Nàutica Blanes",
    waitlistCta: "Join the waiting list",
    finalTitle: "The titulín, with our own school",
    finalBody:
      "Escola Nàutica Blanes will open in Blanes harbour once its authorisation comes through. See what the course will be like and leave your email so we can let you know as soon as there is a date.",
  },
};

/**
 * URL absoluta con atribución. Separada del handoff porque los ficheros estáticos (llms.txt)
 * no pueden llamar a una función y su test compara contra esta.
 * `utm_content` lleva el idioma para poder decidir con datos si el inglés merece seguir.
 */
export function escolaNauticaUrl(
  lang: string,
  surface: EscolaNauticaSurface,
  anchor?: string
): string {
  const utm = `utm_source=cbrb&utm_medium=referral&utm_campaign=${surface}&utm_content=${lang}`;
  // Cada idioma a su versión. El castellano vive en la raíz (sin prefijo) y los otros dos
  // bajo el suyo; un idioma que no esté gateado nunca llega aquí, pero si llegara cae en la
  // raíz, que es la única que existe seguro.
  return `${ESCOLA_NAUTICA_DOMAIN}${ESCOLA_NAUTICA_PATH[lang] ?? "/"}?${utm}${anchor ? `#${anchor}` : ""}`;
}

/**
 * Enlace + copy hacia la escuela, o null si el idioma no está gateado.
 * El null es deliberado: con `strict`, quien lo ignore no compila, así que el peor accidente
 * posible es no pintar nada, nunca un enlace a un 404 en alemán.
 */
export function escolaNauticaHandoff(
  lang: string,
  surface: EscolaNauticaSurface
): EscolaNauticaHandoff | null {
  const copy = COPY[lang];
  if (!copy) return null;
  return {
    url: escolaNauticaUrl(lang, surface),
    waitlistUrl: escolaNauticaUrl(lang, surface, "lista-de-espera"),
    ...copy,
  };
}

/** Los idiomas que enlazan. Lo consumen los tests y las superficies que iteran locales. */
export const ESCOLA_NAUTICA_LANGS = Object.keys(COPY);
