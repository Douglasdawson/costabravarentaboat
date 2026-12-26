import NotFound from "@/pages/not-found";
import { useMemo } from "react";
import { SEO } from "@/components/SEO";
import { LastUpdated } from "@/components/LastUpdated";
import {
  CtaSheet,
  DefList,
  FactPanel,
  FaqSheet,
  H2,
  LeadFacts,
  NavyButton,
  PageHero,
  PageShell,
  Rise,
  Sheet,
} from "@/components/page";
import { PillButton } from "@/components/ui/pill-button";
import { useBookingModal } from "@/hooks/bookingModalContext";
import { useLanguage } from "@/hooks/use-language";
import { useTranslations } from "@/lib/translations";
import { generateBreadcrumbSchema, BASE_DOMAIN } from "@/utils/seo-config";
import { HREFLANG_CODES, SUPPORTED_LANGUAGES } from "@shared/seoConstants";
import { resolveMatrixCombo, matrixPath } from "@shared/occasionMatrixPage";
import type { MatrixCombo } from "@shared/occasionMatrix";
import type { OccasionId } from "@shared/occasions";
import { translateBoatText } from "@shared/boatTextTranslations";

/** Same photo as the occasion's own page. */
const HERO_PHOTO: Record<OccasionId, string> = {
  snorkel: "/images/sesion/bano-cala-barco-blanes.webp",
  families: "/images/blog/navegar-con-ninos-costa-brava-guia-familias.webp",
  sunset: "/images/sesion/atardecer-barco-castillo-blanes.webp",
  fishing: "/images/sesion/barco-puerto-de-blanes.webp",
};

interface OccasionMatrixPageProps {
  combo: MatrixCombo;
}

export default function OccasionMatrixPage({ combo }: OccasionMatrixPageProps) {
  const { language, localizedPath } = useLanguage();
  const t = useTranslations();
  const { openBookingModal } = useBookingModal();
  const data = resolveMatrixCombo(combo);
  const copy = data ? t.occasionMatrix?.pages?.[data.comboId] : undefined;

  // 8-locale launch (translatedStaticPaths + sitemap already index all 8):
  // self-canonical per locale, hreflang across the full set with x-default → ES.
  // Mirrors what the server SSR injects so hydration never downgrades the head.
  const esPath = data ? matrixPath(combo.occasion.id, combo.locationKey, "es") : "/";
  const canonical = `${BASE_DOMAIN}${data ? matrixPath(combo.occasion.id, combo.locationKey, language) : "/"}`;
  const hreflang = useMemo(
    () => [
      ...SUPPORTED_LANGUAGES.map(l => ({
        lang: HREFLANG_CODES[l] ?? l,
        url: `${BASE_DOMAIN}${matrixPath(combo.occasion.id, combo.locationKey, l)}`,
      })),
      { lang: "x-default", url: `${BASE_DOMAIN}${esPath}` },
    ],
    [combo.occasion.id, combo.locationKey, esPath]
  );

  const jsonLd = useMemo(() => {
    if (!copy) return undefined;
    const breadcrumb = generateBreadcrumbSchema([
      { name: t.breadcrumbs.home, url: "/" },
      { name: copy.h1, url: matrixPath(combo.occasion.id, combo.locationKey, language) },
    ]);
    const faqSchema = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: copy.faq.map(f => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    };
    return { "@context": "https://schema.org", "@graph": [breadcrumb, faqSchema] };
  }, [copy, combo.occasion.id, combo.locationKey, language, t.breadcrumbs.home]);

  if (!data || !copy) {
    return <NotFound />;
  }

  return (
    <PageShell
      seo={
        <SEO
          title={copy.seoTitle}
          description={copy.seoDescription}
          canonical={canonical}
          hreflang={hreflang}
          jsonLd={jsonLd}
        />
      }
      sticky="booking"
    >
      <PageHero
        variant="photo"
        media={
          <img
            src={HERO_PHOTO[combo.occasion.id]}
            alt=""
            width={1920}
            height={600}
            decoding="async"
            draggable={false}
            className={combo.occasion.id === "fishing" ? "object-[82%_50%]" : undefined}
          />
        }
        title={copy.h1}
        subtitle={copy.intro}
        actions={<PillButton onClick={() => openBookingModal()}>{t.nav.bookNow}</PillButton>}
      />

      <Sheet contained next="muted">
        <Rise>
          <h2 className={H2}>{copy.spotsTitle}</h2>
        </Rise>
        <Rise delay={0.1} className="mt-8">
          <DefList items={copy.spots.map(s => ({ title: s.name, desc: s.description }))} />
        </Rise>
      </Sheet>

      <Sheet contained tone="muted" next="background">
        <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Rise>
            <h2 className={H2}>{copy.boatsTitle}</h2>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground sm:text-lg">
              {copy.boatsIntro}
            </p>
          </Rise>
          <Rise delay={0.1}>
            <FactPanel
              items={data.boats.map(b => ({
                title: translateBoatText(b.name, language),
                desc: b.capacity,
                href: localizedPath("boatDetail", b.id),
              }))}
            />
          </Rise>
        </div>
      </Sheet>

      <Sheet contained next="background">
        <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Rise>
            <h2 className={H2}>{copy.practicalTitle}</h2>
          </Rise>
          <Rise delay={0.1}>
            <LeadFacts text={copy.practicalBody} />
            <LastUpdated date="2026-05-31" className="mt-5" />
          </Rise>
        </div>
      </Sheet>

      <FaqSheet
        idPrefix="matrix-faq"
        title={copy.faqTitle}
        items={copy.faq.map(f => ({ question: f.q, answer: f.a }))}
      />

      <CtaSheet
        next="footer"
        title={copy.ctaTitle}
        text={copy.ctaText}
        actions={
          <NavyButton onClick={() => openBookingModal()}>
            {t.routes?.bookBoat ?? "Reservar barco"}
          </NavyButton>
        }
      />
    </PageShell>
  );
}
