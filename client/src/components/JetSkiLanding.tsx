import { useState } from "react";
import { PillButton } from "@/components/ui/pill-button";
import { CheckPanel, FaqSheet, H2, LeadText, PageHero, Rise, Sheet } from "@/components/page";
import { FoldGroup } from "@/components/FoldGroup";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { SEO } from "@/components/SEO";
import JetSkiRequestModal from "@/components/JetSkiRequestModal";
import { useLanguage } from "@/hooks/use-language";
import { useTranslations } from "@/lib/translations";
import { generateHreflangLinks, generateCanonicalUrl, BASE_DOMAIN } from "@/utils/seo-config";
import {
  generateBreadcrumbSchema,
  generateFAQSchema,
  generateTouristTripSchema,
} from "@/utils/seo-schemas";
import RelatedContent from "@/components/RelatedContent";
import { getJetSkiProduct, type JetSkiProduct } from "@shared/jetskiProducts";
import type { PageKey } from "@shared/i18n-routes";
import { BUSINESS_REVIEW_COUNT_STR, GBP_PROFILE_URL } from "@shared/businessProfile";
import { MobileStickyBar } from "@/components/MobileStickyBar";

const CTA_CLASS =
  "inline-flex items-center justify-center gap-2 rounded-full bg-cta text-cta-foreground hover:bg-cta/90 font-semibold btn-elevated transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2";

interface JetSkiLandingProps {
  productId: string;
  pageKey: PageKey;
  /** Key inside t.jetskiLanding for this product's copy (e.g. "circuito"). */
  copyKey: "circuito" | "excursion" | "efoil";
}

export default function JetSkiLanding({ productId, pageKey, copyKey }: JetSkiLandingProps) {
  const { language } = useLanguage();
  const t = useTranslations();
  const g = t.jetskiLanding;
  const c = g?.[copyKey];

  const product = getJetSkiProduct(productId) as JetSkiProduct;

  const hreflangLinks = generateHreflangLinks(pageKey);
  const canonical = generateCanonicalUrl(pageKey, language);

  const [open, setOpen] = useState(false);

  const minPrice = Math.min(...product.slots.map(s => s.price));
  // Translated list when the locale has it; the catalogue list is Spanish-only.
  const included = c?.included?.length ? c.included : (product.included ?? []);

  // SEO meta built from the (already translated) i18n copy, so each locale gets
  // a native title/description without separate seo-config entries.
  const seoTitle =
    c?.seoTitle ||
    `${c?.hero?.title || product.name} | ${g?.fromLabel || "desde"} ${minPrice}€ · Blanes`;
  const seoDescription = c?.hero?.subtitle || product.subtitle;
  const seoKeywords = c?.navLabel || product.name;

  const detail = [
    (c?.requirements || []).length > 0 && {
      title: g?.requirementsTitle || "Requisitos",
      content: <CheckPanel align="center" items={c!.requirements!} />,
    },
    included.length > 0 && {
      title: g?.includedTitle || "Qué incluye",
      content: <CheckPanel align="center" items={included} />,
    },
  ].filter((x): x is { title: string; content: JSX.Element } => Boolean(x));

  const faqItems = (c?.faq || []).map(f => ({ question: f.q, answer: f.a }));
  const jsonLd = [
    generateBreadcrumbSchema([
      { name: t.nav.home, url: generateCanonicalUrl("home", language) },
      { name: c?.navLabel || product.name, url: canonical },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: product.name,
      serviceType: c?.navLabel || product.name,
      description: c?.hero?.subtitle || product.subtitle,
      url: canonical,
      image: `${BASE_DOMAIN}${product.image}`,
      provider: {
        "@type": "LocalBusiness",
        name: "Costa Brava Rent a Boat - Blanes",
        "@id": `${BASE_DOMAIN}/#business`,
      },
      areaServed: ["Blanes", "Lloret de Mar", "Tossa de Mar", "Malgrat de Mar"].map(name => ({
        "@type": "City",
        name,
      })),
      // No aggregateRating: the business reviews are not reviews of this
      // product; Google can invalidate rich results for borrowed ratings.
      offers: product.slots.map(s => ({
        "@type": "Offer",
        name: `${product.name} · ${s.label}`,
        description: `${product.name} · ${s.label}`,
        price: String(s.price),
        priceCurrency: "EUR",
        priceValidUntil: "2026-10-31",
        availability: "https://schema.org/InStock",
        url: canonical,
      })),
    },
    ...(copyKey === "excursion"
      ? [
          generateTouristTripSchema({
            name: c?.hero?.title || product.name,
            description: c?.hero?.subtitle || product.subtitle,
            url: canonical,
            language,
            touristType: ["Water sports", "Adventure"],
            maximumAttendeeCapacity: 2,
            waypoints: [{ name: "Puerto de Blanes" }, { name: "Tossa de Mar" }],
          }),
        ]
      : []),
    generateFAQSchema(faqItems),
  ];

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={seoTitle}
        description={seoDescription}
        keywords={seoKeywords}
        canonical={canonical}
        ogImage={`${BASE_DOMAIN}${product.image}`}
        hreflang={hreflangLinks}
        jsonLd={jsonLd}
      />
      <Navigation />
      <main id="main-content">
        <PageHero
          variant="photo"
          media={
            <img
              src={product.image}
              alt={product.altText}
              width={1200}
              height={675}
              decoding="async"
              draggable={false}
            />
          }
          title={c?.hero?.title || product.name}
          subtitle={c?.hero?.subtitle || product.subtitle}
          actions={
            <div className="flex w-full flex-col items-center gap-4 partido:items-start">
              <span className="font-heading text-3xl font-semibold tracking-tight sm:text-4xl">
                {g?.fromLabel || "desde"} {minPrice}€
              </span>
              <PillButton tone="dark" onClick={() => setOpen(true)}>
                {g?.ctaRequest || "Solicitar"}
              </PillButton>
            </div>
          }
          facts={c?.chips}
        />

        {/* INTRO + CÓMO ES */}
        {(c?.intro || (c?.how || []).length > 0) && (
          <Sheet contained next="muted">
            {c?.intro && (
              <Rise>
                <LeadText
                  text={c.intro}
                  className="mx-auto max-w-3xl text-center text-lg sm:text-xl [&>span:first-child]:text-xl sm:[&>span:first-child]:text-2xl"
                />
              </Rise>
            )}
            {(c?.how || []).length > 0 && (
              <div
                className={`grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16 ${c?.intro ? "mt-14 sm:mt-16" : ""}`}
              >
                <Rise>
                  <h2 className={H2}>{c?.howTitle}</h2>
                </Rise>
                <Rise delay={0.1} className="space-y-5">
                  {c!.how!.map(para => (
                    <div key={para} className="border-t border-border pt-5">
                      <LeadText text={para} />
                    </div>
                  ))}
                </Rise>
              </div>
            )}
          </Sheet>
        )}

        {/* FRANJAS Y PRECIOS (+ requisitos e incluye, plegados) */}
        <Sheet contained tone="muted" next="background" containerClassName="max-w-3xl">
          <Rise>
            <h2 className={H2}>{g?.slotsTitle || "Franjas y precios"}</h2>
            <ul className="mt-10 overflow-hidden rounded-[20px] bg-panel">
              {product.slots.map(slot => (
                <li
                  key={slot.id}
                  className="flex items-baseline justify-between gap-4 border-b border-border px-5 py-4 last:border-b-0 sm:px-6"
                >
                  <span className="text-base text-foreground">
                    <span className="font-medium">{slot.label}</span>
                    {slot.price2 && g?.pricePerTwo && (
                      <span className="ml-2 text-sm text-muted-foreground">
                        ({g.pricePerTwo.replace("{price}", String(slot.price2))})
                      </span>
                    )}
                  </span>
                  <span className="shrink-0 font-heading text-lg font-semibold tabular-nums text-foreground">
                    {slot.price}€
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted-foreground">
              {g?.specCapacity ?? product.specifications.capacity} · {t.boats.withoutLicense}
            </p>
            <div className="mt-8">
              <PillButton tone="dark" onClick={() => setOpen(true)}>
                {g?.ctaRequest || "Solicitar"}
              </PillButton>
              <p className="mt-2 text-xs text-muted-foreground">{g?.reassurance}</p>
              <a
                href={GBP_PROFILE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex min-h-11 items-center text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta motion-reduce:transition-none"
              >
                {BUSINESS_REVIEW_COUNT_STR}+ {t.reviews.opinions} {t.reviews.googleReviews}
              </a>
            </div>
          </Rise>
          {detail.length > 0 && (
            <Rise className="mt-12">
              <FoldGroup idPrefix="jetski-detail" items={detail} />
            </Rise>
          )}
        </Sheet>

        {/* FAQ */}
        <FaqSheet
          idPrefix="jetski-faq"
          title={g?.faqTitle || "Preguntas frecuentes"}
          items={faqItems}
          next="muted"
        />

        {/* Sticky mobile CTA */}
        <MobileStickyBar>
          <div className="flex items-center justify-between gap-3">
            <div className="leading-tight">
              <p className="text-sm font-bold text-foreground">
                {g?.fromLabel || "desde"} {minPrice}€
              </p>
              <p className="text-xs text-muted-foreground">
                {g?.specCapacity ?? product.specifications.capacity}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(true)}
              className={`${CTA_CLASS} min-h-11 flex-shrink-0 px-6 text-sm`}
            >
              {g?.ctaRequest || "Solicitar"}
            </button>
          </div>
        </MobileStickyBar>

        <RelatedContent currentPage={pageKey} />
      </main>
      <Footer />

      <JetSkiRequestModal product={open ? product : null} onClose={() => setOpen(false)} />
    </div>
  );
}
