import { ArrowRight, Search, X } from "lucide-react";
import { SEO } from "@/components/SEO";
import { SiWhatsapp } from "@/components/icons/BrandIcons";
import { useBookingModal } from "@/hooks/bookingModalContext";
import { Fold, H2, PageHero, Sheet, PageShell } from "@/components/page";
import { PILL_ARROW, PILL_CTA } from "@/components/page/cta";
import { useLanguage } from "@/hooks/use-language";
import {
  getSEOConfig,
  generateHreflangLinks,
  generateCanonicalUrl,
  generateBreadcrumbSchema,
} from "@/utils/seo-config";
import { openWhatsApp } from "@/utils/whatsapp";
import { useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Boat } from "@shared/schema";
import { useTranslations } from "@/lib/translations";
import { computeFaqVars, substituteFaqVars } from "@/utils/faqVars";
import { cn } from "@/lib/utils";

// Category definitions: maps UI-stable category id -> list of AccordionItem
// values with their matching fp.items key. The accordion `value` keys are
// kebab-case (stable URLs / testids); fp.items keys are camelCase (i18n).
//
// Everything below comes from t.faqPage.items, which is already translated
// to all 8 locales via npm run i18n:translate. Rich JSX bodies (bullets,
// inline CTAs) were replaced with plain-text answers -- the SEO schema
// already used the plain text, so now UI and schema show the same content
// in the user's language.
interface CategoryDef {
  id: string;
  items: Array<{ value: string; fpKey: string }>;
}

const CATEGORIES: CategoryDef[] = [
  {
    id: "reservas",
    items: [
      { value: "precios", fpKey: "precios" },
      { value: "reserva", fpKey: "reserva" },
      { value: "pago", fpKey: "pago" },
      { value: "cancelacion", fpKey: "cancelacion" },
      { value: "descuentos", fpKey: "descuentos" },
    ],
  },
  {
    id: "licencias",
    items: [
      { value: "sin-licencia", fpKey: "sinLicencia" },
      { value: "normativa-2026", fpKey: "normativa2026" },
      { value: "titulin", fpKey: "titulin" },
      { value: "con-licencia", fpKey: "licenciasAceptadas" },
      { value: "edad", fpKey: "edadMinima" },
      { value: "experiencia", fpKey: "experiencia" },
    ],
  },
  {
    id: "incluye",
    items: [
      { value: "incluido", fpKey: "queIncluye" },
      { value: "combustible", fpKey: "combustible" },
      { value: "extras", fpKey: "extras" },
      { value: "llevar", fpKey: "queLlevar" },
      { value: "comida-bebida", fpKey: "comidaBebida" },
    ],
  },
  {
    id: "navegacion",
    items: [
      { value: "zona", fpKey: "porDondeNavegar" },
      { value: "seguridad", fpKey: "seguridad" },
      { value: "tiempo", fpKey: "malTiempo" },
      { value: "emergencia", fpKey: "emergencia" },
      { value: "fianza", fpKey: "fianza" },
      { value: "equipamiento-seguridad", fpKey: "equipoSeguridad" },
      { value: "hasta-donde", fpKey: "hastaDondeNavegar" },
    ],
  },
  {
    id: "practica",
    items: [
      { value: "horarios", fpKey: "horarios" },
      { value: "llegada", fpKey: "llegadaPuerto" },
      { value: "parking", fpKey: "parking" },
      { value: "equipaje", fpKey: "equipaje" },
      { value: "mascotas", fpKey: "mascotas" },
      { value: "pesca", fpKey: "pesca" },
    ],
  },
  {
    id: "temporada",
    items: [
      { value: "temporada", fpKey: "temporada" },
      { value: "disponibilidad", fpKey: "disponibilidad" },
      { value: "antelacion", fpKey: "antelacion" },
    ],
  },
  {
    id: "comparativas",
    items: [
      { value: "diferencia-licencia", fpKey: "diferenciaLicencia" },
      { value: "precio-blanes-vs-lloret", fpKey: "precioBlanesVsLloret" },
      { value: "barco-grupo-grande", fpKey: "barcoGrupoGrande" },
      { value: "precio-costa-brava", fpKey: "precioCostaBrava" },
      { value: "blanes-tossa-barco", fpKey: "tossaBarco" },
      { value: "excursion-con-patron", fpKey: "excursionPatron" },
      { value: "seguro-sin-experiencia", fpKey: "seguroSinExperiencia" },
      { value: "barco-vs-excursion", fpKey: "barcoVsExcursion" },
      { value: "mejor-epoca", fpKey: "mejorEpoca" },
    ],
  },
];

/**
 * The two answers that describe a guarantee get a link to /garantias. It is a
 * separate element and never markup inside the answer string: these answers
 * feed the FAQPage JSON-LD verbatim, so an inline <a> would ship as literal
 * tags in the structured data.
 */
const GUARANTEE_FAQ_VALUES = new Set(["tiempo", "fianza"]);

/**
 * Same pattern for the licensed-fleet answers: a separate link element to the
 * licensed category page (never markup inside the answer string, it feeds the
 * FAQPage JSON-LD verbatim).
 */
const LICENSED_FAQ_VALUES = new Set(["con-licencia", "diferencia-licencia", "blanes-tossa-barco"]);

/** Lower case, no accents, no plural "s": "Mascotas" finds "mascota". */
const words = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .split(/[^\p{L}\p{N}]+/u)
    .filter(Boolean)
    .map(w => (w.length > 3 ? w.replace(/s$/, "") : w));

/** 0 = no match, 1 = in the answer, 2 = in the question. Every word typed must start some word of the text. */
const score = (query: string[], question: string, answer: string) => {
  const inQuestion = words(question);
  const all = [...inQuestion, ...words(answer)];
  const hits = (list: string[]) => query.every(q => list.some(w => w.startsWith(q)));
  return hits(inQuestion) ? 2 : hits(all) ? 1 : 0;
};

export default function FAQPage() {
  const { language, localizedPath } = useLanguage();
  const t = useTranslations();
  const seoConfig = getSEOConfig("faq", language);
  const hreflangLinks = generateHreflangLinks("faq");
  const canonical = generateCanonicalUrl("faq", language);

  const { openBookingModal } = useBookingModal();
  const [query, setQuery] = useState("");
  const [current, setCurrent] = useState(CATEGORIES[0].id);
  const indexRef = useRef<HTMLUListElement>(null);
  // Born folded: no question open by default (answers stay in the DOM).
  const [openItem, setOpenItem] = useState<string | null>(null);

  const { data: boats } = useQuery<Boat[]>({ queryKey: ["/api/boats"] });
  const faqVars = useMemo(() => computeFaqVars(boats), [boats]);
  const sub = (text: string) => substituteFaqVars(text, faqVars);

  // Always defined at runtime: useTranslations deep-merges missing keys from es.ts.
  const fp = t.faqPage!;

  const typed = query.trim();
  const askByWhatsApp = () =>
    openWhatsApp(typed ? `${fp.whatsappGenericMessage} «${typed}»` : fp.whatsappGenericMessage);

  // FAQ Schema for structured data -- rendered from live i18n so edits to
  // es.ts propagate to all 8 locales automatically.
  const faqSchemaFromI18n = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    name: fp.schemaName,
    description: fp.schemaDescription,
    mainEntity: Object.values(fp.items).map(item => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: substituteFaqVars(item.answer, faqVars),
      },
    })),
  };

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: t.breadcrumbs.home, url: "/" },
    { name: t.breadcrumbs.faq, url: "/faq" },
  ]);

  const combinedJsonLd = {
    "@context": "https://schema.org",
    "@graph": [faqSchemaFromI18n, breadcrumbSchema],
  };

  const item = (fpKey: string) =>
    (fp.items as Record<string, { question: string; answer: string } | undefined>)[fpKey];

  const found = useMemo(() => {
    const q = words(typed);
    if (!q.length) return null;
    return CATEGORIES.flatMap(c => c.items)
      .map(entry => {
        const text = fp.items[entry.fpKey];
        return { entry, points: text ? score(q, text.question, text.answer) : 0 };
      })
      .filter(f => f.points > 0)
      .sort((a, b) => b.points - a.points)
      .map(f => f.entry);
  }, [typed, fp.items]);
  const searching = found !== null;

  // The index marks the category on screen.
  useEffect(() => {
    if (searching) return;
    const mark = () => {
      // Just under the bar and the index, where a jump leaves the title.
      const seen = CATEGORIES.filter(
        c => (document.getElementById(c.id)?.getBoundingClientRect().top ?? Infinity) < 190
      );
      setCurrent((seen[seen.length - 1] ?? CATEGORIES[0]).id);
    };
    mark();
    window.addEventListener("scroll", mark, { passive: true });
    return () => window.removeEventListener("scroll", mark);
  }, [searching]);

  // Phones: the index is a row that scrolls sideways; keep the marked one in view.
  useEffect(() => {
    const list = indexRef.current;
    const link = list?.querySelector<HTMLElement>('[aria-current="true"]');
    if (list && link) list.scrollTo({ left: link.offsetLeft - 16, behavior: "smooth" });
  }, [current]);

  const goTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setQuery("");
    // Next frame: clearing a search brings the categories back first.
    requestAnimationFrame(() => {
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      document.getElementById(id)?.scrollIntoView({ behavior: calm ? "auto" : "smooth" });
    });
  };

  const guaranteeLink =
    "mt-4 inline-flex min-h-11 items-center gap-1.5 rounded text-sm font-semibold text-foreground underline underline-offset-4 hover:decoration-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2";

  const renderItem = ({ value, fpKey }: { value: string; fpKey: string }) => {
    const text = item(fpKey);
    if (!text) return null;
    return (
      <Fold
        key={value}
        id={`faq-${value}`}
        testId={`faq-${value}`}
        title={sub(text.question)}
        open={openItem === value}
        onToggle={() => setOpenItem(openItem === value ? null : value)}
      >
        <p className="whitespace-pre-line">{sub(text.answer)}</p>
        {GUARANTEE_FAQ_VALUES.has(value) && (
          <a
            href={localizedPath("garantias")}
            data-testid={`faq-garantias-link-${value}`}
            className={guaranteeLink}
          >
            {t.garantiasPage.navLabel}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
        {LICENSED_FAQ_VALUES.has(value) && (
          <a
            href={localizedPath("categoryLicensed")}
            data-testid={`faq-licensed-link-${value}`}
            className={guaranteeLink}
          >
            {t.categoryLicensed!.faqCrossLinkLabel}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        )}
      </Fold>
    );
  };

  return (
    <PageShell
      seo={
        <SEO
          title={seoConfig.title}
          description={seoConfig.description}
          ogTitle={seoConfig.ogTitle}
          ogDescription={seoConfig.ogDescription}
          ogImage={seoConfig.image}
          canonical={canonical}
          hreflang={hreflangLinks}
          jsonLd={combinedJsonLd}
        />
      }
    >
      <>
        <PageHero variant="panel" title={t.faqPreview!.title} subtitle={t.faqPreview!.subtitle}>
          <form
            role="search"
            onSubmit={e => e.preventDefault()}
            className="relative mx-auto mt-6 max-w-[560px] sm:mt-8"
          >
            <Search
              className="pointer-events-none absolute left-[20px] top-1/2 h-[20px] w-[20px] -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="text"
              inputMode="search"
              enterKeyHint="search"
              autoComplete="off"
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => {
                if (e.key === "Escape") setQuery("");
                // Closes the phone keyboard so the answers under it are seen.
                if (e.key === "Enter") e.currentTarget.blur();
              }}
              aria-label={fp.searchPlaceholder}
              placeholder={fp.searchPlaceholder}
              data-testid="faq-search"
              className="h-[60px] w-full text-ellipsis rounded-full bg-background pl-[52px] pr-[20px] text-[16px] [&:not(:placeholder-shown)]:pr-[60px] text-foreground shadow-hundida placeholder:text-muted-foreground focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-cta sm:text-[17px]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={fp.searchClear}
                title={fp.searchClear}
                className="absolute right-[8px] top-[8px] grid h-[44px] w-[44px] place-items-center rounded-full bg-foreground/[0.07] text-foreground transition-colors hover:bg-foreground/[0.13] focus-visible:outline focus-visible:outline-2 focus-visible:outline-cta"
              >
                <X className="h-[18px] w-[18px]" aria-hidden="true" />
              </button>
            )}
          </form>
        </PageHero>

        <Sheet tone="background" next="footer" pad="none">
          <div className="mx-auto max-w-[1424px] px-4 pb-14 pt-4 sm:pb-20 lg:grid lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-12 lg:pt-12">
            <nav
              aria-label={t.faqPreview!.title}
              className="sticky top-[calc(var(--nav-height)+16px)] z-30 lg:top-[calc(var(--nav-height)+32px)] lg:self-start"
            >
              <ul
                ref={indexRef}
                className="relative flex gap-[2px] overflow-x-auto rounded-full bg-background/95 p-[4px] shadow-[0_10px_24px_-14px_rgb(0_0_0/0.4)] ring-1 ring-border backdrop-blur-xl [scrollbar-width:none] lg:flex-col lg:overflow-visible lg:rounded-none lg:bg-transparent lg:p-0 lg:shadow-none lg:ring-0 lg:backdrop-blur-none [&::-webkit-scrollbar]:hidden"
              >
                {CATEGORIES.map(c => {
                  const on = !searching && current === c.id;
                  return (
                    <li key={c.id} className="shrink-0">
                      <a
                        href={`#${c.id}`}
                        onClick={e => goTo(e, c.id)}
                        aria-current={on ? "true" : undefined}
                        data-testid={`faq-index-${c.id}`}
                        className={cn(
                          "flex min-h-[44px] items-center whitespace-nowrap rounded-full px-[16px] text-sm font-medium transition-colors duration-200 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-cta lg:whitespace-normal lg:text-[15px] lg:leading-tight",
                          on
                            ? "bg-cta text-cta-foreground dark:text-background"
                            : "text-foreground/75 [@media(hover:hover)]:hover:bg-foreground/[0.06] [@media(hover:hover)]:hover:text-foreground"
                        )}
                      >
                        {fp.categories[c.id] ?? c.id}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-9 min-w-0 lg:mt-0">
              <p
                role="status"
                className={searching ? "mb-4 text-pretty text-lg font-medium" : "sr-only"}
              >
                {!found
                  ? ""
                  : found.length === 0
                    ? fp.searchEmpty.replace("{q}", typed)
                    : found.length === 1
                      ? fp.searchCountOne
                      : fp.searchCount.replace("{n}", String(found.length))}
              </p>
              {found ? (
                <div className="flex min-h-[40svh] flex-col gap-[8px] sm:gap-[10px]">
                  {found.map(renderItem)}
                </div>
              ) : (
                <div className="space-y-12 sm:space-y-16">
                  {CATEGORIES.map(c => (
                    <section
                      key={c.id}
                      id={c.id}
                      aria-labelledby={`${c.id}-title`}
                      className="!scroll-mt-[calc(var(--nav-height)+92px)] lg:!scroll-mt-[calc(var(--nav-height)+32px)]"
                    >
                      <h2
                        id={`${c.id}-title`}
                        className="text-balance font-heading text-[26px] font-semibold leading-[1.1] tracking-[-0.02em] sm:text-[32px]"
                      >
                        {fp.categories[c.id] ?? c.id}
                      </h2>
                      <div className="mt-5 flex flex-col gap-[8px] sm:gap-[10px]">
                        {c.items.map(renderItem)}
                      </div>
                    </section>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="px-4 pb-4">
            <div className="mx-auto flex max-w-[1392px] flex-col gap-7 rounded-[24px] bg-cta p-6 text-primary-foreground dark:text-background sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12">
              <div className="max-w-xl">
                <h2 className={H2}>{fp.contactTitle}</h2>
                <p className="mt-3 text-pretty leading-relaxed opacity-85 dark:opacity-100">
                  {fp.contactDesc}
                </p>
              </div>
              <div className="grid w-full shrink-0 gap-[10px] sm:max-w-[360px]">
                <button
                  type="button"
                  onClick={askByWhatsApp}
                  data-testid="button-whatsapp-questions"
                  className={cn(
                    PILL_CTA,
                    "bg-white text-[hsl(215_45%_20%)] shadow-hundida focus-visible:outline-white dark:text-[hsl(215_45%_20%)]"
                  )}
                >
                  <span className="flex items-center gap-3">
                    <SiWhatsapp className="h-5 w-5 shrink-0" aria-hidden="true" />
                    {fp.contactWhatsApp}
                  </span>
                  <ArrowRight
                    className={cn("h-[20px] w-[20px] shrink-0", PILL_ARROW)}
                    aria-hidden="true"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => openBookingModal()}
                  data-testid="button-direct-booking"
                  className={cn(
                    PILL_CTA,
                    "border border-current bg-transparent focus-visible:outline-current"
                  )}
                >
                  {fp.contactBooking}
                  <ArrowRight
                    className={cn("h-[20px] w-[20px] shrink-0", PILL_ARROW)}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </div>
          </div>
        </Sheet>
      </>
    </PageShell>
  );
}
