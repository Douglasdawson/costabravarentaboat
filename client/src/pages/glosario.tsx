import { useEffect, useMemo, useState } from "react";
import { Link } from "wouter";
import { SEO } from "@/components/SEO";
import { PillButton } from "@/components/ui/pill-button";
import { CtaSheet, Fold, PageHero, PageShell, PILL_ON_NAVY, Sheet } from "@/components/page";
import { useLanguage } from "@/hooks/use-language";
import { useTranslations } from "@/lib/translations";
import { generateCanonicalUrl } from "@/utils/seo-config";
import { LastUpdated } from "@/components/LastUpdated";
import {
  NAUTICAL_GLOSSARY_ES,
  generateGlossarySchema,
  generateBreadcrumbSchema,
} from "@/utils/seo-schemas";

const CATEGORY_ORDER = [
  "titulacion",
  "unidad",
  "accion",
  "parte",
  "equipamiento",
  "seguridad",
  "meteo",
];

function slugify(s: string): string {
  return s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/\([^)]*\)/g, "")
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export default function GlosarioPage() {
  const { language } = useLanguage();
  const t = useTranslations();
  const g = t.glossaryPage;
  // Categories are born folded; the terms stay in the DOM. A #term or #cat-x hash opens its category.
  const [openCats, setOpenCats] = useState<ReadonlySet<string>>(() => new Set());

  // Resolve the glossary source: prefer per-locale translated entries; fall back
  // to the Spanish canonical in seo-schemas.ts (kept as defensive baseline so a
  // missing i18n block never yields an empty page).
  const terms =
    g?.terms ??
    NAUTICAL_GLOSSARY_ES.map(entry => ({
      term: entry.term,
      definition: entry.definition,
      category: entry.category ?? "parte",
    }));

  const categoryLabel = (cat: string): string => {
    const labels = g?.categories;
    if (!labels) return cat;
    return (labels as Record<string, string>)[cat] ?? cat;
  };

  const groups = useMemo(() => {
    const byCategory = new Map<string, typeof terms>();
    for (const entry of terms) {
      const cat = entry.category ?? "parte";
      const existing = byCategory.get(cat) ?? [];
      existing.push(entry);
      byCategory.set(cat, existing);
    }
    return CATEGORY_ORDER.filter(cat => byCategory.has(cat)).map(cat => ({
      category: cat,
      terms: byCategory.get(cat)!,
    }));
  }, [terms]);

  useEffect(() => {
    const openFromHash = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (!hash) return;
      const cat = hash.startsWith("cat-")
        ? hash.slice(4)
        : groups.find(grp => grp.terms.some(entry => slugify(entry.term) === hash))?.category;
      if (!cat || !groups.some(grp => grp.category === cat)) return;
      setOpenCats(prev => new Set(prev).add(cat));
      // Wait for the fold animation, then bring the target into view.
      window.setTimeout(
        () => document.getElementById(hash)?.scrollIntoView({ block: "center" }),
        350
      );
    };
    openFromHash();
    window.addEventListener("hashchange", openFromHash);
    return () => window.removeEventListener("hashchange", openFromHash);
  }, [groups]);

  const schema = useMemo(() => {
    const glossarySchema = generateGlossarySchema(t, language);
    const breadcrumbSchema = generateBreadcrumbSchema([
      { name: t.breadcrumbs.home, url: "/" },
      { name: g?.breadcrumbName ?? "Glosario Náutico", url: "/glosario" },
    ]);
    return {
      "@context": "https://schema.org",
      "@graph": [glossarySchema, breadcrumbSchema],
    };
  }, [t, g, language]);

  const introText = (g?.intro ?? "{count} términos esenciales...").replace(
    "{count}",
    String(terms.length)
  );

  const renderTerms = (list: typeof terms) => (
    <dl className="overflow-hidden rounded-[20px] bg-panel">
      {list.map((entry, i) => (
        <div
          key={`${slugify(entry.term)}-${i}`}
          id={slugify(entry.term)}
          className="grid gap-1 border-b border-border px-5 py-4 last:border-b-0 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] sm:gap-8 sm:px-6"
        >
          <dt className="font-heading text-lg font-semibold tracking-tight text-foreground">
            {entry.term}
          </dt>
          <dd className="text-base leading-relaxed text-muted-foreground text-pretty">
            {entry.definition}
          </dd>
        </div>
      ))}
    </dl>
  );

  return (
    <PageShell
      seo={
        <SEO
          title={
            g?.seo?.title ??
            "Glosario Náutico — Alquiler Barcos Costa Brava | Costa Brava Rent a Boat"
          }
          description={
            g?.seo?.description ??
            "Glosario de términos náuticos esenciales: LNB, PER, PNB, nudos, millas náuticas, eslora, fondear, calas y partes del barco. Diccionario práctico para alquilar un barco en Blanes."
          }
          keywords={
            g?.seo?.keywords ??
            "glosario nautico, que es LNB, que es PER, que es PNB, millas nauticas, nudos, eslora, fondear, glosario barcos"
          }
          canonical={generateCanonicalUrl("glossary", language)}
          jsonLd={schema}
        />
      }
      progress={false}
    >
      <>
        <PageHero variant="panel" title={g?.h1 ?? "Glosario Náutico"} subtitle={introText}>
          <div className="mt-3 [&_p]:text-sm [&_p]:!text-current [&_p]:opacity-80">
            <LastUpdated date="2026-05-31" />
          </div>
        </PageHero>

        <Sheet tone="background" next="background">
          <div className="container mx-auto max-w-4xl px-4">
            <div className="space-y-3">
              {groups.map(({ category, terms: catTerms }) => (
                <div key={category} id={`cat-${category}`}>
                  <Fold
                    id={`gl-${category}`}
                    headingLevel={2}
                    open={openCats.has(category)}
                    onToggle={() =>
                      setOpenCats(prev => {
                        const next = new Set(prev);
                        if (!next.delete(category)) next.add(category);
                        return next;
                      })
                    }
                    title={
                      <span className="font-heading text-xl tracking-tight text-balance sm:text-2xl">
                        {categoryLabel(category)} ({catTerms.length})
                      </span>
                    }
                  >
                    {renderTerms(catTerms)}
                  </Fold>
                </div>
              ))}
            </div>
          </div>
        </Sheet>

        {/* CTA: closes over the footer colour */}
        <CtaSheet
          next="footer"
          title={g?.ctaTitle ?? "¿Listo para alquilar tu barco?"}
          text={
            g?.ctaDesc ??
            "Ahora que dominas la terminología, elige tu barco sin licencia o con licencia para explorar la Costa Brava."
          }
          actions={
            <>
              <PillButton tone="light" as={Link} href={`/${language}`}>
                {g?.ctaFleet ?? "Ver la flota"}
              </PillButton>
              <Link href={`/${language}/faq`} className={PILL_ON_NAVY}>
                {g?.ctaFaq ?? "Preguntas frecuentes"}
              </Link>
            </>
          }
        />
      </>
    </PageShell>
  );
}
