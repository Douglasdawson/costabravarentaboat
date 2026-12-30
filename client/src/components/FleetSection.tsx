import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useVirtualizer } from "@tanstack/react-virtual";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import BoatCard from "./BoatCard";
import { Skeleton } from "@/components/ui/skeleton";
import {
  GalleryDots,
  PHONE_ITEM,
  PHONE_SCROLLER,
  usePhoneGallery,
} from "@/components/ui/phone-gallery";
import { Card } from "@/components/ui/card";
import { PILL_ARROW } from "@/components/page/cta";
import { openWhatsApp } from "@/utils/whatsapp";
import { useLocation } from "wouter";
import { getBoatImage, getBoatImageSrcSet } from "@/utils/boatImages";
import { useTranslations } from "@/lib/translations";
import { useLanguage } from "@/hooks/use-language";
import { eraCopy } from "@shared/constants";
import { isCaptainedBoat, isPubliclyListed } from "@shared/boatData";
import type { Boat } from "@shared/schema";
import { SiWhatsapp } from "@/components/icons/BrandIcons";
import { Anchor, ArrowRight, ChevronDown, Phone } from "lucide-react";
import { useBookingModal } from "@/hooks/bookingModalContext";
import { trackViewItemList, trackBoatClickedFromFleet, trackPhoneClick } from "@/utils/analytics";
import { getMinActivePrice } from "@shared/pricing";
import {
  isJetSkiProduct,
  getJetSkiProduct,
  getJetSkiPageKey,
  type JetSkiProduct,
} from "@shared/jetskiProducts";
import type { PageKey } from "@shared/i18n-routes";
import JetSkiRequestModal from "./JetSkiRequestModal";
import { translateBoatText } from "@shared/boatTextTranslations";

/** Skeleton that mirrors BoatCard: photo, facts, price and button */
function BoatCardSkeleton() {
  return (
    <Card className="rounded-[24px] border-0 bg-muted p-[8px]">
      <Skeleton className="aspect-[3/2] w-full rounded-[16px]" />
      <div className="space-y-3 px-[10px] pb-[10px] pt-4">
        <Skeleton className="h-6 w-2/3" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-7 w-1/3" />
        <Skeleton className="h-[52px] w-full rounded-full" />
      </div>
    </Card>
  );
}

/**
 * Determine current season from today's date (Spain timezone).
 * Returns null if outside operational season (Nov-March).
 */
function getCurrentSeason(): "BAJA" | "MEDIA" | "ALTA" | null {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Madrid",
    month: "numeric",
  }).formatToParts(now);
  const month = parseInt(parts.find(p => p.type === "month")?.value || "0");

  if (month === 7) return "MEDIA";
  if (month === 8) return "ALTA";
  if ((month >= 4 && month <= 6) || (month >= 9 && month <= 10)) return "BAJA";
  return null;
}

/** The trip with skipper is on the Pacific Craft: same boat, at anchor, so the row does not show one photo twice. */
const CAPTAINED_PHOTO =
  "/images/boats/pacific-craft/alquiler-barco-pacific-craft-625-rent-a-boat-costa-brava-blanes-cala-costa-brava.webp";

/** Estimated height of a single boat card row (px). Used by the virtualizer. */
const BOAT_ROW_HEIGHT = 520;

/** Threshold: only virtualize when more than this many boats */
const VIRTUALIZATION_THRESHOLD = 12;

/** Number of columns per breakpoint — must match the Tailwind grid classes */
function useGridColumns(): number {
  const [cols, setCols] = useState(1);
  useEffect(() => {
    function update() {
      const w = window.innerWidth;
      if (w >= 1536)
        setCols(4); // 2xl
      else if (w >= 1280)
        setCols(3); // xl
      else if (w >= 640)
        setCols(2); // sm
      else setCols(1);
    }
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  return cols;
}

interface VirtualizedBoatGridProps {
  boats: Array<{
    id: string;
    name: string;
    image: string;
    imageSrcSet: string;
    imageTablet?: string;
    imageMobile?: string;
    imageAlt: string;
    capacity: number;
    requiresLicense: boolean;
    description: string;
    basePrice: number;
    features: string[];
    available: boolean;
    enginePower: string;
    isJetSki: boolean;
    jetskiHref?: string;
  }>;
  popularBoatId: string;
  onBooking: (boatId: string) => void;
  onDetails: (boatId: string) => void;
}

/**
 * Virtualized boat grid — only rendered when >12 boats.
 * Uses @tanstack/react-virtual to render only visible rows,
 * keeping the same responsive column layout as the normal grid.
 */
const VirtualizedBoatGrid = React.memo(function VirtualizedBoatGrid({
  boats,
  popularBoatId,
  onBooking,
  onDetails,
}: VirtualizedBoatGridProps) {
  const parentRef = useRef<HTMLDivElement>(null);
  const columns = useGridColumns();

  // Split boats into rows based on column count
  const rows = useMemo(() => {
    const result: Array<typeof boats> = [];
    for (let i = 0; i < boats.length; i += columns) {
      result.push(boats.slice(i, i + columns));
    }
    return result;
  }, [boats, columns]);

  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => BOAT_ROW_HEIGHT,
    overscan: 2,
  });

  return (
    <div
      ref={parentRef}
      className="mb-10 sm:mb-14 lg:mb-16 overflow-y-auto"
      style={{ maxHeight: "80vh" }}
    >
      <div className="relative w-full" style={{ height: `${virtualizer.getTotalSize()}px` }}>
        {virtualizer.getVirtualItems().map(virtualRow => (
          <div
            key={virtualRow.key}
            className="absolute left-0 w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
            style={{
              top: `${virtualRow.start}px`,
              height: `${virtualRow.size}px`,
            }}
          >
            {rows[virtualRow.index].map(boat => (
              <div key={boat.id}>
                <BoatCard
                  {...boat}
                  isPopular={boat.id === popularBoatId}
                  onBooking={onBooking}
                  onDetails={onDetails}
                />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
});

interface FleetSectionProps {
  /** The home shows boats only: jet ski / eFoil have their own ActivitiesSection. */
  excludeActivities?: boolean;
}

function FleetSection({ excludeActivities = false }: FleetSectionProps) {
  const t = useTranslations();
  const { language, localizedPath } = useLanguage();
  const [, setLocation] = useLocation();
  const { openBookingModal } = useBookingModal();
  const { ref: revealRef, isVisible } = useScrollReveal();
  const [jetskiProduct, setJetskiProduct] = useState<JetSkiProduct | null>(null);
  const [licenseFilter, setLicenseFilter] = useState<"all" | "no" | "yes">("all");
  // Listen for license filter events from LicenseComparisonSection
  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent).detail;
      if (detail?.license) {
        setLicenseFilter(detail.license === "no" ? "no" : "yes");
      }
    };
    window.addEventListener("fleet-filter", handler);
    return () => window.removeEventListener("fleet-filter", handler);
  }, []);

  // Fetch boats from API
  const { data: boatsData, isLoading } = useQuery<Boat[]>({
    queryKey: ["/api/boats"],
  });

  // GA4 ecommerce view_item_list tracking
  useEffect(() => {
    if (boatsData && boatsData.length > 0) {
      trackViewItemList(
        "fleet",
        "Fleet Section",
        boatsData
          .filter(b => isPubliclyListed(b) && !(excludeActivities && isJetSkiProduct(b.id)))
          .map(boat => {
            const pricing = boat.pricing as Record<
              string,
              { prices: Record<string, number> }
            > | null;
            const price = getMinActivePrice(pricing?.BAJA?.prices) ?? 75;
            return {
              id: boat.id,
              name: boat.name,
              price,
              specifications: boat.specifications,
              requiresLicense: boat.requiresLicense,
            };
          })
      );
    }
  }, [boatsData, excludeActivities]);

  const currentSeason = useMemo(() => getCurrentSeason(), []);

  const popularBoatId = "solar-450";

  // Transform API data to BoatCard format — memoized to avoid recalculation on every render
  const boats = useMemo(
    () =>
      (boatsData || [])
        .filter(boat => isPubliclyListed(boat) && !(excludeActivities && isJetSkiProduct(boat.id)))
        .sort((a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999))
        .map(boat => {
          // Current season base price (minimum duration price), fallback to BAJA.
          // Skip 0/null entries so admin-disabled durations don't anchor the price.
          const season = currentSeason || "BAJA";
          const basePrice = getMinActivePrice(boat.pricing?.[season]?.prices) ?? 0;

          // Extract engine power from specifications
          const enginePower = boat.specifications?.engine || "";

          // Jet ski cards use the canonical image from shared/jetskiProducts.ts
          // (single source of truth) instead of the DB-seeded path, so the fleet
          // card always matches the hub and landing imagery without re-seeding.
          const jsk = getJetSkiProduct(boat.id);

          return {
            id: boat.id,
            name: translateBoatText(boat.name, language),
            image: jsk
              ? getBoatImage(jsk.image)
              : boat.imageGallery?.[0]?.trim()
                ? getBoatImage(boat.imageGallery[0].trim())
                : isCaptainedBoat(boat.id)
                  ? CAPTAINED_PHOTO
                  : boat.imageUrl
                    ? getBoatImage(boat.imageUrl)
                    : "/placeholder-boat.jpg",
            imageSrcSet:
              jsk || boat.imageGallery?.[0]?.trim() || isCaptainedBoat(boat.id)
                ? ""
                : boat.imageUrl
                  ? getBoatImageSrcSet(boat.imageUrl)
                  : "",
            imageTablet: jsk
              ? undefined
              : boat.imageGalleryTablet?.[0]?.trim()
                ? getBoatImage(boat.imageGalleryTablet[0].trim())
                : boat.imageGallery?.[0]?.trim()
                  ? getBoatImage(boat.imageGallery[0].trim())
                  : undefined,
            imageMobile: jsk
              ? undefined
              : boat.imageGalleryMobile?.[0]?.trim()
                ? getBoatImage(boat.imageGalleryMobile[0].trim())
                : boat.imageGallery?.[0]?.trim()
                  ? getBoatImage(boat.imageGallery[0].trim())
                  : undefined,
            imageAlt:
              (boat.requiresLicense
                ? t.boats.imageAltWithLicense
                : eraCopy(
                    t.boats.imageAltNoLicense,
                    t.boats.imageAltNoLicensePostEra ?? t.boats.imageAltNoLicense
                  )
              )
                ?.replace("{name}", translateBoatText(boat.name, language))
                .replace("{capacity}", String(boat.capacity))
                .replace("{price}", String(basePrice)) ||
              `${translateBoatText(boat.name, language)} - ${boat.capacity} pax - Blanes, Costa Brava`,
            capacity: boat.capacity,
            requiresLicense: boat.requiresLicense,
            description: (() => {
              const teaser = t.boatTeasers?.[boat.id];
              if (teaser) return teaser;
              const desc = t.boatDescriptions?.[boat.id] || boat.description || "";
              if (desc.length <= 150) return desc;
              const cut = desc.slice(0, 150);
              return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:\u2014(\s-]+$/, "") + "\u2026";
            })(),
            basePrice,
            features: boat.equipment || [],
            available: true,
            enginePower: enginePower,
            isJetSki: isJetSkiProduct(boat.id),
            jetskiHref: isJetSkiProduct(boat.id)
              ? localizedPath(getJetSkiPageKey(boat.id) as PageKey)
              : undefined,
          };
        }),
    [boatsData, currentSeason, t, language, excludeActivities]
  );

  // From 2026-10-01 there are no self-drive licence-free boats left, so the
  // licence filter would only ever show one option: hide it instead.
  const showLicenseFilter = boats.some(
    b => !b.requiresLicense && !b.isJetSki && !isCaptainedBoat(b.id)
  );

  // Filter by license
  const sortedBoats = useMemo(() => {
    let filtered = boats;

    // Apply license filter
    if (!showLicenseFilter) {
      // no-op: filter hidden
    } else if (licenseFilter === "no") {
      filtered = filtered.filter(b => !b.requiresLicense);
    } else if (licenseFilter === "yes") {
      filtered = filtered.filter(b => b.requiresLicense);
    }

    return filtered;
  }, [boats, licenseFilter, showLicenseFilter]);

  // Phones show the fleet as a swipeable tile row that advances every 3 s until touched; a filter change starts it from the first tile.
  const gallery = usePhoneGallery(sortedBoats.length, 3000);
  const resetGallery = gallery.reset;
  useEffect(() => resetGallery(), [licenseFilter, resetGallery]);

  const handleBooking = useCallback(
    (boatId: string) => {
      trackBoatClickedFromFleet(boatId, "book");
      // Jet ski products use the lightweight slot-request modal, not the
      // per-hour booking wizard (they're not in the pricing engine).
      const jetski = getJetSkiProduct(boatId);
      if (jetski) {
        setJetskiProduct(jetski);
        return;
      }
      openBookingModal(boatId);
    },
    [openBookingModal]
  );

  const handleDetails = useCallback(
    (boatId: string) => {
      trackBoatClickedFromFleet(boatId, "details");
      const jetskiPageKey = getJetSkiPageKey(boatId);
      if (jetskiPageKey) {
        setLocation(localizedPath(jetskiPageKey as PageKey));
        window.scrollTo(0, 0);
        return;
      }
      setLocation(localizedPath("boatDetail", boatId));
      window.scrollTo(0, 0);
    },
    [setLocation, localizedPath]
  );

  return (
    <section
      ref={revealRef}
      className={`pt-8 sm:pt-12 lg:pt-14 ${excludeActivities ? "pb-8 sm:pb-10 lg:pb-12" : "pb-16 sm:pb-24 lg:pb-32"} bg-background transition-[opacity,filter] duration-500 ${isVisible ? "opacity-100 blur-none" : "opacity-0 blur-[2px]"}`}
      id="fleet"
    >
      <div className="mx-auto max-w-[1424px] px-4">
        <div className="text-center mb-6 sm:mb-8 lg:mb-10">
          <h2 className="font-heading text-h2 font-semibold text-foreground tracking-tight mb-2 sm:mb-3 lg:mb-4 px-1 sm:px-2 text-balance">
            {t.fleet.title}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground font-normal mt-3 max-w-xl sm:max-w-2xl lg:max-w-4xl mx-auto px-1 sm:px-4 text-pretty">
            {t.fleet.subtitle}
          </p>
        </div>

        {/* Filters — native selects on mobile, pill buttons on desktop */}

        {/* Mobile + Tablet: native OS selects */}
        <div
          /* El sangrado negativo DEBE igualar el padding del contenedor padre
             (`container px-4`): si dejan de coincidir se pasa por lado
             y la home arrastraba 4px en horizontal en todos los
             moviles; no se veia porque body lleva overflow-x:hidden y lo recorta. */
          className="flex lg:hidden items-center justify-center gap-3 mb-6 sticky z-30 bg-background/95 backdrop-blur-sm py-2 -mx-4 px-4 md:static md:bg-transparent md:backdrop-blur-none md:py-0 md:mx-0 md:px-0"
          style={{ top: "calc(var(--nav-height) + 8px)" }}
        >
          {showLicenseFilter && (
            <div className="relative flex-1 min-w-0 md:flex-none">
              <Anchor className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
              <label htmlFor="fleet-license-filter" className="sr-only">
                {t.recommendation?.withoutLicense || "License filter"}
              </label>
              <select
                id="fleet-license-filter"
                value={licenseFilter}
                onChange={e => setLicenseFilter(e.target.value as "all" | "no" | "yes")}
                className="appearance-none w-full md:w-auto bg-muted text-foreground text-sm font-medium rounded-xl pl-9 pr-8 py-2.5 min-h-11 border border-border focus:ring-2 focus:ring-primary focus:outline-none"
              >
                <option value="all">{t.recommendation?.all}</option>
                <option value="no">{t.recommendation?.withoutLicense}</option>
                <option value="yes">{t.recommendation?.withLicense}</option>
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            </div>
          )}
        </div>

        {/* Desktop: pill buttons */}
        <div className="hidden lg:flex flex-row items-center justify-center gap-6 mb-8">
          {/* License filter */}
          {showLicenseFilter && (
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-sm text-muted-foreground font-medium">
                <Anchor className="w-4 h-4" />
                {t.recommendation?.licenseFilter}
              </span>
              <div className="flex gap-1.5">
                {[
                  { value: "all" as const, label: t.recommendation?.all },
                  { value: "no" as const, label: t.recommendation?.withoutLicense },
                  { value: "yes" as const, label: t.recommendation?.withLicense },
                ].map(opt => (
                  <button
                    key={opt.value}
                    onClick={() => setLicenseFilter(opt.value)}
                    className={`px-4 py-2.5 rounded-full text-sm font-medium transition-colors ${
                      licenseFilter === opt.value
                        ? "bg-foreground text-primary-foreground dark:bg-cta dark:text-background"
                        : "bg-muted text-muted-foreground hover:bg-muted-foreground/10"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {isLoading ? (
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${sortedBoats.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"} gap-4 mb-10 sm:mb-4 ${PHONE_SCROLLER}`}
          >
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className={PHONE_ITEM}>
                <BoatCardSkeleton />
              </div>
            ))}
          </div>
        ) : sortedBoats.length > VIRTUALIZATION_THRESHOLD ? (
          <VirtualizedBoatGrid
            boats={sortedBoats}
            popularBoatId={popularBoatId}
            onBooking={handleBooking}
            onDetails={handleDetails}
          />
        ) : (
          <div
            className={`grid grid-cols-1 sm:grid-cols-2 ${sortedBoats.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-4"} gap-4 mb-3 sm:mb-4 ${PHONE_SCROLLER}`}
            ref={gallery.ref}
            onScroll={gallery.onScroll}
          >
            {sortedBoats.map(boat => (
              <div key={boat.id} className="max-sm:w-[88%] max-sm:shrink-0 max-sm:snap-start">
                <BoatCard
                  {...boat}
                  isPopular={boat.id === popularBoatId}
                  onBooking={handleBooking}
                  onDetails={handleDetails}
                />
              </div>
            ))}
          </div>
        )}
        {sortedBoats.length <= VIRTUALIZATION_THRESHOLD && (
          <div className="mb-10 sm:mb-0">
            <GalleryDots
              labels={sortedBoats.map(b => b.name)}
              active={gallery.active}
              onSelect={gallery.goTo}
              progressMs={gallery.progressMs}
              onAdvance={gallery.advance}
            />
          </div>
        )}
        {sortedBoats.length === 0 && !isLoading && (
          <div className="text-center py-12" role="status" aria-live="polite">
            <p className="text-muted-foreground mb-4">{t.boats.notAvailable}</p>
            <button
              onClick={() => {
                setLicenseFilter("all");
              }}
              className="px-4 py-2 rounded-[calc(14.67px*var(--rs,1))] border border-border text-foreground text-sm font-medium hover:bg-muted transition-colors"
            >
              {t.recommendation?.all || "All"}
            </button>
          </div>
        )}

        {/* Help CTA: headline = text up to the first "?", subtitle = the rest (one i18n string, all locales). */}
        {(() => {
          const q = t.fleet.helpText.indexOf("?");
          const headline = q > -1 ? t.fleet.helpText.slice(0, q + 1) : t.fleet.helpText;
          const sub = q > -1 ? t.fleet.helpText.slice(q + 1).trim() : "";
          const btn =
            "group flex h-[56px] w-full items-center gap-3 whitespace-nowrap rounded-full pl-[20px] pr-[18px] text-[16px] font-medium transition-transform duration-200 motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current sm:w-auto";
          return (
            <div className="rounded-[24px] bg-cta p-6 sm:p-8 lg:px-10 lg:py-9 text-primary-foreground dark:text-background flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <h3 className="font-heading text-2xl sm:text-3xl font-semibold tracking-tight text-balance">
                  {headline}
                </h3>
                {sub && (
                  <p className="mt-2 text-base opacity-80 text-pretty dark:opacity-100">{sub}</p>
                )}
              </div>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
                <button
                  className={`${btn} bg-white text-[hsl(215_45%_20%)] shadow-hundida`}
                  onClick={() => openWhatsApp(t.fleet.whatsappHelpPrefill)}
                  data-testid="button-whatsapp-help"
                  aria-label={t.a11y.checkWhatsApp}
                >
                  <SiWhatsapp className="w-5 h-5" aria-hidden="true" />
                  {t.contact.whatsapp}
                  <ArrowRight
                    className={`ml-auto h-[20px] w-[20px] shrink-0 sm:ml-3 ${PILL_ARROW}`}
                    aria-hidden="true"
                  />
                </button>
                <button
                  className={`${btn} border border-current`}
                  data-testid="button-call-help"
                  aria-label={`${t.a11y.callPhone} +34 611 500 372`}
                  onClick={() => {
                    trackPhoneClick();
                    window.open("tel:+34611500372", "_self");
                  }}
                >
                  <Phone className="w-5 h-5" aria-hidden="true" />
                  {t.fleet.callButton}
                </button>
              </div>
            </div>
          );
        })()}
      </div>

      <JetSkiRequestModal product={jetskiProduct} onClose={() => setJetskiProduct(null)} />
    </section>
  );
}

export default React.memo(FleetSection);
