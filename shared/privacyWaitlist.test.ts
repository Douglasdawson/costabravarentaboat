import { describe, expect, it } from "vitest";
import { ESCOLA_NAUTICA_DOMAIN, SCHOOL_MAILBOX } from "./escolaNauticaLinks";
import { escolaNauticaHubCopy } from "./escolaNauticaHub";
import { ca } from "../client/src/i18n/ca";
import { de } from "../client/src/i18n/de";
import { en } from "../client/src/i18n/en";
import { es } from "../client/src/i18n/es";
import { fr } from "../client/src/i18n/fr";
import { it as itLocale } from "../client/src/i18n/it";
import { nl } from "../client/src/i18n/nl";
import { ru } from "../client/src/i18n/ru";

/**
 * La politica de privacidad de CBRB tiene que cubrir la lista de espera de Escola Nautica Blanes (art. 13
 * RGPD: el aviso junto al formulario es la primera capa y la politica enlazada, la segunda). El apartado
 * existe en los 8 idiomas y, en es/ca/en, repite palabra por palabra el aviso del hub; los arrays de i18n
 * no los vigila `i18n:validate`, asi que se cuentan aqui.
 */
const LOCALES = { es, en, ca, fr, de, nl, it: itLocale, ru };
const WAITLIST_SECTION = 8; // indice del apartado "9."

describe("politica de privacidad: lista de espera de la escuela", () => {
  for (const [lang, t] of Object.entries(LOCALES)) {
    it(`${lang}: 12 apartados numerados, el 9 es la lista de espera con sus 7 puntos, el 10 la del Boat Club y el 11 los asistentes de IA`, () => {
      const sections = t.legalPages?.privacy?.sections ?? [];
      expect(sections, lang).toHaveLength(12);
      // Apartado 11: conector MCP (que llega, finalidad, conservacion, destinatarios, reservas, asistente).
      expect(sections[10].body.match(/^- /gm), `${lang}: asistentes de IA`).toHaveLength(6);
      expect(sections[10].body, lang).toMatch(/6\.1\.f|Abs\. 1 lit\. f/);
      // Apartado 10: lista de espera del Boat Club (datos, responsable, finalidad, base, conservacion,
      // destinatarios, medicion, derechos), con el buzon escrito, no el de la escuela.
      const club = sections[9].body;
      expect(club.match(/^- /gm), `${lang}: boat club`).toHaveLength(8);
      expect(club, lang).toContain("DAMAR COSTA BRAVA S.L.");
      expect(club, lang).toContain("costabravarentaboat@gmail.com");
      expect(club, lang).toContain("aepd.es");
      sections.forEach((s, i) =>
        expect(s.title, `${lang} apartado ${i + 1}`).toMatch(new RegExp(`^${i + 1}\\. `))
      );
      const { body } = sections[WAITLIST_SECTION];
      expect(
        body.match(/^- /gm),
        `${lang}: datos, responsable, finalidad, base, conservacion, destinatarios, derechos`
      ).toHaveLength(7);
      expect(body, lang).toContain("DAMAR COSTA BRAVA S.L.");
      expect(body, lang).toMatch(/6\.1\.a|Abs\. 1 lit\. a/);
      expect(body, lang).toContain("aepd.es");
      // El buzon lo rellena la pagina desde ESCOLA_NAUTICA_DOMAIN: el marcador aparece una vez y el dominio no se escribe.
      expect(body.match(/\{schoolEmail\}/g), lang).toHaveLength(1);
      if (!["es", "ca", "en"].includes(lang))
        expect(body, lang).not.toContain(new URL(ESCOLA_NAUTICA_DOMAIN).hostname);
    });
  }

  for (const lang of ["es", "ca", "en"] as const) {
    it(`${lang}: repite el aviso de datos del hub, sin cambiar una palabra`, () => {
      const { body } = LOCALES[lang].legalPages!.privacy!.sections[WAITLIST_SECTION];
      for (const item of escolaNauticaHubCopy(lang)!.dataInfo.items) {
        expect(body, `${lang}: ${item.title}`).toContain(
          `${item.title}: ${item.desc.replaceAll(SCHOOL_MAILBOX, "{schoolEmail}")}`
        );
      }
    });
  }
});
