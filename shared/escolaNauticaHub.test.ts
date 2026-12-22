import { describe, it, expect } from "vitest";
import {
  ESCOLA_NAUTICA_HUB_LANGS,
  SCHOOL_MAILBOX,
  SCHOOL_PRICES,
  escolaNauticaHubCopy,
  schoolHubJsonLd,
  schoolPrice,
  type SchoolHubCopy,
} from "./escolaNauticaHub";
import {
  SCHOOL_HUB_SLUGS,
  getSchoolHubPath,
  isForeignLanguageSlug,
  isSchoolHubSlug,
  switchLanguagePath,
} from "./i18n-routes";
import { SUPPORTED_LANGUAGES } from "./seoConstants";

// El hub existe en es/ca/en (los idiomas de la escuela) y es un 404 real en los otros cinco.
// La escuela NO esta autorizada: este copy no puede prometer lo que ella no controla (ver
// escolaNauticaLinks.test.ts, de donde salen las mismas reglas).
const HUB_LANGS = ["es", "ca", "en"] as const;
const OTHER_LANGS = SUPPORTED_LANGUAGES.filter(l => !(HUB_LANGS as readonly string[]).includes(l));
const BASE = "https://www.costabravarentaboat.com";

function allStrings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach(v => allStrings(v, out));
  else if (value && typeof value === "object")
    Object.values(value).forEach(v => allStrings(v, out));
  return out;
}
const textOf = (c: SchoolHubCopy): string => allStrings(c).join("\n");

describe("hub de la escuela: slugs y gate de idioma", () => {
  it("las tres URLs son las fijadas", () => {
    expect(getSchoolHubPath("es")).toBe("/es/escuela-nautica-blanes");
    expect(getSchoolHubPath("ca")).toBe("/ca/escola-nautica-blanes");
    expect(getSchoolHubPath("en")).toBe("/en/nautical-school-blanes");
  });

  it("no hay ruta ni copy en de/fr/it/nl/ru", () => {
    expect(OTHER_LANGS.sort()).toEqual(["de", "fr", "it", "nl", "ru"]);
    for (const lang of OTHER_LANGS) {
      expect(getSchoolHubPath(lang), lang).toBeNull();
      expect(escolaNauticaHubCopy(lang), lang).toBeNull();
    }
  });

  it("los slugs, los idiomas del copy y el gate dicen lo mismo", () => {
    expect([...ESCOLA_NAUTICA_HUB_LANGS].sort()).toEqual([...HUB_LANGS].sort());
    expect(Object.keys(SCHOOL_HUB_SLUGS).sort()).toEqual([...HUB_LANGS].sort());
  });

  it("isSchoolHubSlug reconoce los tres slugs y nada mas", () => {
    for (const slug of Object.values(SCHOOL_HUB_SLUGS)) expect(isSchoolHubSlug(slug)).toBe(true);
    expect(isSchoolHubSlug("licencia-navegacion-titulin")).toBe(false);
  });

  it("un slug de otro idioma dentro de es/ca/en es duplicado (301); en el resto no es 'foreign' sino 404", () => {
    expect(isForeignLanguageSlug("/es/nautical-school-blanes")).toBe(true);
    expect(isForeignLanguageSlug("/en/escuela-nautica-blanes")).toBe(true);
    expect(isForeignLanguageSlug("/es/escuela-nautica-blanes")).toBe(false);
    for (const lang of OTHER_LANGS) {
      expect(isForeignLanguageSlug(`/${lang}/escuela-nautica-blanes`), lang).toBe(false);
    }
  });

  it("el selector de idioma lleva al hub equivalente en es/ca/en y a la home en los demas", () => {
    expect(switchLanguagePath("/es/escuela-nautica-blanes", "en")).toBe(
      "/en/nautical-school-blanes"
    );
    expect(switchLanguagePath("/en/nautical-school-blanes", "ca")).toBe(
      "/ca/escola-nautica-blanes"
    );
    expect(switchLanguagePath("/es/escuela-nautica-blanes", "de")).toBe("/de/");
  });
});

describe("hub de la escuela: el copy no promete lo que la escuela no controla", () => {
  it("es/ca/en tienen la misma estructura", () => {
    const shape = (c: SchoolHubCopy) => [
      c.facts.length,
      c.course.steps.length,
      c.prices.plans.length,
      c.prices.details.length,
      c.requirements.items.length,
      c.faq.length,
      c.towns.items.length,
      c.tourists.blocks.map(b => b.items.length).join("-"),
      c.program.conditions.length,
      c.program.faq.length,
      c.program.split.length,
      c.dataInfo.items.length,
    ];
    expect(shape(escolaNauticaHubCopy("ca")!)).toEqual(shape(escolaNauticaHubCopy("es")!));
    expect(shape(escolaNauticaHubCopy("en")!)).toEqual(shape(escolaNauticaHubCopy("es")!));
  });

  it("las unicas cifras son los seis precios previstos, y el bloque dice que hoy no se puede reservar", () => {
    const permitidas = SCHOOL_PRICES.flatMap(p => [p.weekday, p.weekend]);
    const noReservable =
      /IVA incluido.*Hoy no se puede reservar|IVA inclòs.*Avui no es pot reservar|VAT included.*You can't book yet/;
    for (const lang of HUB_LANGS) {
      const c = escolaNauticaHubCopy(lang)!;
      expect(c.prices.plans, lang).toHaveLength(SCHOOL_PRICES.length);
      expect(c.prices.note, lang).toMatch(noReservable);
      expect(c.prices.title, lang).toMatch(/previstos|expected/i);
      const texto = textOf(c);
      const cifras = [...texto.matchAll(/(\d[\d.,]*)\s*(?:€|eur)|€\s*(\d[\d.,]*\d)/gi)].map(m =>
        Number(m[1] ?? m[2])
      );
      for (const n of cifras) expect(permitidas, `${lang} ${n}`).toContain(n);
      // La pregunta del precio lleva las seis, con el formato del idioma.
      for (const n of permitidas) expect(texto, lang).toContain(schoolPrice(lang, n));
      // Ninguna frase vuelve a negar que haya precios.
      expect(texto, lang).not.toMatch(/\b(ni|sin) precio|\b(ni|sense) preu|no (published )?price/i);
      // La teoria es presencial; que sea a bordo no lo dice la escuela.
      expect(texto, lang).not.toMatch(
        /presencial y a bordo|presencial i a bord|in person and on board/i
      );
    }
  });

  it("no vende: ningun imperativo de compra", () => {
    const selling =
      /reserva (tu|la)|inscr[ií]b(ete|ase)|apúntate al curso|book (now|your)|sign up for|enrol now/i;
    for (const lang of HUB_LANGS)
      expect(textOf(escolaNauticaHubCopy(lang)!).match(selling), lang).toBeNull();
  });

  it("no promete fecha de apertura (solo vale el 1 de octubre de 2026 del RD)", () => {
    const fecha =
      /\b20(2[7-9]|[3-9]\d)\b|\b(enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|gener|febrer|marc|maig|juny|juliol|agost|setembre|novembre|desembre|january|february|march|april|may|june|july|august|september|october|november|december)\b/i;
    for (const lang of HUB_LANGS) {
      const texto = textOf(escolaNauticaHubCopy(lang)!).replace(
        /1 de octubre de 2026|l?'?1 d'octubre del? 2026|1 October 2026/gi,
        ""
      );
      expect(texto.match(fecha), lang).toBeNull();
    }
  });

  it("dice, en el hero y en el bloque de estado, que la escuela todavia no esta autorizada", () => {
    const noAutorizada =
      /no está autorizada|no està autoritzada|not authorised yet|awaiting authorisation|en trámite de autorización|en tràmit d'autorització/i;
    for (const lang of HUB_LANGS) {
      const c = escolaNauticaHubCopy(lang)!;
      expect(c.hero.subtitle, `${lang} hero`).toMatch(noAutorizada);
      expect(c.status.callout, `${lang} status`).toMatch(noAutorizada);
    }
  });

  it("dice que no hay matricula ni fechas y que lo unico abierto es la lista de espera", () => {
    for (const lang of HUB_LANGS) {
      const { hero, status } = escolaNauticaHubCopy(lang)!;
      expect(`${hero.subtitle} ${status.callout}`.toLowerCase(), lang).toMatch(
        /no hay matrícula|no hi ha matrícula|no enrolment/
      );
      expect(status.callout.toLowerCase(), lang).toMatch(
        /lista de espera|llista d'espera|waiting list/
      );
    }
  });

  it("nada de lo que hace la escuela va en presente", () => {
    const presente =
      /\b(imparte|imparteix|teaches|expide|expedeix|issues|matricula a|ofrece|ofereix|offers|certifica|certifies|organiza|organitza|organises)\b/i;
    for (const lang of HUB_LANGS) {
      expect(textOf(escolaNauticaHubCopy(lang)!).match(presente), lang).toBeNull();
    }
  });

  it("no escribe el dominio ni el correo de la escuela, ni afirma el PNB/PER propio", () => {
    for (const lang of HUB_LANGS) {
      // El buzon sale de ESCOLA_NAUTICA_DOMAIN en tiempo de ejecucion (el programa y el aviso de
      // datos lo piden con su redaccion exacta); cualquier otro correo o dominio sigue prohibido.
      const t = textOf(escolaNauticaHubCopy(lang)!).replaceAll(SCHOOL_MAILBOX, "");
      expect(t, lang).not.toMatch(/escolanautica|\.cat\b|@/i);
      expect(t, lang).not.toMatch(/todo riesgo|all[- ]risk/i);
    }
  });

  it("sin em dashes ni emojis (reglas del design system)", () => {
    for (const lang of HUB_LANGS) {
      const t = textOf(escolaNauticaHubCopy(lang)!);
      expect(t, lang).not.toContain("—");
      expect(t, lang).not.toMatch(/\p{Extended_Pictographic}/u);
    }
  });

  it("el titulo y la descripcion caben en SERP", () => {
    for (const lang of HUB_LANGS) {
      const { seoTitle, seoDescription } = escolaNauticaHubCopy(lang)!;
      expect(seoTitle.length, lang).toBeLessThanOrEqual(65);
      expect(seoDescription.length, lang).toBeLessThanOrEqual(160);
      expect(seoDescription.length, lang).toBeGreaterThan(80);
    }
  });
});

describe("hub de la escuela: JSON-LD", () => {
  it("solo WebPage + FAQPage + BreadcrumbList, sin nodo de precio, oferta, rating ni organizacion educativa", () => {
    for (const lang of HUB_LANGS) {
      const nodes = schoolHubJsonLd(lang, BASE);
      expect(
        nodes.map(n => n["@type"]),
        lang
      ).toEqual(["WebPage", "FAQPage", "BreadcrumbList"]);
      const dump = JSON.stringify(nodes);
      for (const banned of [
        "offers",
        "price",
        "aggregateRating",
        "EducationalOrganization",
        "Service",
        "Course",
      ]) {
        expect(dump, `${lang} ${banned}`).not.toContain(`"${banned}`);
      }
    }
  });

  it("FAQPage refleja las preguntas de la pagina y el breadcrumb apunta a su propia URL", () => {
    for (const lang of HUB_LANGS) {
      const c = escolaNauticaHubCopy(lang)!;
      const [web, faq, crumbs] = schoolHubJsonLd(lang, BASE) as unknown as [
        { url: string },
        { mainEntity: Array<{ name: string }> },
        { itemListElement: Array<{ item: string }> },
      ];
      expect(faq.mainEntity.map(q => q.name)).toEqual([...c.faq, ...c.program.faq].map(f => f.q));
      expect(web.url).toBe(`${BASE}${getSchoolHubPath(lang)}`);
      expect(crumbs.itemListElement[1].item).toBe(`${BASE}${getSchoolHubPath(lang)}`);
    }
  });

  it("el aviso de datos nombra al responsable y la base legal, y la casilla sigue siendo obligatoria", () => {
    for (const lang of HUB_LANGS) {
      const c = escolaNauticaHubCopy(lang)!;
      const t = c.dataInfo.items.map(i => `${i.title} ${i.desc}`).join("\n");
      expect(t, lang).toContain("DAMAR COSTA BRAVA S.L.");
      expect(t, lang).toMatch(/6\.1\.a/);
      expect(t, lang).toContain(SCHOOL_MAILBOX);
      expect(c.form.errors.consent.length, lang).toBeGreaterThan(5);
    }
  });

  it("las condiciones del 10 % dicen que hoy no hay matricula y que los precios son previstos, en las palabras de la escuela", () => {
    for (const lang of HUB_LANGS) {
      const { conditions } = escolaNauticaHubCopy(lang)!.program;
      expect(conditions, lang).toHaveLength(6);
      expect(conditions.join("\n").toLowerCase(), lang).toMatch(
        /no hay matrícula abierta y los precios publicados son los previstos|no hi ha matrícula oberta i els preus publicats són els previstos|enrolment is not open and the published prices are the expected ones/
      );
    }
  });

  it("el programa no deja marcadores sin resolver ni correos ajenos", () => {
    for (const lang of HUB_LANGS) {
      const t = textOf(escolaNauticaHubCopy(lang)!);
      expect(t, lang).not.toMatch(/\{[a-z]+\}/i);
    }
  });

  it("el FAQPage lleva las preguntas del curso Y las del programa", () => {
    for (const lang of HUB_LANGS) {
      const c = escolaNauticaHubCopy(lang)!;
      const [, faq] = schoolHubJsonLd(lang, BASE) as unknown as [
        unknown,
        { mainEntity: unknown[] },
      ];
      expect(faq.mainEntity, lang).toHaveLength(c.faq.length + c.program.faq.length);
    }
  });

  it("la promesa del 10 % y sus condiciones quedan fijadas tal cual (cambiarlas es decision del dueno, no un retoque de copy)", () => {
    // El buzon sale de ESCOLA_NAUTICA_DOMAIN (el literal no se escribe en ficheros nuevos) y el espacio duro,
    // que la escuela usa en "10 %", se escribe como <nbsp> para que el snapshot sea ASCII y visible.
    const fijo = (x: string) =>
      x.replaceAll(SCHOOL_MAILBOX, "{email}").replaceAll("\u00a0", "<nbsp>");
    const pin = Object.fromEntries(
      HUB_LANGS.map(lang => {
        const { earlyBird, successEarlyBird, conditions } = escolaNauticaHubCopy(lang)!.program;
        return [
          lang,
          {
            earlyBird: fijo(earlyBird),
            successEarlyBird: fijo(successEarlyBird),
            conditions: conditions.map(fijo),
          },
        ];
      })
    );
    expect(pin).toMatchInlineSnapshot(`
      {
        "ca": {
          "conditions": [
            "Al curs els descomptes se sumen, fins a un 30 %: el del codi d'un amic, el de client de Costa Brava Rent a Boat i el d'apuntar-te abans que obrim.",
            "El teu descompte en el lloguer té sostre: el 30 %. A partir del segon amic que fa el curs, deixa de pujar.",
            "És personal i va lligat al teu telèfon. No es traspassa ni es ven, i reenviar el teu codi no trasllada el teu descompte a una altra persona.",
            "Els descomptes s'apliquen quan l'escola obri i hi hagi convocatòria. Avui no hi ha matrícula oberta i els preus publicats són els previstos, no els definitius.",
            "El descompte del lloguer l'aplica Costa Brava Rent a Boat sobre les seves embarcacions amb llicència, i va amb tu mentre lloguis: no caduca.",
            "Si demanes que t'esborrem de la llista d'espera, el teu codi deixa de valer en aquell moment. És la teva dada, i esborrar-la l'esborra sencera.",
          ],
          "earlyBird": "10<nbsp>% de descompte si t'apuntes abans d'obrir.",
          "successEarlyBird": "Tens un 10<nbsp>% al curs per apuntar-te abans que obrim.",
        },
        "en": {
          "conditions": [
            "On the course the discounts add up, to a maximum of 30 %: the friend's code, the Costa Brava Rent a Boat customer discount and the one for joining before we open.",
            "Your hire discount has a ceiling: 30 %. From the second friend who takes the course, it stops going up.",
            "It is personal and tied to your phone number. It cannot be transferred or sold, and forwarding your code does not pass your discount to anybody else.",
            "The discounts apply once the school opens and there are course dates. Today enrolment is not open and the published prices are the expected ones, not final.",
            "The hire discount is applied by Costa Brava Rent a Boat on its licence-class boats, and it stays with you as long as you keep hiring: it doesn't expire.",
            "If you ask us to delete you from the waiting list, your code stops working at that moment. It is your data, and deleting it deletes all of it.",
          ],
          "earlyBird": "10<nbsp>% off if you sign up before we open.",
          "successEarlyBird": "You have 10<nbsp>% off the course for signing up before we open.",
        },
        "es": {
          "conditions": [
            "En el curso los descuentos se suman, hasta un 30 %: el del código de un amigo, el de cliente de Costa Brava Rent a Boat y el de apuntarte antes de que abramos.",
            "Tu descuento en el alquiler tiene techo: el 30 %. A partir del segundo amigo que hace el curso, deja de subir.",
            "Es personal y va atado a tu teléfono. No se traspasa ni se vende, y reenviar tu código no traslada tu descuento a otra persona.",
            "Los descuentos se aplican cuando la escuela abra y haya convocatoria. Hoy no hay matrícula abierta y los precios publicados son los previstos, no los definitivos.",
            "El descuento del alquiler lo aplica Costa Brava Rent a Boat sobre sus barcos con licencia, y va contigo mientras alquiles: no caduca.",
            "Si pides que te borremos de la lista de espera, tu código deja de valer en ese momento. Es tu dato, y borrarlo lo borra entero.",
          ],
          "earlyBird": "10<nbsp>% de descuento si te apuntas antes de abrir.",
          "successEarlyBird": "Tienes un 10<nbsp>% en el curso por apuntarte antes de que abramos.",
        },
      }
    `);
  });
});
