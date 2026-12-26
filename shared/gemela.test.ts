import { describe, expect, it } from "vitest";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { BOAT_DATA } from "./boatData";
import { escolaNauticaHandoff, ESCOLA_NAUTICA_LANGS } from "./escolaNauticaLinks";
import { SCHOOL_PRICES, escolaNauticaHubCopy } from "./escolaNauticaHub";
import { SCHOOL_PROGRAM } from "./escolaNauticaHubProgram";
import {
  SCHOOL_DISCOUNT_CAP,
  SCHOOL_GROUP_MAX,
  SCHOOL_WAITLIST_DISCOUNT,
  schoolPlansCopy,
} from "./escolaNauticaPlans";

/**
 * Cruce con la web HERMANA (`escolanauticablanes`), el espejo del test que ella
 * tiene contra esta.
 *
 * Las dos son del mismo dueño y hablan de la misma escuela, los mismos barcos y
 * la misma titulación. El 22-sep-2026 se cruzaron por primera vez y no
 * cuadraban: aquí se afirmaba **en presente** que la escuela «imparte» la
 * licencia —en el JSON-LD que sirve a GPTBot y ClaudeBot, con el AGR163 sin
 * resolver—, el Pacific Craft se publicaba a 6,24 m *y* como apto para una
 * licencia que topa en 6, y el glosario decía que la Licencia de Navegación
 * lleva examen.
 *
 * 🔴 **No es un import entre repos, y no puede serlo.** Se despliegan por
 * separado; acoplarlos en build sería peor que el problema. Lee los ficheros de
 * la hermana **si están en disco** —lo están en el Mac, donde los dos repos son
 * hermanos de carpeta— y **se salta la prueba si no**, que es lo que pasa en el
 * contenedor del VPS. Caza la deriva donde se trabaja, y no rompe el deploy
 * donde no puede comprobarla.
 *
 * El test de allí existe igual. Hacen falta los dos: quien trabaja en este repo
 * ejecuta estos tests, no los de la escuela.
 *
 * Si falla, la pregunta NO es «¿cómo lo relajo?» sino «¿cuál de las dos webs
 * está mintiendo?».
 */
const HERMANA = path.resolve(__dirname, "..", "..", "escolanauticablanes");
const hay = existsSync(HERMANA);
const leer = (rel: string) => readFileSync(path.join(HERMANA, rel), "utf8");

describe.skipIf(!hay)("lo que las dos webs dicen de la escuela y de la flota", () => {
  it("las esloras de la flota con licencia son las mismas a los dos lados", () => {
    /*
     * El «625» del Pacific Craft es nombre comercial, no medida: su eslora de
     * inscripción son 5,90 m. Esa es la que decide si entra en la licencia, y
     * la que la escuela publica en su copy.
     */
    const flota = leer("shared/i18n/es.ts");
    for (const [barco, eslora] of [
      ["Trimarchi 57S", "5,70 m"],
      ["Pacific Craft 625", "5,90 m"],
      ["Mingolla Brava 19", "5,99 m"],
    ]) {
      expect(flota, `la hermana ya no publica ${barco} a ${eslora}`).toContain(
        `${barco} · ${eslora}`
      );
    }

    // Y aquí ninguna puede pasar de los 6 m de la licencia: la ficha decía
    // 6,24 m y a la vez «Requiere Licencia de Navegación (LN) o superior».
    for (const [id, barco] of Object.entries(BOAT_DATA)) {
      const largo = Number(barco.specifications?.length?.replace(/[^\d,]/g, "").replace(",", "."));
      if (!largo) continue;
      expect(largo, `${id} pasa del límite de la LN`).toBeLessThan(6);
    }
  });

  it("ninguna de las dos promete FECHA DE APERTURA", () => {
    // La escuela retiró «abril de 2027» porque depende de una resolución que no
    // controla nadie de aquí; su constante `OPENING` es hoy un adverbio. Dos
    // webs del mismo dueño no pueden prometer cosas distintas sobre la misma.
    expect(leer("shared/business.ts")).toMatch(/export const OPENING = "(?!.*20\d\d)[^"]+"/);
    for (const lang of ESCOLA_NAUTICA_LANGS) {
      const h = escolaNauticaHandoff(lang, "titulin-course")!;
      expect(`${h.title} ${h.body} ${h.finalTitle} ${h.finalBody}`, lang).not.toMatch(
        /\b20(2[7-9]|[3-9]\d)\b/
      );
    }
  });

  it("el tope del descuento es el mismo a los dos lados", () => {
    // Allí se dibuja en `EscaleraDescuento`; aquí lo aplica el CRM. Si dejan de
    // cuadrar, alguien cobra un porcentaje que la web no prometió.
    expect(leer("shared/business.ts")).toMatch(/TOPE_DESCUENTO_CBRB = 30\b/);
    expect(
      readFileSync(path.join(__dirname, "..", "server/storage/promotions.ts"), "utf8")
    ).toMatch(/capped at 30|cap.*\b30\b/i);
  });
});

describe.skipIf(!hay)("los precios previstos del hub son los que publica la escuela", () => {
  it("las seis cifras", () => {
    const precios = leer("client/src/components/nueva/precios.ts");
    const de = (nombre: string) => {
      const m = precios.match(new RegExp(`${nombre} = \\{ entre: (\\d+), fin: (\\d+) \\}`));
      return m && { weekday: Number(m[1]), weekend: Number(m[2]) };
    };
    expect(SCHOOL_PRICES).toEqual(["PRECIO_INDIVIDUAL", "PRECIO_PAREJA", "PRECIO_GRUPO"].map(de));
    expect(precios).toMatch(/GRUPO_MAX = 6\b/);
  });

  it("la nota de los precios, los nombres de los planes y las ventajas", () => {
    const norm = (x: string) => x.replaceAll("\u00a0", " ").replaceAll("\\u00a0", " ");
    const fuente = norm(
      leer("client/src/components/nueva/planesCopy.ts") +
        leer("client/src/components/nueva/planesTiersCopy.ts")
    );
    for (const lang of ["es", "ca", "en"] as const) {
      const { note, plans, details } = escolaNauticaHubCopy(lang)!.prices;
      for (const texto of [note, ...plans.map(p => p.name)]) expect(fuente, lang).toContain(texto);
      const [primero, vida] = norm(details[2].desc).split(/ (?:y|i|and) (?=10 %)/);
      // The school now splits the first-rental line in two ("15 %" + "en tu primer alquiler").
      const { pct, first } = schoolPlansCopy(lang)!.block.rental;
      expect(primero.startsWith(norm(pct)) && primero.includes(first), `${lang}: ${primero}`).toBe(
        true
      );
      expect(fuente, lang).toContain(vida.replace(/\.$/, ""));
    }
  });
});

describe.skipIf(!hay)("los planes del titulín, palabra por palabra", () => {
  const norm = (x: string) => x.replaceAll("\u00a0", " ").replaceAll("\\u00a0", " ");

  it("los descuentos y el aforo", () => {
    const negocio = leer("shared/business.ts");
    expect(negocio).toContain(`DESCUENTO_LISTA_ESPERA = ${SCHOOL_WAITLIST_DISCOUNT};`);
    expect(negocio).toContain(`TOPE_DESCUENTO_CURSO = ${SCHOOL_DISCOUNT_CAP};`);
    expect(leer("client/src/components/nueva/precios.ts")).toContain(
      `GRUPO_MAX = ${SCHOOL_GROUP_MAX};`
    );
  });

  for (const lang of ["es", "ca", "en"] as const) {
    it(lang, () => {
      const fuente = norm(
        ["planesCopy.ts", "planesTiersCopy.ts", "PrecioDetalle.tsx"]
          .map(f => leer(`client/src/components/nueva/${f}`))
          .join("\n") + leer(`shared/i18n/${lang}.ts`)
      );
      // `lead` is the only text of this site: whose prices these are, and that nothing can be booked.
      const { lead, ...resto } = schoolPlansCopy(lang)!;
      const textos: string[] = [];
      JSON.stringify(resto, (_k, v) => (typeof v === "string" && textos.push(v), v));
      expect(textos.length).toBeGreaterThan(60);
      expect(
        textos.filter(t => !fuente.includes(norm(t))),
        lang
      ).toEqual([]);
      expect(lead).toMatch(
        /Todavía no está autorizada|Encara no està autoritzada|not authorised yet/
      );
    });
  }
});

describe.skipIf(!hay)("el programa de la escuela dentro del hub, palabra por palabra", () => {
  /*
   * La web principal de la escuela es la suya y aqui se publica una copia de las condiciones del 10 %:
   * el dueno decidio que vayan con SU redaccion exacta. `escolaNauticaHubProgram.ts` solo
   * resuelve marcadores ({sitio}, {tope}, el enlace), cambia un guion largo por una coma y deja el
   * correo como {email}; {pct} es el 10 de `DESCUENTO_LISTA_ESPERA`. Todo lo demas tiene que seguir apareciendo tal cual en su diccionario:
   * si ella reescribe una condicion, este test avisa de que el hub ha quedado desfasado.
   */
  for (const lang of ["es", "ca", "en"] as const) {
    it(lang, () => {
      // Un espacio duro puede estar escrito como caracter o como \\u00a0 en el fuente: se igualan.
      const norm = (x: string) => x.replaceAll("\u00a0", " ").replaceAll("\\u00a0", " ");
      const crudo = leer(`shared/i18n/${lang}.ts`)
        .replaceAll("{sitio}", "Costa Brava Rent a Boat")
        .replaceAll("{tope}", "30")
        .replaceAll("{pct}", "10")
        .replaceAll(" \u2014 ", ", ");
      // {enlace} es un enlace en su web (a la empresa hermana o a «seis horas en un dia»): aqui es el
      // texto del enlace, asi que se prueban las dos lecturas.
      const textoEnlace = crudo.match(/amigoEnlace:\s*"([^"]+)"/)?.[1] ?? "";
      const fuente = norm(
        [
          crudo.replaceAll("{enlace}", "Costa Brava Rent a Boat"),
          crudo.replaceAll("{enlace}", textoEnlace),
        ].join("\n")
      );
      const p = SCHOOL_PROGRAM[lang];
      const enFuente = (texto: string) =>
        // El correo es un marcador aqui y una direccion alli: se compara por el trozo anterior y el posterior.
        texto.split("{email}").every(trozo => !trozo || fuente.includes(norm(trozo)));
      for (const texto of [
        ...p.conditions,
        p.lead,
        p.yourCode,
        p.successEarlyBird,
        ...p.customer,
        ...p.how,
        ...p.split.flatMap(x => [x.title, x.desc]),
        p.titleA,
        p.titleB,
        p.howTitle,
        p.customerTitle,
        p.conditionsTitle,
        p.faqTitle,
        ...p.faq.flatMap(f => [f.q, f.a]),
      ]) {
        expect(
          enFuente(texto),
          `${lang}: ya no coincide con la escuela: ${texto.slice(0, 80)}`
        ).toBe(true);
      }
      // The school no longer writes this sentence whole: the figure is DESCUENTO_LISTA_ESPERA and the rest is `early.one`.
      expect(p.earlyBird, lang).toContain(`${SCHOOL_WAITLIST_DISCOUNT * 100}\u00a0%`);
      expect(p.earlyBird, lang).toContain(schoolPlansCopy(lang)!.early.one);
      expect(p.conditions, lang).toHaveLength(6);
    });
  }
});
