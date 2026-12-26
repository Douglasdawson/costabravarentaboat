import { useEffect } from "react";
import { useBookingModal } from "@/hooks/bookingModalContext";
import {
  Anchor,
  ArrowRight,
  Star,
  Sun,
  Waves,
  Camera,
  Car,
  Ship,
  Compass,
  Fish,
} from "lucide-react";
import { Link } from "wouter";
import PopularBoatsSection from "@/components/PopularBoatsSection";
import {
  FactPanel,
  FaqSheet,
  H2,
  Lead,
  PageShell,
  Rise,
  Sheet,
  SheetWrap,
  TONE_BG,
} from "@/components/page";
import { FoldPanel, LocationCta, LocationHero } from "@/components/location/LocationSections";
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
import { BOAT_DATA } from "@shared/boatData";
import { isCatalogBoatPubliclyListed } from "@shared/publicFleet";
import { trackLocationPageView } from "@/utils/analytics";
import { translateBoatText } from "@shared/boatTextTranslations";
import ActivitatumTeaser from "@/components/ActivitatumTeaser";

export default function LocationBlanesPage() {
  const { language, localizedPath } = useLanguage();
  useEffect(() => {
    trackLocationPageView("blanes");
  }, []);
  const t = useTranslations();
  const { openBookingModal } = useBookingModal();
  const seoConfig = getSEOConfig("locationBlanes", language);
  const hreflangLinks = generateHreflangLinks("locationBlanes");
  const canonical = generateCanonicalUrl("locationBlanes", language);

  const s = t.locationPages.blanes.sections!;

  const handleBookingWhatsApp = () => {
    const message = createBookingMessage(undefined, undefined, t.whatsappMessages);
    openWhatsApp(message);
  };

  const listedBoats = Object.values(BOAT_DATA).filter(b => isCatalogBoatPubliclyListed(b));

  // Location-specific schema
  const blanesSchema = t.locationPages.blanes.schema;
  const locationSchema = {
    "@context": "https://schema.org",
    "@type": "TouristDestination",
    name: blanesSchema?.name ?? "Alquiler de Barcos en Blanes, Costa Brava",
    description:
      blanesSchema?.description ??
      "Alquiler de barcos en Blanes con Licencia de Navegación o con patrón. Puerto de Blanes, Costa Brava. Embarcaciones para hasta 7 personas.",
    geo: {
      "@type": "GeoCoordinates",
      latitude: 41.6722504,
      longitude: 2.7978625,
    },
    address: {
      "@type": "PostalAddress",
      streetAddress: "Carrer Esplanada del Port",
      addressLocality: "Blanes",
      addressRegion: "Girona",
      postalCode: "17300",
      addressCountry: "ES",
    },
    touristType: ["Family", "Adventure", "Beach"],
    availableLanguage: ["Spanish", "Catalan", "English", "French"],
    provider: {
      "@type": "LocalBusiness",
      name: "Costa Brava Rent a Boat Blanes",
      telephone: "+34611500372",
      url: "https://www.costabravarentaboat.com/",
    },
  };

  // Generate breadcrumb schema
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: t.breadcrumbs.home, url: "/" },
    { name: t.breadcrumbs.locationBlanes, url: "/alquiler-barcos-blanes" },
  ]);

  // FAQ schema — reads from i18n for all 8 locales.
  const blanesFaqItems = t.locationPages.blanes.faqItems ?? [];
  const faqSchema = {
    "@type": "FAQPage",
    mainEntity: blanesFaqItems.map(item => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  // Combine schemas
  const combinedJsonLd = {
    "@context": "https://schema.org",
    "@graph": [locationSchema, breadcrumbSchema, faqSchema],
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
      sticky="booking"
    >
      <LocationHero
        basePath="/images/locations/hero-blanes"
        imageAlt={t.locationPages.blanes.hero.imageAlt ?? t.locationPages.blanes.hero.title}
        title={t.locationPages.blanes.hero.title}
        subtitle={t.locationPages.blanes.hero.subtitle}
        facts={[
          t.locationPages.blanes.hero.badgePort,
          t.locationPages.blanes.hero.badgeCapacity,
          t.locationPages.blanes.hero.badgeDuration,
        ]}
        bookLabel={t.nav.bookNow}
        onBook={() => openBookingModal()}
      />

      {/* Why choose Blanes */}
      <Sheet tone="background" next="muted" aria-labelledby="blanes-why-title" contained>
        <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Rise>
            <h2 id="blanes-why-title" className={H2}>
              {s.whyBlanesTitle}
            </h2>
          </Rise>
          <Rise delay={0.1}>
            <FoldPanel
              idPrefix="blanes-why"
              items={[
                { title: s.strategicLocation, desc: s.strategicLocationDesc },
                { title: s.safePorts, desc: s.safePortsDesc },
                { title: s.accessibleCoves, desc: s.accessibleCovesDesc },
                { title: s.allLevels, desc: s.allLevelsDesc },
              ]}
            />
          </Rise>
        </div>
      </Sheet>

      {/* Fleet and prices: one sheet, one table (each boat is a link) */}
      <Sheet tone="muted" next="background" aria-labelledby="blanes-fleet-title" contained>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[5fr_7fr] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-12">
          <Rise className="lg:col-start-1 lg:row-start-1">
            <h2 id="blanes-fleet-title" className={H2}>
              {s.fleetTitle}
            </h2>
            <Lead text={s.fleetIntro} className="mt-5" />
          </Rise>
          <Rise delay={0.1} className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <div className="overflow-x-auto rounded-[20px] bg-panel">
              <table className="w-full border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-border text-muted-foreground">
                    <th className="p-2.5 sm:p-3.5 text-left font-medium">{s.pricingBoatCol}</th>
                    <th className="p-2.5 sm:p-3.5 text-center font-medium">
                      {s.pricingCapacityCol}
                    </th>
                    <th className="p-2.5 sm:p-3.5 text-center font-medium">{s.pricingLowCol}</th>
                    <th className="p-2.5 sm:p-3.5 text-center font-medium">{s.pricingHighCol}</th>
                  </tr>
                </thead>
                <tbody>
                  {listedBoats.map(boat => {
                    const isNoLicense = boat.features.some(f =>
                      f.toLowerCase().includes("sin licencia")
                    );
                    return (
                      <tr key={boat.id} className="border-b border-border last:border-b-0">
                        <td className="p-2.5 sm:p-3.5">
                          <a
                            href={localizedPath("boatDetail", boat.id)}
                            className="font-medium text-foreground underline-offset-4 hover:underline"
                          >
                            {translateBoatText(boat.name, language)}
                          </a>
                          <span className="mt-0.5 block text-muted-foreground">
                            {boat.specifications.engine} ·{" "}
                            {isNoLicense ? s.fleetNoLicense : s.fleetLicense}
                          </span>
                        </td>
                        <td className="p-2.5 sm:p-3.5 text-center">
                          {boat.specifications.capacity}
                        </td>
                        <td className="p-2.5 sm:p-3.5 text-center">
                          {boat.pricing.BAJA.prices["2h"]
                            ? `${boat.pricing.BAJA.prices["2h"]} EUR`
                            : "-"}
                        </td>
                        <td className="p-2.5 sm:p-3.5 text-center">
                          {boat.pricing.ALTA.prices["2h"]
                            ? `${boat.pricing.ALTA.prices["2h"]} EUR`
                            : "-"}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Rise>
          <Rise className="lg:col-start-1 lg:row-start-2">
            <h2 id="blanes-pricing-title" className={H2}>
              {s.pricingTitle}
            </h2>
            <Lead text={s.pricingIntro} className="mt-5" />
            <p className="mt-6 max-w-xl text-sm leading-relaxed text-muted-foreground text-pretty">
              {s.pricingFuelNote}
            </p>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground text-pretty">
              {s.pricingSeasons}
            </p>
            <Link
              href={localizedPath("pricing")}
              className="mt-4 inline-flex min-h-11 items-center gap-1.5 text-base font-medium text-foreground underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta"
            >
              {s.pricingFullDetails}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Rise>
        </div>
      </Sheet>

      {/* Complete guide */}
      <Sheet tone="background" next="muted" aria-labelledby="blanes-guide-title" contained>
        <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Rise>
            <h2 id="blanes-guide-title" className={H2}>
              {s.guideTitle}
            </h2>
          </Rise>
          <Rise delay={0.1}>
            <FoldPanel
              idPrefix="blanes-guide"
              items={[
                { title: s.guideRequirementsTitle, desc: s.guideRequirementsText },
                { title: s.guideSeasonTitle, desc: s.guideSeasonText },
                { title: s.guideIncludedTitle, desc: s.guideIncludedText },
                { title: s.guideBookingTitle, desc: s.guideBookingText },
              ]}
            />
          </Rise>
        </div>
      </Sheet>

      {/* Popular experiences (link rows) and key destinations (folded) */}
      <Sheet tone="muted" next="background" aria-labelledby="blanes-exp-title" contained>
        <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Rise>
            <h2 id="blanes-exp-title" className={H2}>
              {s.experiencesTitle}
            </h2>
          </Rise>
          <Rise delay={0.1}>
            <FactPanel
              items={[
                {
                  title: s.expSnorkelTitle,
                  desc: s.expSnorkelDesc,
                  icon: Waves,
                  href: localizedPath("activitySnorkel"),
                },
                {
                  title: s.expSunsetTitle,
                  desc: s.expSunsetDesc,
                  icon: Sun,
                  href: localizedPath("activitySunset"),
                },
                {
                  title: s.expTossaTitle,
                  desc: s.expTossaDesc,
                  icon: Compass,
                  href: localizedPath("locationTossa"),
                },
                {
                  title: s.expFishingTitle,
                  desc: s.expFishingDesc,
                  icon: Fish,
                  href: localizedPath("activityFishing"),
                },
              ]}
            />
          </Rise>
        </div>
        <div className="mt-14 grid gap-8 border-t border-border pt-14 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Rise>
            <h2 id="blanes-dest-title" className={H2}>
              {s.destinationsTitle}
            </h2>
          </Rise>
          <Rise delay={0.1}>
            <FoldPanel
              idPrefix="blanes-dest"
              items={[
                { title: s.calaBrava, meta: s.calaBravaTime, desc: s.calaBravaDesc, icon: Waves },
                { title: s.lloretDeMar, meta: s.lloretTime, desc: s.lloretDesc, icon: Camera },
                {
                  title: s.calaSantFrancesc,
                  meta: s.calaSantFrancescTime,
                  desc: s.calaSantFrancescDesc,
                  icon: Sun,
                },
              ]}
            />
          </Rise>
        </div>
      </Sheet>

      {/* Local services, how to get here and the nearby towns (folded) */}
      <Sheet tone="background" next="muted" aria-labelledby="blanes-services-title" contained>
        <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Rise>
            <h2 id="blanes-services-title" className={H2}>
              {s.servicesTitle}
            </h2>
          </Rise>
          <Rise delay={0.1}>
            <FoldPanel
              idPrefix="blanes-services"
              items={[
                {
                  title: s.portAmenities,
                  list: [
                    { text: s.freeParking, icon: Car },
                    { text: s.fuelStation, icon: Ship },
                    { text: s.restaurants, icon: Star },
                    { text: s.nauticalShops, icon: Anchor },
                  ],
                },
                {
                  title: s.howToGet,
                  list: [
                    { text: s.fromBarcelona },
                    { text: s.fromGirona },
                    { text: s.fromFrance },
                    { text: s.publicTransport },
                  ],
                },
                {
                  title: s.nearbyTownsTitle,
                  content: (
                    <>
                      {s.nearbyTownsIntro}{" "}
                      <a
                        href={localizedPath("locationMalgrat")}
                        className="font-medium text-foreground underline underline-offset-4"
                      >
                        Malgrat de Mar
                      </a>{" "}
                      ({s.nearbyTownsMalgratTime}),{" "}
                      <a
                        href={localizedPath("locationSantaSusanna")}
                        className="font-medium text-foreground underline underline-offset-4"
                      >
                        Santa Susanna
                      </a>{" "}
                      ({s.nearbyTownsSantaSusannaTime}) {s.nearbyTownsConjunction}{" "}
                      <a
                        href={localizedPath("locationCalella")}
                        className="font-medium text-foreground underline underline-offset-4"
                      >
                        Calella
                      </a>{" "}
                      ({s.nearbyTownsCalellaTime}). {s.nearbyTownsTransport}
                    </>
                  ),
                  links: [
                    { label: s.crossLinkLicenseFree, href: localizedPath("categoryLicenseFree") },
                  ],
                },
              ]}
            />
          </Rise>
        </div>
      </Sheet>

      <SheetWrap next="background">
        <PopularBoatsSection
          bgClass={TONE_BG.muted}
          title={
            t.popularBoatsSection?.pages?.blanes?.title ?? "Barcos populares en el Puerto de Blanes"
          }
          description={t.popularBoatsSection?.pages?.blanes?.description}
          boatIds={["mingolla-brava-19", "trimarchi-57s", "pacific-craft-625", "excursion-privada"]}
        />
      </SheetWrap>

      <FaqSheet idPrefix="blanes-faq" items={blanesFaqItems} next="background" />

      <LocationCta
        title={s.ctaTitle}
        desc={s.ctaDescription}
        buttonLabel={s.ctaButton}
        onClick={handleBookingWhatsApp}
        testId="button-book-blanes"
        next="background"
      />

      {/* Location map */}
      <Sheet tone="background" next="muted" aria-labelledby="blanes-map-title" contained>
        <Rise>
          <h2 id="blanes-map-title" className={H2}>
            {s.mapTitle}
          </h2>
          <div className="mt-8 overflow-hidden rounded-[20px] bg-panel">
            <div className="h-64 w-full md:h-96">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d2980.1411982500704!2d2.7957177!3d41.6742939!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12bb172c94a8856f%3A0x9a2dfa936ef2e0a7!2sCosta%20Brava%20Rent%20a%20Boat%20-%20Blanes%20%7C%20Alquiler%20de%20Barcos%20Con%20y%20Sin%20Licencia!5e0!3m2!1ses!2ses!4v1758876869141!5m2!1ses!2ses"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={s.mapIframeTitle ?? "Mapa de ubicación - Puerto de Blanes"}
                data-testid="map-blanes"
              />
            </div>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            <a
              href="https://maps.app.goo.gl/ma3qtsJbuFNhcr4bA"
              target="_blank"
              rel="noopener noreferrer"
              className="cursor-pointer underline underline-offset-4 transition-colors hover:text-foreground"
              data-testid="link-blanes-maps"
            >
              Costa Brava Rent a Boat - Blanes, Carrer Esplanada del Port, 17300 Blanes, Girona
            </a>
          </p>
        </Rise>
      </Sheet>

      <RelatedLocationsSection currentLocation="blanes" />

      <ActivitatumTeaser topic={"blanes"} surface="city-landing" />
      <RelatedContent currentPage="locationBlanes" />
    </PageShell>
  );
}
