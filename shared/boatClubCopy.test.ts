import { describe, it, expect } from "vitest";
import { es } from "@/i18n/es";
import { ca } from "@/i18n/ca";
import { en } from "@/i18n/en";
import { de } from "@/i18n/de";
import { fr } from "@/i18n/fr";
import { it as itLocale } from "@/i18n/it";
import { nl } from "@/i18n/nl";
import { ru } from "@/i18n/ru";
import {
  BOAT_CLUB_FEATURE_KINDS,
  BOAT_CLUB_MONTHLY_EUR,
  BOAT_CLUB_OFFSEASON_MONTHLY_EUR,
  BOAT_CLUB_SEASON_MONTHS,
  BOAT_CLUB_SIGNUP_EUR,
  boatClubCostPerOuting,
  boatClubOffersJsonLd,
  boatClubSeasonTotals,
} from "./boatClubPricing";

// El Boat Club esta en pre-lanzamiento: lista de espera, sin cobros, sin fecha, sin poliza
// documentada ni cifra de plazas cerrada. Este guardian vigila que la landing no prometa en
// ningun idioma lo que el repo del club decia y esta web no puede cumplir (art. 61.2 TRLGDCU:
// lo publicado es exigible). Ver CLAUDE.md, "Hechos canonicos".

const LOCALES = { es, ca, en, de, fr, it: itLocale, nl, ru };

const FORBIDDEN: Array<[string, RegExp]> = [
  ["seguro todo riesgo", /todo riesgo|all[- ]risks?|tous risques|vollkasko|tot risc|tutto rischio|allrisk|все риски|всех рисков/i],
  ["navegacion ilimitada", /ilimitad|unlimited|illimit|unbegrenzt|onbeperkt|sense l[ií]mit|безлимит|неограничен/i],
  // El alta (500 EUR) es legitima; lo prohibido es valorar la LNB en euros dentro de la misma frase.
  ["LNB incluida valorada en euros", /(lnb|licen[cs]\w*|lizenz|licentie|лицензи\w*)[^"]{0,80}\b250\s?(€|eur)|\b250\s?(€|eur)[^"]{0,80}(lnb|licen[cs]\w*|lizenz|licentie|лицензи\w*)/i],
  // El cupo (12 socios por barco, 6 con fin de semana) es canonico desde 2026-12-03 y se publica como
  // "socios"; lo que sigue vetado es hablar de otras cifras de "plazas".
  ["cifra de plazas", /\b(8|9|15)\s+(plazas|spots|places|pla[cç]es|pl[aä]tze|plekken|posti|мест)\b/i],
  ["em/en dash", /[–—]/],
  ["competidor", /blanes boats|skipperi|click\s?&\s?boat/i],
];

describe("navigationLicensePage.bento", () => {
  const base = es.navigationLicensePage!.bento;
  for (const [lang, locale] of Object.entries(LOCALES)) {
    it(`${lang}: misma forma que es.ts, cifras iguales y sin guiones largos`, () => {
      const b = locale.navigationLicensePage!.bento;
      expect(Object.keys(b).sort()).toEqual(Object.keys(base).sort());
      for (const k of ["durationFigure", "examFigure", "rangeFigure", "lengthFigure"] as const) {
        expect(b[k], `${lang}.${k}`).toBe(base[k]);
      }
      expect(/[\u2013\u2014]/.test(JSON.stringify(b)), `${lang}: em/en dash`).toBe(false);
    });
  }
});

describe("BOAT_CLUB_FEATURE_KINDS", () => {
  it("tiene una entrada por linea de features de cada plan (iconos de la landing)", () => {
    const counts = [...es.boatClubPage.plans, es.boatClubPage.offSeason].map(p => p.features.length);
    expect(BOAT_CLUB_FEATURE_KINDS.map(k => k.length)).toEqual(counts);
  });
});

describe("boatClubPage", () => {
  const base = es.boatClubPage;

  for (const [lang, locale] of Object.entries(LOCALES)) {
    describe(lang, () => {
      const page = locale.boatClubPage;

      it("tiene la misma forma que es.ts", () => {
        expect(page, "bloque ausente").toBeDefined();
        expect(page.steps).toHaveLength(base.steps.length);
        expect(page.includes).toHaveLength(base.includes.length);
        expect(page.compare).toHaveLength(base.compare.length);
        expect(page.requirements).toHaveLength(base.requirements.length);
        expect(page.faq).toHaveLength(base.faq.length);
        expect(page.plans.map(p => p.features.length)).toEqual(base.plans.map(p => p.features.length));
        // El aviso de las 4 plazas va en los dos planes con fin de semana; Entre Semana avisa de que no lo incluye.
        expect(page.plans.map(p => Boolean(p.note))).toEqual([true, true, true]);
        expect(page.plans[0].note).not.toMatch(/\d/);
        for (const p of page.plans.slice(1)) expect(p.note).toMatch(/\b4\b/);
        expect(page.pricing.allPlans).toMatch(/\b30\b/);
        expect(page.pricing.perPartner).toContain("{amount}");
        expect(page.pricing.signupLine).toContain("{amount}");
        expect(Object.keys(page.offSeason).sort()).toEqual(Object.keys(base.offSeason).sort());
        expect(page.offSeason.features).toHaveLength(base.offSeason.features.length);
        expect(page.offSeason.price.replace(/\D/g, "")).toBe(String(BOAT_CLUB_OFFSEASON_MONTHLY_EUR));
        expect(page.offSeason.totalLine).toContain("{total}");
        expect(Object.keys(page.waitlist).sort()).toEqual(Object.keys(base.waitlist).sort());
      });

      it("lleva las reglas de fin de semana y alta, el coste por salida y la prueba social", () => {
        expect(Object.keys(page.outing).sort()).toEqual(Object.keys(base.outing).sort());
        expect(Object.keys(page.proof).sort()).toEqual(Object.keys(base.proof).sort());
        expect(JSON.stringify(page.weekend)).toMatch(/\b12\b/);
        expect(JSON.stringify(page.weekend)).toMatch(/\b4\b/);
        expect(JSON.stringify(page.weekend)).toMatch(/\b24\b/);
        expect(page.signup.rows).toHaveLength(4);
        // Las tres primeras filas son media alta; la cuarta, la salida de prueba.
        for (const r of page.signup.rows.slice(0, 3))
          expect(r.text).toContain(String(BOAT_CLUB_SIGNUP_EUR / 2));
        expect(page.signup.title).toMatch(new RegExp(String(BOAT_CLUB_SIGNUP_EUR)));
        expect(page.waitlist.privacyLink.length).toBeGreaterThan(3);
        // Los marcadores {x} de outing y proof son los de es.ts, o se pintarian en pantalla.
        const marks = (o: unknown) => (JSON.stringify(o).match(/\{\w+\}/g) ?? []).sort();
        expect(marks(page.outing)).toEqual(marks(base.outing));
        expect(marks(page.proof)).toEqual(marks(base.proof));
        expect(page.proof.text).toContain("{rating}");
        expect(page.proof.text).toContain("{count}");
      });

      it("no vuelve a prometer una app que no esta desplegada", () => {
        expect(JSON.stringify(page.steps) + JSON.stringify(page.includes)).not.toMatch(/\bapp\b/i);
      });

      it("el bento de la home tiene la misma forma que es.ts", () => {
        const sec = locale.businessLinesSection;
        expect(sec, "bloque ausente").toBeDefined();
        expect(sec.tiles).toHaveLength(3);
        for (const tile of sec.tiles) {
          expect(Object.keys(tile).sort()).toEqual(Object.keys(es.businessLinesSection.tiles[0]).sort());
        }
      });

      it("la baldosa de la escuela no da fecha, precio ni matricula", () => {
        const school = locale.businessLinesSection.tiles[2];
        expect(school.status).not.toMatch(/\d|[€$£]/);
        expect(school.status).not.toMatch(
          /enero|febrero|marzo|abril|mayo|junio|julio|agosto|septiembre|octubre|noviembre|diciembre|january|february|april|june|july|august|september|october|november|december|janvier|f[eé]vrier|mars|avril|juin|juillet|ao[uû]t|septembre|octobre|novembre|d[eé]cembre|januar|februar|m[aä]rz|juni|juli|dezember|gener|febrer|maig|juliol|setembre|desembre|gennaio|febbraio|aprile|maggio|giugno|luglio|agosto|settembre|ottobre|dicembre|januari|februari|maart|augustus|янв|февр|март|апрел|ма[йя]|июн|июл|авг|сент|октяб|нояб|декаб/i
        );
      });

      it("el ultimo requisito lleva su enlace a la licencia", () => {
        expect(page.requirements.at(-1)!.match(/\[\[[^\]]+\]\]/g)).toHaveLength(1);
      });

      it("la respuesta sobre titulacion lleva su enlace", () => {
        expect(page.faq[3].a.match(/\[\[[^\]]+\]\]/g)).toHaveLength(1);
      });

      it("RelatedContent trae sus 4 enlaces traducidos", () => {
        const rel = locale.relatedContent!.items.boatClub;
        expect(rel).toHaveLength(4);
        expect(JSON.stringify(rel)).not.toMatch(/[–—]/);
        expect(page.closeTitle).toMatch(/Blanes|Бланес/);
      });

      it("respeta los limites de SEO", () => {
        expect(page.seoTitle.length).toBeLessThanOrEqual(65);
        expect(page.seoDescription.length).toBeLessThanOrEqual(160);
        expect(page.hero.eyebrow).toMatch(/Blanes|Бланес/);
        expect(page.seoTitle + page.hero.title).toMatch(/Blanes|Бланес/);
      });

      it("mantiene los precios y las condiciones", () => {
        // Currency position changes per language (200 € / €200): compare the amount only.
        expect(page.plans.map(p => p.price.replace(/\D/g, ""))).toEqual(
          base.plans.map(p => p.price.replace(/\D/g, ""))
        );
        expect(page.plansFootnote).toMatch(new RegExp(String(BOAT_CLUB_SIGNUP_EUR)));
        // Temporada de abril a octubre: 7 cuotas, ya no hay permanencia de 12 meses.
        expect(page.plansFootnote).toMatch(new RegExp(`\\b${BOAT_CLUB_SEASON_MONTHS}\\b`));
        expect(page.plansFootnote).not.toMatch(/\b12\b/);
        expect(page.faq[5].a).not.toMatch(/\b12\b/);
      });

      it("las cifras de la landing salen de shared/boatClubPricing.ts", () => {
        expect(page.plans.map(p => Number(p.price.replace(/\D/g, "")))).toEqual([...BOAT_CLUB_MONTHLY_EUR]);
        expect(Object.keys(page.pricing).sort()).toEqual(Object.keys(base.pricing).sort());
        // Los dos textos con {total} llevan el marcador, y la linea mensual tambien {months}.
        expect(page.pricing.monthlyLine).toContain("{months}");
        expect(page.pricing.monthlyLine).toContain("{total}");
        expect(page.pricing.upfrontLine).toContain("{total}");
        expect(boatClubSeasonTotals(220)).toEqual({ monthlyTotal: 1540, upfrontTotal: 1386 });
        // Coste por salida (modelo-temporada-cbrbc.md 7.3): EW 12 = 128, SC 17 = 144, Duo por socio 12 = 143.
        expect(boatClubCostPerOuting(220, 12)).toBe(128);
        expect(boatClubCostPerOuting(350, 17)).toBe(144);
        expect(boatClubCostPerOuting(490, 12, 2)).toBe(143);
        const offers = boatClubOffersJsonLd(page.plans.map(p => p.name), "https://example.com/", page.offSeason.name);
        expect(offers.map(o => o.price)).toEqual([...BOAT_CLUB_MONTHLY_EUR, BOAT_CLUB_OFFSEASON_MONTHLY_EUR]);
        expect(offers.map(o => o.name)).toEqual([...page.plans.map(p => p.name), page.offSeason.name]);
      });

      it("no promete lo que no puede cumplir", () => {
        // La seccion de la home (boatClubSection) dice lo mismo que la landing: misma vigilancia.
        const text = JSON.stringify(page) + JSON.stringify(locale.businessLinesSection) + JSON.stringify([locale.hero.title, locale.hero.subtitleLine1, locale.hero.summaryGeoPostEra]);
        for (const [what, re] of FORBIDDEN) {
          expect(re.test(text), `${lang}: ${what}`).toBe(false);
        }
      });
    });
  }
});
