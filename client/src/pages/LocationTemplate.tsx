import type React from "react";
import { useEffect, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import type { Boat } from "@shared/schema";
import { computeFaqVars, substituteFaqVars } from "@/utils/faqVars";
import { useBookingModal } from "@/hooks/bookingModalContext";
import { Users, Car, Train, ParkingCircle, type LucideIcon } from "lucide-react";
import PopularBoatsSection from "@/components/PopularBoatsSection";
import RelatedLocationsSection from "@/components/RelatedLocationsSection";
import RelatedContent from "@/components/RelatedContent";
import { SEO } from "@/components/SEO";
import { useLanguage } from "@/hooks/use-language";
import {
  getSEOConfig,
  generateHreflangLinks,
  generateCanonicalUrl,
  generateBreadcrumbSchema,
} from "@/utils/seo-config";
import { openWhatsApp, createBookingMessage } from "@/utils/whatsapp";
import { useTranslations } from "@/lib/translations";
import { trackLocationPageView } from "@/utils/analytics";
import ActivitatumTeaser from "@/components/ActivitatumTeaser";
import { HeroImage } from "@/components/HeroImage";
import { FaqSheet, H2, PageShell, Rise, Sheet, SheetWrap, TONE_BG } from "@/components/page";
import { FoldPanel, LocationCta, LocationHero } from "@/components/location/LocationSections";

// ---------------------------------------------------------------------------
// Sub-components
// ---------------------------------------------------------------------------

export { HeroImage };

// ---------------------------------------------------------------------------
// Config interface — each location page provides one of these
// ---------------------------------------------------------------------------

interface AttractionConfig {
  iconBg: string;
  iconColor: string;
  Icon: LucideIcon;
}

export interface LocationConfig {
  slug: string;
  seoKey: string;
  translationKey: string;
  breadcrumbKey: string;
  breadcrumbUrl: string;
  gradient: string;
  attractions: [AttractionConfig, AttractionConfig, AttractionConfig];
  schema: {
    name: string;
    description: string;
    latitude: number;
    longitude: number;
    locality: string;
    region: string;
    postalCode: string;
    touristType: string[];
  };
  faqItems: Array<{ question: string; answer: string }>;
  faqTitle: string;
  relatedContentPage?: string;

  /**
   * Optional "popular boats" section rendered before the FAQ. Add here to
   * pass internal SEO signal from the location landing to specific boat
   * detail pages, with the boat name as anchor text.
   */
  popularBoats?: {
    title: string;
    description?: string;
    boatIds: string[];
    badgeLabel?: (boatId: string) => string;
  };

  /** Hero image — basePath auto-generates avif/webp/jpg desktop+mobile variants. Omit for gradient fallback. */
  heroImage?: {
    basePath: string;
    alt: string;
  };
}

interface LocationTemplateProps {
  config: LocationConfig;
  extraCards?: React.ReactNode;
  afterFaq?: React.ReactNode;
}

// ---------------------------------------------------------------------------
// Template component
// ---------------------------------------------------------------------------

export default function LocationTemplate({ config, extraCards, afterFaq }: LocationTemplateProps) {
  const { language } = useLanguage();
  const t = useTranslations();
  const { openBookingModal } = useBookingModal();

  useEffect(() => {
    trackLocationPageView(config.slug);
  }, [config.slug]);

  const seoConfig = getSEOConfig(config.seoKey, language);
  const hreflangLinks = generateHreflangLinks(config.seoKey);
  const canonical = generateCanonicalUrl(config.seoKey, language);

  const { data: boatsData } = useQuery<Boat[]>({ queryKey: ["/api/boats"] });

  const localeFaqItems = (
    (t.locationPages as unknown as Record<string, Record<string, unknown>>)[
      config.translationKey
    ] as { faqItems?: Array<{ question: string; answer: string }> } | undefined
  )?.faqItems;
  const rawFaqItems =
    localeFaqItems && localeFaqItems.length > 0 ? localeFaqItems : config.faqItems;

  const processedFaqItems = useMemo(() => {
    const vars = computeFaqVars(boatsData);
    return rawFaqItems.map(item => ({
      question: substituteFaqVars(item.question, vars),
      answer: substituteFaqVars(item.answer, vars),
    }));
  }, [boatsData, rawFaqItems]);

  const loc = (t.locationPages as unknown as Record<string, Record<string, unknown>>)[
    config.translationKey
  ] as
    | {
        hero: {
          title: string;
          subtitle: string;
          badgeDistance: string;
          badgeTime: string;
          badgeBeach: string;
          imageAlt?: string;
        };
        sections: Record<string, string>;
      }
    | undefined;

  const hero = loc?.hero;
  const s = loc?.sections;

  const handleBookingWhatsApp = () => {
    const message = createBookingMessage(undefined, undefined, t.whatsappMessages);
    openWhatsApp(message);
  };

  const locationSchema = {
    "@type": "TouristDestination",
    name: config.schema.name,
    description: config.schema.description,
    geo: {
      "@type": "GeoCoordinates",
      latitude: config.schema.latitude,
      longitude: config.schema.longitude,
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: config.schema.locality,
      addressRegion: config.schema.region,
      postalCode: config.schema.postalCode,
      addressCountry: "ES",
    },
    touristType: config.schema.touristType,
    availableLanguage: ["Spanish", "Catalan", "English", "French"],
    provider: {
      "@type": "LocalBusiness",
      name: "Costa Brava Rent a Boat Blanes",
      telephone: "+34611500372",
      url: "https://www.costabravarentaboat.com/",
    },
  };

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: (t.breadcrumbs as Record<string, string>).home, url: "/" },
    {
      name: (t.breadcrumbs as Record<string, string>)[config.breadcrumbKey],
      url: config.breadcrumbUrl,
    },
  ]);

  const faqSchema = {
    "@type": "FAQPage",
    mainEntity: processedFaqItems.map(item => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  const combinedJsonLd = {
    "@context": "https://schema.org",
    "@graph": [locationSchema, breadcrumbSchema, faqSchema],
  };

  const popularPages = t.popularBoatsSection?.pages as
    | Record<string, { title?: string; description?: string }>
    | undefined;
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
      sticky="booking"
    >
      <LocationHero
        basePath={config.heroImage?.basePath}
        imageAlt={hero?.imageAlt ?? config.heroImage?.alt}
        title={hero?.title}
        subtitle={hero?.subtitle}
        facts={[hero?.badgeDistance, hero?.badgeTime, hero?.badgeBeach]}
        bookLabel={t.nav.bookNow}
        onBook={() => openBookingModal()}
      />

      {s && (
        <>
          {/* Why rent from Blanes, town attractions and how to get to the port: folded rows */}
          <Sheet tone="background" next="muted" aria-labelledby="loc-why-title" contained>
            <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
              <Rise>
                <h2 id="loc-why-title" className={H2}>
                  {s.whyRentTitle}
                </h2>
              </Rise>
              <Rise delay={0.1}>
                <FoldPanel
                  idPrefix="loc-why"
                  items={[
                    { title: s.closestPort, desc: s.closestPortDesc },
                    { title: s.varietyBoats, desc: s.varietyBoatsDesc },
                    { title: s.fuelIncluded, desc: s.fuelIncludedDesc },
                    { title: s.noExperience, desc: s.noExperienceDesc },
                  ]}
                />
              </Rise>
            </div>
          </Sheet>
          <Sheet tone="muted" next="background" aria-labelledby="loc-attractions-title" contained>
            <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
              <Rise>
                <h2 id="loc-attractions-title" className={H2}>
                  {s.townAttractionsTitle}
                </h2>
              </Rise>
              <Rise delay={0.1}>
                <FoldPanel
                  idPrefix="loc-attractions"
                  items={config.attractions.map((attr, i) => ({
                    title: s[`attraction${i + 1}`],
                    desc: s[`attraction${i + 1}Desc`],
                    icon: attr.Icon,
                  }))}
                />
              </Rise>
            </div>
          </Sheet>
          <Sheet tone="background" next="muted" aria-labelledby="loc-how-title" contained>
            <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
              <Rise>
                <h2 id="loc-how-title" className={H2}>
                  {s.howToGetTitle}
                </h2>
              </Rise>
              <Rise delay={0.1}>
                <FoldPanel
                  idPrefix="loc-how"
                  items={[
                    { title: s.byCar, desc: s.byCarDesc, icon: Car },
                    { title: s.byPublicTransport, desc: s.byPublicTransportDesc, icon: Train },
                    { title: s.byTaxi, desc: s.byTaxiDesc, icon: Users },
                    { title: s.parkingAtBlanes, desc: s.parkingAtBlanesDesc, icon: ParkingCircle },
                  ]}
                />
              </Rise>
            </div>
          </Sheet>
        </>
      )}

      {/* Extra content slot */}
      {extraCards}

      {/* Popular boats (SEO crosslinking). Title/description come from i18n
          (t.popularBoatsSection.pages.<town>) so non-Spanish visitors don't see the
          Spanish config fallback. */}
      {config.popularBoats && (
        <SheetWrap next="background">
          <PopularBoatsSection
            bgClass={TONE_BG.muted}
            title={popularPages?.[config.translationKey]?.title ?? config.popularBoats.title}
            description={
              popularPages?.[config.translationKey]?.description ?? config.popularBoats.description
            }
            boatIds={config.popularBoats.boatIds}
            badgeLabel={config.popularBoats.badgeLabel}
          />
        </SheetWrap>
      )}

      <FaqSheet
        idPrefix="loc-faq"
        title={config.faqTitle}
        items={processedFaqItems}
        next="background"
      />

      {s && (
        <LocationCta
          title={s.ctaTitle}
          desc={s.ctaDescription}
          buttonLabel={s.ctaButton}
          onClick={handleBookingWhatsApp}
          testId={`button-whatsapp-${config.slug}`}
          next="muted"
        />
      )}

      {afterFaq}

      <RelatedLocationsSection currentLocation={config.slug} />
      <ActivitatumTeaser
        topic={config.slug === "blanes" ? "blanes" : "lloret"}
        surface="city-landing"
      />
      {config.relatedContentPage && <RelatedContent currentPage={config.relatedContentPage} />}
    </PageShell>
  );
}
