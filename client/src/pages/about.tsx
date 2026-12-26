import { Clock, Globe, Mail, MapPin, Phone } from "lucide-react";
import CoastrentOfficeNote from "@/components/CoastrentOfficeNote";
import { SEO } from "@/components/SEO";
import { PillButton } from "@/components/ui/pill-button";
import {
  CtaSheet,
  Fold,
  H2,
  PageHero,
  PageShell,
  PILL_ON_NAVY,
  Rise,
  Sheet,
  splitSentences,
} from "@/components/page";
import { generateBreadcrumbSchema, generateCanonicalUrl } from "@/utils/seo-config";
import { useLanguage } from "@/hooks/use-language";
import { useTranslations } from "@/lib/translations";
import { useState } from "react";
import { isLicenseFreeEraActive } from "@shared/constants";
import { openWhatsApp, createBookingMessage } from "@/utils/whatsapp";
import { trackPhoneClick } from "@/utils/analytics";
import {
  BUSINESS_RATING_STR,
  BUSINESS_REVIEW_COUNT_STR,
  GBP_PROFILE_URL,
} from "@shared/businessProfile";

import { aboutCopy as t, aboutCopyPostEra as tPostEra } from "@/data/aboutCopy";

// ---------------------------------------------------------------------------
// "Why choose us" items — language-independent structure, text from translations
// ---------------------------------------------------------------------------
const whyItems = [
  { key: "safety" as const },
  { key: "languages" as const },
  { key: "transparency" as const },
  { key: "experience" as const },
  { key: "reviews" as const },
  { key: "local" as const },
] as const;

// Map the key to the corresponding title/desc translation keys
function getWhyTitle(key: (typeof whyItems)[number]["key"], dict: typeof t.es): string {
  const map: Record<(typeof whyItems)[number]["key"], keyof typeof t.es> = {
    safety: "whySafety",
    languages: "whyLanguages",
    transparency: "whyTransparency",
    experience: "whyExperience",
    reviews: "whyReviews",
    local: "whyLocal",
  };
  return dict[map[key]];
}

function getWhyDesc(key: (typeof whyItems)[number]["key"], dict: typeof t.es): string {
  const map: Record<(typeof whyItems)[number]["key"], keyof typeof t.es> = {
    safety: "whySafetyDesc",
    languages: "whyLanguagesDesc",
    transparency: "whyTransparencyDesc",
    experience: "whyExperienceDesc",
    reviews: "whyReviewsDesc",
    local: "whyLocalDesc",
  };
  return dict[map[key]];
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export default function AboutPage() {
  const { language, localizedPath } = useLanguage();
  const licenseFreeEra = isLicenseFreeEraActive();
  const txt = licenseFreeEra ? t[language] : { ...t[language], ...tPostEra[language] };
  const tr = useTranslations();
  const [openFold, setOpenFold] = useState<string | null>(null);
  const toggleFold = (id: string) => setOpenFold(prev => (prev === id ? null : id));

  const handleBookingWhatsApp = () => {
    const message = createBookingMessage(undefined, undefined, tr.whatsappMessages);
    openWhatsApp(message);
  };

  // JSON-LD: LocalBusiness + Organization combined schema
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": "https://www.costabravarentaboat.com/#localbusiness",
        name: "Costa Brava Rent a Boat",
        alternateName: "CBRAB",
        description: licenseFreeEra
          ? "Family-run boat rental business in the Port of Blanes, Costa Brava, Spain. Largest fleet in Blanes with 8 boats including 5 licence-free, 3 licensed motorboats and 1 private excursion with captain."
          : "Family-run boat rental business in the Port of Blanes, Costa Brava, Spain. 3 licensed motorboats (Licencia de Navegación or higher) and 1 private excursion with a professional skipper.",
        url: "https://www.costabravarentaboat.com",
        telephone: "+34611500372",
        email: "info@costabravarentaboat.com",
        address: {
          "@type": "PostalAddress",
          streetAddress: "Carrer Esplanada del Port",
          addressLocality: "Blanes",
          addressRegion: "Girona",
          postalCode: "17300",
          addressCountry: "ES",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 41.6722504,
          longitude: 2.7978625,
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "09:00",
          closes: "20:00",
          validFrom: "2026-04-01",
          validThrough: "2026-10-31",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: BUSINESS_RATING_STR,
          bestRating: "5",
          ratingCount: BUSINESS_REVIEW_COUNT_STR,
          reviewCount: BUSINESS_REVIEW_COUNT_STR,
        },
        priceRange: "EUR 70-450",
        currenciesAccepted: "EUR",
        paymentAccepted: "Credit Card, Cash, Bank Transfer",
        areaServed: {
          "@type": "GeoCircle",
          geoMidpoint: {
            "@type": "GeoCoordinates",
            latitude: 41.6722504,
            longitude: 2.7978625,
          },
          geoRadius: "30000",
        },
        numberOfEmployees: {
          "@type": "QuantitativeValue",
          minValue: 2,
          maxValue: 10,
        },
        foundingLocation: {
          "@type": "Place",
          name: "Blanes, Costa Brava, Spain",
        },
        knowsLanguage: ["es", "en", "ca", "fr", "de", "nl", "it", "ru"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Boat Rental Services",
          itemListElement: [
            ...(licenseFreeEra
              ? [
                  {
                    "@type": "Offer",
                    itemOffered: {
                      "@type": "Service",
                      name: "Licence-free boat rental",
                      description:
                        "Rent a boat without a licence. Includes fuel, insurance, VAT, mooring, cleaning and safety equipment.",
                    },
                  },
                ]
              : []),
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Licensed boat rental",
                description: "Rent a motorboat with boating licence. Boats up to 115 HP.",
              },
            },
            {
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: "Private excursion with captain",
                description:
                  "Private boat trip with a professional skipper along the Costa Brava coast.",
              },
            },
          ],
        },
        sameAs: [
          "https://maps.app.goo.gl/NHV4PcaFPmwBYqCt5",
          "https://www.instagram.com/costabravarentaboat/",
          "https://www.facebook.com/costabravarentaboat",
          "https://www.tiktok.com/@costabravarentaboat",
        ],
      },
      {
        "@type": "Organization",
        "@id": "https://www.costabravarentaboat.com/#organization",
        name: "Costa Brava Rent a Boat",
        url: "https://www.costabravarentaboat.com",
        logo: "https://www.costabravarentaboat.com/assets/logo-email-white.svg",
        contactPoint: {
          "@type": "ContactPoint",
          telephone: "+34611500372",
          contactType: "customer service",
          availableLanguage: [
            "Spanish",
            "English",
            "Catalan",
            "French",
            "German",
            "Dutch",
            "Italian",
            "Russian",
          ],
          areaServed: "ES",
        },
        sameAs: [
          "https://maps.app.goo.gl/NHV4PcaFPmwBYqCt5",
          "https://www.instagram.com/costabravarentaboat/",
          "https://www.facebook.com/costabravarentaboat",
          "https://www.tiktok.com/@costabravarentaboat",
        ],
      },
      generateBreadcrumbSchema([
        { name: tr.breadcrumbs.home, url: "/" },
        { name: tr.breadcrumbs.about, url: "/about" },
      ]),
    ],
  };

  const [whoLead, whoRest] = splitSentences(txt.whoWeAreP1);
  const [locLead, locRest] = splitSentences(txt.locationP1);
  const fleetItems = [
    { id: "free", title: txt.fleetLicenseFree, desc: txt.fleetLicenseFreeDesc },
    { id: "licensed", title: txt.fleetLicensed, desc: txt.fleetLicensedDesc },
    { id: "excursion", title: txt.fleetExcursion, desc: txt.fleetExcursionDesc },
  ];
  const placeRows = [
    { icon: MapPin, text: txt.locationAddress },
    { icon: Globe, text: txt.locationCoords },
    { icon: Clock, text: txt.locationSeason },
    { icon: Clock, text: txt.locationHours },
  ];

  return (
    <PageShell
      seo={
        <SEO
          title={txt.metaTitle}
          description={txt.metaDescription}
          canonical={generateCanonicalUrl("about", language)}
          jsonLd={jsonLd}
        />
      }
    >
      <PageHero
        variant="panel"
        title={txt.heroHeading}
        subtitle={txt.heroSubheading}
        actions={<PillButton href={localizedPath("home") + "#fleet"}>{txt.ctaFleet}</PillButton>}
      />

      {/* WHO WE ARE: first sentence is the lead, the rest are loose facts with rules */}
      <Sheet tone="background" next="muted">
        <div className="container mx-auto grid max-w-6xl items-center gap-12 px-4 lg:grid-cols-5 lg:gap-16">
          <Rise className="lg:col-span-3">
            <h2 className={H2}>{txt.whoWeAreTitle}</h2>
            <p className="mt-5 max-w-xl text-lg font-medium leading-snug text-foreground text-pretty sm:text-xl">
              {whoLead}
            </p>
            <ul className="mt-6 max-w-xl border-t border-border">
              {[...(whoRest.length ? [whoRest.join(" ")] : []), txt.whoWeAreP2, txt.whoWeAreP3].map(
                fact => (
                  <li
                    key={fact}
                    className="border-b border-border py-4 text-base leading-relaxed text-muted-foreground text-pretty"
                  >
                    {fact}
                  </li>
                )
              )}
            </ul>
          </Rise>
          <Rise className="hidden lg:col-span-2 lg:block" delay={0.1}>
            <img
              src="/images/boats/trimarchi/alquiler-barco-trimarchi-57s-rent-a-boat-costa-brava-blanes-vista-completa-puerto.webp"
              alt="Costa Brava Rent a Boat fleet in the Port of Blanes"
              className="aspect-[4/5] w-full rounded-2xl object-cover"
              loading="lazy"
              width={640}
              height={800}
            />
          </Rise>
        </div>
      </Sheet>

      {/* FLEET + WHY US: one sheet, two folded groups */}
      <Sheet tone="muted" next="background">
        <div className="container mx-auto grid max-w-6xl gap-10 px-4 lg:grid-cols-[5fr_6fr] lg:gap-16">
          <Rise>
            <h2 className={H2}>{txt.fleetTitle}</h2>
            <p className="mt-5 max-w-xl text-lg font-medium leading-snug text-foreground text-pretty sm:text-xl">
              {txt.fleetIntro}
            </p>
          </Rise>
          <Rise delay={0.1} className="flex flex-col gap-3 sm:gap-4">
            {fleetItems.map(item => (
              <Fold
                key={item.id}
                id={`about-fleet-${item.id}`}
                title={item.title}
                open={openFold === `fleet-${item.id}`}
                onToggle={() => toggleFold(`fleet-${item.id}`)}
              >
                {item.desc}
              </Fold>
            ))}
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
              {txt.fleetIncluded}
            </p>
          </Rise>
        </div>
        <div className="container mx-auto mt-12 grid max-w-6xl gap-10 px-4 lg:mt-20 lg:grid-cols-[5fr_6fr] lg:gap-16">
          <Rise className="lg:sticky lg:top-[calc(var(--nav-height,5rem)+1rem)] lg:self-start">
            <h2 className={H2}>{txt.whyTitle}</h2>
          </Rise>
          <Rise delay={0.1} className="flex flex-col gap-3 sm:gap-4">
            {whyItems.map(item => (
              <Fold
                key={item.key}
                id={`about-why-${item.key}`}
                title={getWhyTitle(item.key, txt)}
                open={openFold === `why-${item.key}`}
                onToggle={() => toggleFold(`why-${item.key}`)}
              >
                {getWhyDesc(item.key, txt)}
              </Fold>
            ))}
          </Rise>
        </div>
      </Sheet>

      {/* LOCATION */}
      <Sheet tone="background" next="background">
        <div className="container mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-2 md:gap-16">
          <Rise>
            <h2 className={H2}>{txt.locationTitle}</h2>
            <p className="mt-5 max-w-xl text-lg font-medium leading-snug text-foreground text-pretty sm:text-xl">
              {locLead}
            </p>
            <ul className="mt-6 max-w-xl border-t border-border">
              {[...(locRest.length ? [locRest.join(" ")] : []), txt.locationP2].map(fact => (
                <li
                  key={fact}
                  className="border-b border-border py-4 text-base leading-relaxed text-muted-foreground text-pretty"
                >
                  {fact}
                </li>
              ))}
            </ul>
          </Rise>
          <Rise delay={0.1}>
            <ul className="overflow-hidden rounded-[20px] bg-panel">
              {placeRows.map(row => (
                <li
                  key={row.text}
                  className="flex items-center gap-3 border-b border-border px-5 py-3.5 text-base text-foreground last:border-b-0 sm:px-6"
                >
                  <row.icon className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  {row.text}
                </li>
              ))}
            </ul>
            <CoastrentOfficeNote
              surface="contact"
              className="pt-4 text-sm leading-relaxed text-muted-foreground"
            />
          </Rise>
        </div>

        <div className="container mx-auto mt-12 max-w-6xl px-4 lg:mt-20">
          <Rise>
            <h2 className={H2}>{txt.contactTitle}</h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg">
              {txt.contactP1}
            </p>
            <div className="mt-8 grid overflow-hidden rounded-[20px] bg-panel sm:grid-cols-2">
              <div className="flex items-center gap-3 border-b border-border p-5 sm:border-b-0 sm:border-r">
                <Phone className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                <div>
                  <p className="text-sm text-muted-foreground">WhatsApp / Tel</p>
                  <a
                    href="tel:+34611500372"
                    onClick={() => trackPhoneClick()}
                    className="font-medium text-foreground transition-colors hover:text-primary dark:hover:text-chart-1"
                  >
                    +34 611 500 372
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-3 p-5">
                <Mail className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground">Email</p>
                  <a
                    href="mailto:info@costabravarentaboat.com"
                    className="break-all text-sm font-medium text-foreground transition-colors hover:text-primary dark:hover:text-chart-1"
                  >
                    info@costabravarentaboat.com
                  </a>
                </div>
              </div>
            </div>
            <a
              href={GBP_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center text-sm text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta motion-reduce:transition-none"
            >
              {txt.badgeReviews}
            </a>
          </Rise>
        </div>
      </Sheet>

      {/* CTA: closes over the footer colour */}
      <CtaSheet
        next="footer"
        title={txt.ctaHeading}
        text={txt.ctaText}
        actions={
          <>
            <PillButton tone="light" onClick={handleBookingWhatsApp}>
              {txt.ctaWhatsApp}
            </PillButton>
            <a href={localizedPath("home") + "#fleet"} className={PILL_ON_NAVY}>
              {txt.ctaFleet}
            </a>
          </>
        }
      />
    </PageShell>
  );
}
