import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useLocation } from "wouter";
import { useBookingModal } from "@/hooks/bookingModalContext";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  Users,
  Anchor,
  Fuel,
  Calendar,
  CheckCircle,
  Star,
  Navigation as NavigationIcon,
  ArrowUpDown,
  ArrowLeftRight,
  Zap,
  Shield,
  Eye,
  Waves,
  Sun,
  Clock,
  Settings,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import SnorkelIcon from "@/components/icons/SnorkelIcon";
import SeascooterIcon from "@/components/icons/SeascooterIcon";
import ParkingIcon from "@/components/icons/ParkingIcon";
import PaddleSurfIcon from "@/components/icons/PaddleSurfIcon";
import NeveraIcon from "@/components/icons/NeveraIcon";
import BebidasIcon from "@/components/icons/BebidasIcon";
import { SiWhatsapp } from "@/components/icons/BrandIcons";
import { openWhatsApp } from "@/utils/whatsapp";
import { WHATSAPP_PHONE } from "@/lib/config";

// Static map; keep outside the component so it isn't reallocated per render
// or per .map() iteration of boatData.extras.
const EXTRA_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Parking: ParkingIcon,
  CircleParking: ParkingIcon,
  PaddleSurf: PaddleSurfIcon,
  Waves: PaddleSurfIcon,
  Nevera: NeveraIcon,
  Snowflake: NeveraIcon,
  Bebidas: BebidasIcon,
  Beer: BebidasIcon,
  Snorkel: SnorkelIcon,
  Eye: SnorkelIcon,
  Seascooter: SeascooterIcon,
  Zap: SeascooterIcon,
};
import { getBoatImage, getBoatImageSrcSet, getBoatAltText } from "@/utils/boatImages";
import { useResponsiveGallery } from "@/hooks/useResponsiveGallery";
import { useThrottledScroll } from "@/hooks/useThrottledScroll";
import Navigation from "./Navigation";
import LicenseVerifierInline from "@/components/booking/LicenseVerifierInline";
import { ReadingProgressBar } from "./ReadingProgressBar";
import Footer from "./Footer";
import { SEO } from "./SEO";
import { useLanguage } from "@/hooks/use-language";
import {
  getSEOConfig,
  boatDetailSEOData,
  generateHreflangLinks,
  generateCanonicalUrl,
  generateEnhancedProductSchema,
  generateBreadcrumbSchema,
} from "@/utils/seo-config";
import type { Boat } from "@shared/schema";
import { getLocalizedPath } from "@shared/i18n-routes";
import { getMinActivePrice } from "@shared/pricing";
import { isJetSkiProduct } from "@shared/jetskiProducts";
import { boatFaqPricing, boatIncludedItems } from "@shared/boatPageMeta";
import { buildBoatFaqItems, buildBoatFaqTitle, type BoatFaqText } from "@shared/boatFaqBuilder";
import { Breadcrumbs } from "./Breadcrumbs";
import { PillButton } from "@/components/ui/pill-button";
import { FaqSheet, H2, LeadFacts, MUTED_BG, PageHero, SHEET, TONE_BG } from "@/components/page";
import { useTranslations } from "@/lib/translations";
import BoatPricingSection from "./BoatPricingSection";
import BoatGuarantees from "./BoatGuarantees";
import { useBoatLowestPriceForDate } from "@/hooks/useBoatLowestPriceForDate";
import AvailabilityUrgency from "./AvailabilityUrgency";
import { LiveInterestIndicator } from "./LiveInterestIndicator";
import { BoatHeroChips } from "./BoatHeroChips";
import { boatIncludesFuel, isCaptainedBoat, isPubliclyListed } from "@shared/boatData";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import type { BookingPrefillData } from "@/hooks/bookingModalContext";
import { trackGoogleAdsRemarketing } from "@/utils/google-ads";
import { trackMetaViewContent } from "@/utils/meta-pixel";
import { trackViewItem } from "@/utils/analytics";
import { useScrollDepthTracking } from "@/hooks/useScrollDepthTracking";
import { saveLastViewedBoat } from "@/hooks/useJourneyState";
import { translateExtraName } from "@/utils/extraNameTranslations";
import { translateBoatText, translateBoatSpec } from "@shared/boatTextTranslations";

interface BoatDetailPageProps {
  boatId?: string;
  onBack?: () => void;
}

export default function BoatDetailPage({ boatId = "solar-450", onBack }: BoatDetailPageProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [, setLocation] = useLocation();
  const { openBookingModal, isOpen: isBookingModalOpen } = useBookingModal();
  const [showStickyCTA, setShowStickyCTA] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const touchStartX = useRef<number | null>(null);
  const { language, localizedPath } = useLanguage();
  const t = useTranslations();
  useScrollDepthTracking("boat_detail");

  // Reset image index when boat changes
  useEffect(() => {
    setCurrentImageIndex(0);
  }, [boatId]);

  // Track boat views for session-aware exit intent
  useEffect(() => {
    try {
      const current = parseInt(sessionStorage.getItem("cbrb_boatsViewed") || "0", 10);
      sessionStorage.setItem("cbrb_boatsViewed", String(current + 1));
    } catch {
      /* sessionStorage unavailable */
    }
  }, [boatId]);

  // Show/hide sticky CTA based on scroll position
  const handleStickyCTAScroll = useCallback(
    (scrollY: number) => setShowStickyCTA(scrollY > 300),
    []
  );
  useThrottledScroll(handleStickyCTAScroll);

  // Fetch boat data from API
  const {
    data: boats,
    isLoading,
    error,
  } = useQuery<Boat[]>({
    queryKey: ["/api/boats"],
  });

  const boatData = useMemo(() => boats?.find(boat => boat.id === boatId), [boats, boatId]);
  // Name as the visitor reads it. Analytics keeps boatData.name so the metrics
  // don't fragment into eight labels per product.
  const boatName = translateBoatText(boatData?.name ?? "", language);

  // View counter - increments on each page load
  const { data: viewsData } = useQuery<{ views: number }>({
    queryKey: [`/api/boats/${boatId}/views`],
    staleTime: 60000,
  });

  // Image gallery handling - uses responsive gallery with fallback chain (must be before early returns)
  const displayImages = useResponsiveGallery(boatData);

  // Google Ads remarketing + Meta Pixel view tracking for product page
  useEffect(() => {
    if (boatData) {
      const pricing = boatData.pricing as Record<string, { prices: Record<string, number> }> | null;
      const price = pricing ? (getMinActivePrice(pricing.BAJA?.prices) ?? 0) : 0;
      const licenseType: "con_licencia" | "sin_licencia" = boatData.requiresLicense
        ? "con_licencia"
        : "sin_licencia";
      trackGoogleAdsRemarketing({
        ecommPageType: "product",
        productId: boatId,
        productName: boatData.name,
        productPrice: price,
        ...(boatData.specifications?.model && { boatModel: boatData.specifications.model }),
        licenseType,
      });
      trackMetaViewContent(boatId, boatData.name, price);
      // GA4 ecommerce view_item
      trackViewItem(
        {
          id: boatId,
          name: boatData.name,
          specifications: boatData.specifications,
          requiresLicense: boatData.requiresLicense,
        },
        price
      );
    }
  }, [boatData, boatId]);

  // Save last viewed boat for return-visitor banner
  useEffect(() => {
    if (boatData) {
      saveLastViewedBoat(boatId, boatData.name);
    }
  }, [boatData, boatId]);

  // Related boats: same license category, sorted by capacity proximity to the
  // current boat so we surface the most comparable options first. A visitor on
  // a sin-licencia page has self-selected by constraint; cross-selling licensed
  // boats was confusing — keep them in their lane. Falls back to all boats if
  // the same-category pool is empty (defensive — shouldn't happen in practice).
  const relatedBoats = useMemo(() => {
    if (!boats || !boatData) return [];
    const currentCapacity = boatData.capacity;
    const currentRequiresLicense = boatData.requiresLicense;
    const candidates = boats.filter(
      b => b.id !== boatId && !isJetSkiProduct(b.id) && isPubliclyListed(b)
    );
    const sameCategory = candidates.filter(b => b.requiresLicense === currentRequiresLicense);
    const pool = sameCategory.length > 0 ? sameCategory : candidates;
    return pool
      .slice()
      .sort(
        (a, b) => Math.abs(a.capacity - currentCapacity) - Math.abs(b.capacity - currentCapacity)
      )
      .slice(0, 3);
  }, [boats, boatData, boatId]);

  // ── Hooks below must run on every render to keep React's hook order stable.
  // Anything that uses boatData stays optional-chained until after the guards.
  // SEO data for this boat (static; do not factor in pricing_overrides — schema must be stable)
  const lowestPrice = boatData?.pricing
    ? (getMinActivePrice(boatData.pricing.BAJA?.prices) ?? 0)
    : 0;
  // Dynamic price for surfaces that should react to the date the user picks in the calendar.
  // Falls back to lowestPrice when no date is selected.
  const dynamicLowest = useBoatLowestPriceForDate({
    boatId,
    selectedDate,
    fallbackPrice: lowestPrice,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="space-y-4 p-4 max-w-7xl mx-auto pt-24">
          <div className="h-64 bg-muted animate-pulse rounded-lg" />
          <div className="h-8 bg-muted animate-pulse rounded w-1/2 mt-4" />
          <div className="h-4 bg-muted animate-pulse rounded w-1/3 mt-2" />
        </div>
      </div>
    );
  }

  if (error || !boatData) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="flex items-center justify-center min-h-[60vh]">
          <div className="text-center">
            <div className="text-lg mb-4">{t.boatDetail.notFound}</div>
            <a href={localizedPath("home")}>
              <Button variant="outline">
                <ArrowLeft className="w-4 h-4 mr-2" />
                {t.boatDetail.backToFleet}
              </Button>
            </a>
          </div>
        </div>
      </div>
    );
  }

  // RD 1188/2025: from 2026-10-01 the licence-free boats are no longer rented.
  // Inactive boats keep the regular page (their notice would be wrong for them).
  if (boatData.isActive && !isPubliclyListed(boatData)) {
    return (
      <div className="min-h-screen bg-background">
        <SEO
          title={`${boatName} | Costa Brava Rent a Boat`}
          description={t.boatDetail.retiredBody ?? ""}
          canonical={generateCanonicalUrl("boatDetail", language, boatId)}
          robots="noindex, follow"
        />
        <Navigation />
        <main
          id="main-content"
          className="flex items-center justify-center min-h-[70vh] px-4 pt-24 pb-16"
        >
          <div className="max-w-xl text-center">
            <h1 className="font-heading text-h1 font-semibold tracking-tight text-foreground mb-4">
              {t.boatDetail.retiredTitle}
            </h1>
            <p className="text-muted-foreground leading-relaxed mb-8">{t.boatDetail.retiredBody}</p>
            <Button asChild size="lg">
              <a href={`${localizedPath("home")}#fleet`} data-testid="link-retired-boat-fleet">
                {t.boatDetail.retiredCta}
              </a>
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleReservation = (prefill?: BookingPrefillData) => {
    openBookingModal(boatId, prefill);
  };

  const handleWhatsApp = () => {
    const message = t.boatDetail.whatsappPrefill.replace("{boatName}", boatName);
    openWhatsApp(message);
  };

  const nextImage = () => {
    setCurrentImageIndex(prev => (prev + 1) % displayImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex(prev => (prev - 1 + displayImages.length) % displayImages.length);
  };

  const requiresLicense =
    boatData.subtitle?.toLowerCase().includes("con licencia") ?? boatData.requiresLicense;
  const fuelNotIncluded =
    boatData.features?.some((f: string) => /combustible\s*no/i.test(f) || /fuel\s*not/i.test(f)) ??
    false;
  const fuelIncluded = !requiresLicense && !fuelNotIncluded;
  const capacity = boatData.specifications
    ? parseInt(boatData.specifications.capacity?.split(" ")[0] || String(boatData.capacity))
    : boatData.capacity;

  // Title/description: shared/boatPageMeta.ts, the same template the SSR shell renders.
  const dynamicSEOData = boatDetailSEOData(
    {
      id: boatId,
      name: boatData.name,
      capacity: boatData.capacity,
      requiresLicense: boatData.requiresLicense,
      pricing: boatData.pricing,
    },
    language
  );

  const seoPageKey = boatId === "excursion-privada" ? "excursionDetail" : "boatDetail";
  const seoConfig = getSEOConfig(seoPageKey, language, dynamicSEOData);
  const hreflangLinks = generateHreflangLinks(seoPageKey, boatId);
  const canonical = generateCanonicalUrl(seoPageKey, language, boatId);

  // Enhanced Product JSON-LD schema with breadcrumbs
  const makeAbsoluteUrl = (url: string): string => {
    const resolved = getBoatImage(url);
    if (resolved.startsWith("http")) return resolved;
    if (resolved.startsWith("/")) return `${window.location.origin}${resolved}`;
    return `${window.location.origin}/${resolved}`;
  };

  const absoluteImages = displayImages.map(makeAbsoluteUrl);

  // Adapt boat data for enhanced schema
  const adaptedBoatData = {
    id: boatId,
    name: boatName,
    description: t.boatDescriptions?.[boatId] || boatData.description,
    image: absoluteImages[0],
    brand: "Costa Brava Rent a Boat",
    power: parseInt(boatData.specifications?.engine?.match(/\d+/)?.[0] || "15"),
    capacity: capacity,
    pricePerHour: lowestPrice,
    pricing: boatData.pricing ?? undefined,
    year: new Date().getFullYear() - 2, // Assuming boats are ~2 years old
  };

  const baseProductSchema = generateEnhancedProductSchema(adaptedBoatData, language);

  const enhancedProductSchema: Record<string, unknown> = {
    ...baseProductSchema,
    image: absoluteImages,
  };

  // Never emit the per-boat reviews from client/src/data/* as schema.org
  // Review/AggregateRating: that dataset is not made of verified customer
  // reviews, and a fabricated Review violates Google's review policies and
  // risks AI engines quoting a fake person. The Product keeps the
  // business-wide AggregateRating (real Google Business Profile values) from
  // the base schema; that is enough structured data without inventing
  // reviewers.

  // Generate breadcrumb schema with localized names
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: t.breadcrumbs.home, url: getLocalizedPath("home", language) },
    { name: t.breadcrumbs.fleet, url: `${getLocalizedPath("home", language)}#fleet` },
    { name: boatName, url: getLocalizedPath("boatDetail", language, { slug: boatId }) },
  ]);

  // FAQ (visible + FAQPage JSON-LD) — all answers derived from admin-edited
  // boat fields via shared/boatFaqBuilder. Questions + template phrasing live
  // in t.boatFaq / t.licenseTypes.
  const boatFaqText: BoatFaqText = {
    title: t.boatFaq!.title,
    q1: t.boatFaq!.q1,
    a1Intro: t.boatFaq!.a1Intro,
    a1PackItem: t.boatFaq!.a1PackItem,
    a1Empty: t.boatFaq!.a1Empty,
    q2: t.boatFaq!.q2,
    a2: t.boatFaq!.a2,
    audienceSmall: t.boatFaq!.audienceSmall,
    audienceMedium: t.boatFaq!.audienceMedium,
    audienceLarge: t.boatFaq!.audienceLarge,
    q3: t.boatFaq!.q3,
    a3None: t.boatFaq!.a3None,
    a3Captained: t.boatFaq!.a3Captained,
    a3Licensed: t.boatFaq!.a3Licensed,
    a3Fallback: t.boatFaq!.a3Fallback,
    q4: t.boatFaq!.q4,
    a4Base: t.boatFaq!.a4Base,
    a4Empty: t.boatFaq!.a4Empty,
    a4FuelIncluded: t.boatFaq!.a4FuelIncluded,
    a4FuelNotIncluded: t.boatFaq!.a4FuelNotIncluded,
    qFuel: t.boatFaq!.qFuel,
    aFuel: t.boatFaq!.aFuel,
    q5: t.boatFaq!.q5,
    a5: t.boatFaq!.a5,
    licenseTypes: t.licenseTypes!,
  };
  // El FAQ publica la tabla de tarifas BAJA, asi que no puede anunciar franjas
  // que la reserva rechaza (los barcos sin licencia estan topados a 4h).
  const faqPricing = boatFaqPricing(boatId, boatData.pricing);
  const boatFaqItems = buildBoatFaqItems(
    {
      name: boatName,
      capacity,
      requiresLicense,
      captained: isCaptainedBoat(boatId),
      licenseType: boatData.licenseType,
      pricing: faqPricing,
      included: boatIncludedItems(boatData.included, language),
    },
    boatFaqText
  );
  const boatFaqTitle = buildBoatFaqTitle({ name: boatName }, boatFaqText);
  const boatFaqSchema = {
    "@type": "FAQPage",
    mainEntity: boatFaqItems.map(item => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  // Combine schemas using @graph
  const combinedJsonLd = {
    "@context": "https://schema.org",
    "@graph": [enhancedProductSchema, breadcrumbSchema, boatFaqSchema],
  };

  const heroSubtitle = translateBoatText(boatData.subtitle || "", language);
  const licenseLabel = requiresLicense ? t.boats.withLicense : t.boats.withoutLicense;

  return (
    <div className="min-h-screen bg-background">
      <SEO
        title={seoConfig.title}
        description={seoConfig.description}
        keywords={seoConfig.keywords}
        canonical={canonical}
        hreflang={hreflangLinks}
        ogImage={getBoatImage(boatData.imageUrl || "")}
        ogType="product"
        jsonLd={combinedJsonLd}
      />
      <Navigation />
      <ReadingProgressBar />
      <main id="main-content">
        <PageHero
          variant="photo"
          compact
          media={
            <img
              src={getBoatImage(displayImages[0])}
              alt={getBoatAltText(boatName)}
              width={1200}
              height={800}
              loading="eager"
              // react-dom 18.3 drops the camelCase prop: the browser needs the lowercase attribute.
              {...({
                fetchpriority: "high",
              } as unknown as React.ImgHTMLAttributes<HTMLImageElement>)}
            />
          }
          title={boatName}
          subtitle={[
            t.boatDetail.locationSuffix,
            heroSubtitle,
            !heroSubtitle.toLowerCase().includes(licenseLabel.toLowerCase()) && licenseLabel,
          ]
            .filter(Boolean)
            .join(" · ")}
          actions={
            <>
              {dynamicLowest.price > 0 && (
                <p className="flex items-baseline gap-1.5 sm:mr-3">
                  {!dynamicLowest.isForDate && <span className="text-[15px]">{t.boats.from}</span>}
                  <span className="font-heading text-[32px] font-semibold leading-none tabular-nums">
                    {dynamicLowest.price}€
                  </span>
                </p>
              )}
              <PillButton
                onClick={() => handleReservation()}
                data-testid="button-price-pill-reserve"
              >
                {t.hero.bookNow}
              </PillButton>
              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex min-h-11 items-center gap-1.5 text-[15px] font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta"
                  data-testid="button-back"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  {t.boatDetail.backToFleet}
                </button>
              )}
            </>
          }
        />

        {/* Trust + risk reversal strip — above the fold on every viewport.
          Ruled strip: rating, fuel/insurance (license-aware), weather
          rescheduling. All claims backed by CondicionesGenerales
          and shared/businessProfile. */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4">
          <BoatHeroChips t={t} fuelIncluded={boatIncludesFuel(boatId, requiresLicense)} />
        </div>

        {/* View counter - only shown when views > 3 */}
        {viewsData && viewsData.views > 3 && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-2">
            <p className="text-sm text-muted-foreground flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5" />
              {viewsData.views} {t.boatDetail.viewsToday}
            </p>
          </div>
        )}

        {/* Live interest indicator - shows when 2+ people viewing */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-2">
          <LiveInterestIndicator boatId={boatId} />
        </div>

        <div className={relatedBoats.length > 0 ? TONE_BG.muted : TONE_BG.background}>
          <div className={`${SHEET} bg-background`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6 sm:pt-8 pb-10 sm:pb-14">
              {/* Image and Description Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 mb-6 sm:mb-8">
                {/* Left Column - Image Gallery Carousel */}
                <div className="bg-panel rounded-[20px] overflow-hidden">
                  <div
                    className="relative group"
                    onTouchStart={e => {
                      touchStartX.current = e.touches[0].clientX;
                    }}
                    onTouchEnd={e => {
                      if (touchStartX.current === null || displayImages.length <= 1) return;
                      const delta = touchStartX.current - e.changedTouches[0].clientX;
                      if (Math.abs(delta) > 50) {
                        if (delta > 0) {
                          nextImage();
                        } else {
                          prevImage();
                        }
                      }
                      touchStartX.current = null;
                    }}
                  >
                    <img
                      src={getBoatImage(displayImages[currentImageIndex])}
                      srcSet={getBoatImageSrcSet(displayImages[currentImageIndex]) || undefined}
                      sizes="(max-width: 767px) 100vw, 800px"
                      alt={getBoatAltText(boatName, currentImageIndex)}
                      className="w-full aspect-[4/3] object-cover cursor-zoom-in boat-image-reveal"
                      width={800}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      data-testid="img-boat-main"
                      onClick={() => setLightboxOpen(true)}
                    />
                    {/* Zoom hint */}
                    <div className="absolute top-2 left-2 bg-foreground/50 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                      <Eye className="w-3 h-3 inline mr-1" />
                      {t.boatDetail.imageAria}
                    </div>

                    {/* Navigation arrows - only show if more than one image */}
                    {displayImages.length > 1 && (
                      <>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={prevImage}
                          className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white/90 opacity-100 md:opacity-0 md:group-hover:opacity-100 pointer-coarse:md:opacity-100 transition-opacity duration-200"
                          data-testid="button-prev-image"
                          aria-label="Previous image"
                        >
                          <ChevronLeft className="w-6 h-6" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={nextImage}
                          className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white/90 opacity-100 md:opacity-0 md:group-hover:opacity-100 pointer-coarse:md:opacity-100 transition-opacity duration-200"
                          data-testid="button-next-image"
                          aria-label="Next image"
                        >
                          <ChevronRight className="w-6 h-6" />
                        </Button>
                      </>
                    )}

                    {/* Image counter */}
                    {displayImages.length > 1 && (
                      <div className="absolute bottom-2 right-2 bg-foreground/70 text-white px-3 py-1 rounded-full text-sm">
                        {currentImageIndex + 1} / {displayImages.length}
                      </div>
                    )}
                  </div>

                  {/* Thumbnails: dots on mobile, image strip on desktop */}
                  {displayImages.length > 1 && (
                    <div className="bg-muted px-4 py-3">
                      {/* Mobile: dots (44x44 hit area, 12px visual) */}
                      <div className="flex justify-center md:hidden">
                        {displayImages.map((_, index) => (
                          <button
                            key={index}
                            onClick={() => setCurrentImageIndex(index)}
                            className="min-h-11 min-w-11 inline-flex items-center justify-center group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-1 rounded-full"
                            aria-label={`${t.boatDetail.imageAria} ${index + 1}`}
                            data-testid={`button-thumbnail-${index}`}
                          >
                            <span
                              className={`block h-3 rounded-full transition-all ${
                                index === currentImageIndex
                                  ? "bg-primary w-8"
                                  : "w-3 bg-muted-foreground/30 group-hover:bg-muted-foreground/50"
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        ))}
                      </div>
                      {/* Desktop: image thumbnails */}
                      <div className="hidden md:flex gap-2 overflow-x-auto">
                        {displayImages.map((image, index) => (
                          <button
                            key={index}
                            onClick={() => setCurrentImageIndex(index)}
                            className={`flex-shrink-0 w-20 h-14 rounded overflow-hidden border-2 transition-all ${
                              index === currentImageIndex
                                ? "border-primary ring-2 ring-primary/30"
                                : "border-transparent hover:border-muted-foreground/30 opacity-70 hover:opacity-100"
                            }`}
                            aria-label={`${t.boatDetail.imageAria} ${index + 1}`}
                            data-testid={`button-thumbnail-${index}`}
                          >
                            <img
                              src={getBoatImage(image)}
                              alt={getBoatAltText(boatName, index)}
                              className="w-full h-full object-cover"
                              width={200}
                              height={150}
                              loading="lazy"
                              decoding="async"
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  <div className="px-4 py-2 text-center border-t border-border">
                    <a
                      href={localizedPath("gallery")}
                      className="text-sm text-primary dark:text-chart-1 hover:underline pointer-coarse:inline-flex pointer-coarse:min-h-11 pointer-coarse:items-center"
                    >
                      {t.boatDetail.viewCustomerGallery}
                    </a>
                  </div>
                </div>

                {/* Right Column - Description */}
                <div className="rounded-[20px] bg-panel p-6 sm:p-8">
                  <h2 className="font-heading text-xl font-semibold tracking-tight sm:text-2xl">
                    {t.boatDetail.description}
                  </h2>
                  <LeadFacts
                    className="mt-5"
                    text={t.boatDescriptions?.[boatId] || boatData.description || undefined}
                  />
                  {fuelIncluded && (
                    <p className="mt-5 flex items-center gap-2 border-t border-border pt-4 text-sm font-medium text-foreground">
                      <Fuel className="h-4 w-4 shrink-0 text-success" aria-hidden="true" />
                      {t.boatDetail.fuelIncluded}
                    </p>
                  )}
                </div>
              </div>

              {/* Availability urgency indicator */}
              <div className="mb-4">
                <AvailabilityUrgency
                  boatId={boatId}
                  selectedDate={
                    selectedDate
                      ? `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, "0")}-${String(selectedDate.getDate()).padStart(2, "0")}`
                      : undefined
                  }
                />
              </div>

              {/* Availability + Pricing — unified flow: pick a day → see real prices */}
              <BoatPricingSection
                boatData={boatData}
                boatId={boatId}
                requiresLicense={requiresLicense}
                selectedDate={selectedDate}
                onDateSelect={setSelectedDate}
                onDateClear={() => setSelectedDate(undefined)}
                onDurationSelect={(duration, dateKey) =>
                  handleReservation({ date: dateKey, duration })
                }
                translate={text => translateBoatText(text, language)}
              />

              {/* Optional guarantees, priced for this boat. Placed right after the
            calendar: the day is chosen, so "and if the weather turns?" is the
            next thought, and the deposit stops being an abstraction. */}
              <BoatGuarantees
                requiresLicense={!!requiresLicense}
                boatDeposit={boatData.specifications?.deposit}
              />

              {/* Tabbed detail sections */}
              <div className="mb-2 overflow-hidden rounded-[20px] bg-panel">
                <Tabs defaultValue="caracteristicas">
                  <div className="relative border-b border-border">
                    <div className="px-4 pt-4 overflow-x-auto">
                      <TabsList className="h-auto bg-transparent p-0 gap-1 flex-wrap justify-start w-full sm:w-max sm:flex-nowrap">
                        <TabsTrigger
                          value="caracteristicas"
                          className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary dark:data-[state=active]:text-chart-1 px-4 pb-3 text-sm font-medium"
                        >
                          <Star className="w-4 h-4 mr-1.5" />
                          {t.boatDetail.mainFeatures}
                        </TabsTrigger>
                        <TabsTrigger
                          value="tecnico"
                          className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary dark:data-[state=active]:text-chart-1 px-4 pb-3 text-sm font-medium"
                        >
                          <NavigationIcon className="w-4 h-4 mr-1.5" />
                          {t.boatDetail.technicalSpecs}
                        </TabsTrigger>
                        <TabsTrigger
                          value="equipamiento"
                          className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary dark:data-[state=active]:text-chart-1 px-4 pb-3 text-sm font-medium"
                        >
                          <Settings className="w-4 h-4 mr-1.5" />
                          {t.boatDetail.equipmentIncluded}
                        </TabsTrigger>
                        <TabsTrigger
                          value="extras"
                          className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary dark:data-[state=active]:text-chart-1 px-4 pb-3 text-sm font-medium"
                        >
                          <Zap className="w-4 h-4 mr-1.5" />
                          {t.boatDetail.availableExtras}
                        </TabsTrigger>
                        <TabsTrigger
                          value="info"
                          className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent data-[state=active]:shadow-none data-[state=active]:text-primary dark:data-[state=active]:text-chart-1 px-4 pb-3 text-sm font-medium"
                        >
                          <Shield className="w-4 h-4 mr-1.5" />
                          {t.boatDetail.importantInfo}
                        </TabsTrigger>
                      </TabsList>
                    </div>
                    {/* Mobile scroll hint: fade-out over the right edge of the tab strip */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-background to-transparent md:hidden"
                    />
                  </div>

                  {/* Tab: Características */}
                  <TabsContent
                    value="caracteristicas"
                    className="mt-0 p-4 sm:p-6 data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                      {boatData.features?.map((feature, index) => (
                        <div key={index} className="flex items-center">
                          <CheckCircle className="w-4 h-4 text-primary dark:text-chart-1 mr-2 flex-shrink-0" />
                          <span className="text-sm">{translateBoatText(feature, language)}</span>
                        </div>
                      )) || (
                        <span className="text-sm text-muted-foreground">
                          {t.boatDetail.noFeatures}
                        </span>
                      )}
                    </div>
                    {!requiresLicense && !isCaptainedBoat(boatId) && (
                      <div className="mt-6 pt-6 border-t border-border">
                        <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground mb-4">
                          {t.boatDetail.licenseFreeAdvantages}
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                              {t.boatDetail.totalAccessibility}
                            </p>
                            <div className="space-y-1.5">
                              {[
                                t.boatDetail.noLicenseNeeded,
                                t.boatDetail.quickLearning,
                                t.boatDetail.lowerCost,
                                t.boatDetail.perfectBeginners,
                              ].map((item, i) => (
                                <div key={i} className="flex items-center">
                                  <Star className="w-3 h-3 text-primary dark:text-chart-1 mr-2 flex-shrink-0" />
                                  <span className="text-sm">{item}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">
                              {t.boatDetail.guaranteedFun}
                            </p>
                            <div className="space-y-1.5">
                              {[
                                { icon: Waves, label: t.boatDetail.accessCoves },
                                { icon: Sun, label: t.boatDetail.idealFamilies },
                                { icon: NavigationIcon, label: t.boatDetail.safeCoastalNavigation },
                                { icon: Clock, label: t.boatDetail.immediateAvailability },
                              ].map(({ icon: Icon, label }, i) => (
                                <div key={i} className="flex items-center">
                                  <Icon className="w-3 h-3 text-primary dark:text-chart-1 mr-2 flex-shrink-0" />
                                  <span className="text-sm">{label}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </TabsContent>

                  {/* Tab: Ficha Técnica */}
                  <TabsContent
                    value="tecnico"
                    className="mt-0 p-4 sm:p-6 data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { key: "model", icon: Anchor, label: t.boatDetail.specModel },
                        { key: "length", icon: ArrowUpDown, label: t.boatDetail.specLength },
                        { key: "beam", icon: ArrowLeftRight, label: t.boatDetail.specBeam },
                        { key: "engine", icon: Zap, label: t.boatDetail.specEngine },
                        { key: "fuel", icon: Fuel, label: t.boatDetail.specFuel },
                        { key: "capacity", icon: Users, label: t.boatDetail.specCapacity },
                        { key: "deposit", icon: Shield, label: t.boatDetail.specDeposit },
                      ]
                        .filter(
                          ({ key }) =>
                            boatData.specifications?.[key as keyof typeof boatData.specifications]
                        )
                        .map(({ key, icon: Icon, label }) => (
                          <div
                            key={key}
                            className="flex items-center justify-between text-sm py-2 border-b border-border/50 last:border-0"
                          >
                            <div className="flex items-center">
                              <Icon className="w-4 h-4 mr-2 text-primary dark:text-chart-1 flex-shrink-0" />
                              <span className="font-medium text-foreground/80">{label}</span>
                            </div>
                            <span className="text-foreground font-medium">
                              {translateBoatSpec(
                                boatData.specifications![
                                  key as keyof typeof boatData.specifications
                                ] ?? "",
                                language
                              )}
                            </span>
                          </div>
                        ))}
                    </div>
                  </TabsContent>

                  {/* Tab: Equipamiento */}
                  <TabsContent
                    value="equipamiento"
                    className="mt-0 p-4 sm:p-6 data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {boatData.equipment?.map((item, index) => (
                        <div key={index} className="flex items-center">
                          <CheckCircle className="w-4 h-4 text-primary dark:text-chart-1 mr-2 flex-shrink-0" />
                          <span className="text-sm">{translateBoatText(item, language)}</span>
                        </div>
                      )) || (
                        <span className="text-sm text-muted-foreground">
                          {t.boatDetail.noEquipment}
                        </span>
                      )}
                    </div>
                  </TabsContent>

                  {/* Tab: Extras */}
                  <TabsContent
                    value="extras"
                    className="mt-0 p-4 sm:p-6 data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
                  >
                    <ul
                      role="list"
                      className="flex flex-col divide-y divide-border rounded-[20px] bg-foreground/[0.04] overflow-hidden"
                    >
                      {boatData.extras?.map((extra, index) => {
                        const IconComponent = EXTRA_ICONS[extra.icon] || Star;
                        return (
                          <li key={index} className="flex items-center gap-4 px-4 py-3">
                            <IconComponent className="w-5 h-5 flex-shrink-0 text-primary dark:text-chart-1" />
                            <div className="flex-1 min-w-0 font-medium text-sm text-foreground">
                              {translateExtraName(extra.name, language)}
                            </div>
                            <div className="flex-shrink-0 text-primary dark:text-chart-1 font-semibold text-sm tabular-nums">
                              {extra.price}
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                    <p className="text-xs text-muted-foreground mt-4">{t.boatDetail.extrasNote}</p>
                  </TabsContent>

                  {/* Tab: Información */}
                  <TabsContent
                    value="info"
                    className="mt-0 p-4 sm:p-6 data-[state=active]:animate-in data-[state=active]:fade-in data-[state=active]:duration-200"
                  >
                    <ul className="mb-4 overflow-hidden rounded-[16px] bg-foreground/[0.04] text-sm text-foreground/80 [&>li]:border-b [&>li]:border-border [&>li]:px-4 [&>li]:py-3 [&>li:last-child]:border-b-0">
                      <li>
                        <strong className="font-semibold">{t.boatDetail.essentialDoc}</strong>
                        {requiresLicense ? t.boatDetail.essentialDocLicense : ""}
                      </li>
                      <li>
                        {requiresLicense
                          ? t.boatDetail.licenseRequired
                          : t.boatDetail.noLicenseRequired}
                      </li>
                      <li>{t.boatDetail.idealForGroups.replace("{capacity}", String(capacity))}</li>
                      <li>{t.boatDetail.perfectExplore}</li>
                      <li>
                        {fuelIncluded
                          ? t.boatDetail.fuelInsuranceIncluded
                          : t.boatDetail.fuelNotIncluded}
                      </li>
                      {boatData.specifications?.deposit && (
                        <li>
                          {t.boatDetail.specDeposit} {boatData.specifications.deposit}
                        </li>
                      )}
                    </ul>
                    {requiresLicense && <LicenseVerifierInline className="mb-4" />}
                    {/* What to bring section */}
                    <div className="mt-4 pt-4 border-t border-border">
                      <h3 className="font-heading text-lg font-semibold tracking-tight text-foreground mb-3">
                        {t.boatDetail.whatToBringTitle}
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-3">
                        {t.boatDetail.whatToBringItems.map((item, i) => (
                          <div key={i} className="flex items-start">
                            <CheckCircle className="w-3.5 h-3.5 text-primary dark:text-chart-1 mr-2 mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-foreground/80">{item}</span>
                          </div>
                        ))}
                      </div>
                      <p className="flex items-start gap-2 rounded-xl border border-border p-3 text-xs font-medium text-primary dark:text-chart-1">
                        <Clock className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                        {t.boatDetail.whatToBringTip}
                      </p>
                    </div>

                    <div className="mt-4 rounded-[16px] bg-foreground/[0.04] p-4">
                      <p className="text-foreground text-sm">
                        <strong>{t.boatDetail.conditions}</strong>{" "}
                        <button
                          onClick={() => {
                            const targetSection = requiresLicense
                              ? "embarcaciones-con-licencia"
                              : "embarcaciones-sin-licencia";
                            setLocation(localizedPath("termsConditions"));
                            setTimeout(() => {
                              const element = document.getElementById(targetSection);
                              if (element) {
                                window.scrollTo({
                                  top: element.offsetTop - 100,
                                  behavior: "smooth",
                                });
                              }
                            }, 100);
                          }}
                          className="underline bg-transparent border-none p-0 text-foreground cursor-pointer hover:text-primary dark:hover:text-chart-1 transition-colors"
                          data-testid="link-terms-conditions"
                        >
                          {t.boatDetail.rentalConditions}
                        </button>{" "}
                        {t.boatDetail.beforeBooking}
                      </p>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            </div>
          </div>
        </div>

        {/* Related Boats Section — horizontal shelf */}
        {relatedBoats.length > 0 && (
          <div className={TONE_BG.background}>
            <section className={`${MUTED_BG} ${SHEET} py-14 sm:py-16`}>
              <div className="max-w-7xl mx-auto">
                <h2 className={`${H2} mb-8 px-4 text-center`}>{t.relatedBoats.title}</h2>
                <div
                  className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-4 pb-4 md:justify-center scroll-pl-4"
                  style={{ scrollbarWidth: "thin" }}
                >
                  {relatedBoats.map(relBoat => {
                    const relPrice = relBoat.pricing
                      ? (getMinActivePrice(relBoat.pricing.BAJA?.prices) ?? 0)
                      : 0;
                    const relCapacity = relBoat.specifications
                      ? parseInt(
                          relBoat.specifications.capacity?.split(" ")[0] || String(relBoat.capacity)
                        )
                      : relBoat.capacity;
                    return (
                      <a
                        key={relBoat.id}
                        href={localizedPath("boatDetail", relBoat.id)}
                        className="group bg-background rounded-2xl overflow-hidden [@media(hover:hover)]:hover:border-foreground/30 transition-colors duration-200 motion-reduce:transition-none border border-border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 flex-shrink-0 w-[260px] sm:w-[280px] snap-start"
                      >
                        <div
                          className="relative overflow-hidden boat-image-reveal"
                          style={{ aspectRatio: "16/10" }}
                        >
                          <img
                            src={
                              relBoat.imageGallery?.find(
                                (img: string) => !img.includes("portrait")
                              ) ||
                              relBoat.imageGallery?.[0] ||
                              getBoatImage(relBoat.imageUrl || "")
                            }
                            alt={getBoatAltText(translateBoatText(relBoat.name, language))}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            width={400}
                            height={250}
                            loading="lazy"
                            decoding="async"
                          />
                          <span
                            className={`absolute top-2 right-2 text-[length:calc(10px_-_var(--fs-cut))] font-medium px-2 py-0.5 rounded-full backdrop-blur-sm ${
                              relBoat.requiresLicense
                                ? "bg-primary text-white"
                                : "bg-white/95 text-primary dark:text-chart-1"
                            }`}
                          >
                            {relBoat.requiresLicense ? t.boats.withLicense : t.boats.withoutLicense}
                          </span>
                        </div>
                        <div className="p-4">
                          <h3 className="font-heading font-semibold text-foreground mb-1 truncate">
                            {translateBoatText(relBoat.name, language)}
                          </h3>
                          <div className="flex items-center justify-between gap-2 text-sm">
                            <span className="flex items-center gap-1 text-muted-foreground">
                              <Users className="w-3.5 h-3.5" />
                              {relCapacity}
                            </span>
                            {relPrice > 0 && (
                              <div className="text-sm">
                                <span className="text-muted-foreground text-xs">
                                  {t.relatedBoats.from}{" "}
                                </span>
                                <span className="font-semibold text-primary dark:text-chart-1">
                                  {relPrice}€
                                </span>
                              </div>
                            )}
                          </div>
                        </div>
                      </a>
                    );
                  })}
                </div>
                {/* Back-link to the boat's category page (the captained excursion
                links to its own landing instead of a self-drive category). */}
                <div className="text-center mt-2 px-4">
                  <a
                    href={localizedPath(
                      isCaptainedBoat(boatData.id)
                        ? "categoryCaptained"
                        : requiresLicense
                          ? "categoryLicensed"
                          : "categoryLicenseFree"
                    )}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-primary dark:text-chart-1 hover:underline pointer-coarse:py-3 pointer-coarse:-my-3"
                    data-testid="link-boat-category"
                  >
                    {isCaptainedBoat(boatData.id)
                      ? (t.captainedPage?.crossLinkLabel ?? t.breadcrumbs.categoryLicenseFree)
                      : requiresLicense
                        ? t.breadcrumbs.categoryLicensed
                        : t.breadcrumbs.categoryLicenseFree}
                    <ChevronRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* FAQ Section: items come from shared/boatFaqBuilder, derived from admin data.
          Born folded; answers stay in the DOM. */}
        <FaqSheet
          pad="md"
          idPrefix="boat-faq"
          tone="background"
          next="footer"
          title={boatFaqTitle || undefined}
          items={boatFaqItems}
        />
      </main>
      <Footer />

      {/* Sticky CTA for mobile — always mounted, visibility via CSS to avoid CLS */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-40 md:hidden pb-safe transition-all duration-300 ${showStickyCTA && !isBookingModalOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-full pointer-events-none"}`}
        aria-hidden={!showStickyCTA || isBookingModalOpen}
      >
        <div className="px-3 py-2 bg-background border-t border-border shadow-lg">
          {!boatIncludesFuel(boatId, requiresLicense) && (
            <p className="text-[length:calc(11px_-_var(--fs-cut))] text-muted-foreground text-center mb-1.5">
              {t.boatDetail.fuelNotIncludedNote}
            </p>
          )}
          <div className="flex gap-2">
            <button
              onClick={() => handleReservation()}
              tabIndex={showStickyCTA && !isBookingModalOpen ? 0 : -1}
              className="flex-1 min-h-12 bg-cta text-cta-foreground py-3 px-4 font-semibold rounded-lg flex items-center justify-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2"
            >
              <Calendar className="w-4 h-4" />
              <span>
                {t.hero.bookNow}
                {dynamicLowest.price > 0 &&
                  (dynamicLowest.isForDate
                    ? ` · ${dynamicLowest.price}€`
                    : ` · ${t.boats.from} ${dynamicLowest.price}€`)}
              </span>
            </button>
            <a
              href={`https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(t.boatDetail.whatsappPrefill.replace("{boatName}", boatName))}`}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={showStickyCTA && !isBookingModalOpen ? 0 : -1}
              aria-label="WhatsApp"
              className="flex-none min-h-12 min-w-12 border border-border bg-background text-foreground px-3 rounded-lg flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2"
            >
              <SiWhatsapp className="w-5 h-5 text-whatsapp" />
            </a>
          </div>
        </div>
      </div>

      {/* The floating desktop pricing card that used to live here (fixed, right-6,
          top-24) was removed on 2026-07-26 by the owner: it overlapped the page
          content. The mobile sticky CTA bar above stays. */}

      {/* Lightbox for gallery images */}
      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent className="max-w-4xl w-[95vw] p-0 gap-0 bg-foreground/95 border-none [&>button]:hidden">
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-2 right-2 z-10 text-white hover:bg-white/20 transition-colors"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close lightbox"
            >
              <X className="w-5 h-5" />
            </Button>
            <div className="flex items-center justify-center min-h-[50vh] max-h-[85vh]">
              <img
                src={getBoatImage(displayImages[currentImageIndex])}
                alt={getBoatAltText(boatName, currentImageIndex)}
                decoding="async"
                className="max-w-full max-h-[85vh] object-contain"
              />
            </div>
            {displayImages.length > 1 && (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-2 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 transition-colors"
                  onClick={prevImage}
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-8 h-8" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-white hover:bg-white/20 transition-colors"
                  onClick={nextImage}
                  aria-label="Next image"
                >
                  <ChevronRight className="w-8 h-8" />
                </Button>
              </>
            )}
            <div className="p-3 text-white/60 text-sm text-center">
              {currentImageIndex + 1} / {displayImages.length}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
