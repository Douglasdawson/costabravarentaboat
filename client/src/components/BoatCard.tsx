import React, { lazy, memo, Suspense, useCallback, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import { Anchor, ArrowRight, Star, ThumbsUp } from "lucide-react";
import { useTranslations } from "@/lib/translations";
import { useLanguage } from "@/hooks/use-language";
import { isCaptainedBoat } from "@shared/boatData";
import { trackEvent } from "@/utils/analytics";
import { PILL_ARROW, PILL_CTA } from "@/components/page/cta";
import { cn } from "@/lib/utils";

// The quick view (Radix dialog + motion layout animation) is its own chunk; it is preloaded on hover/focus.
const loadQuickView = () => import("./BoatQuickView");
const BoatQuickView = lazy(loadQuickView);

interface BoatCardProps {
  id: string;
  name: string;
  image: string;
  imageSrcSet?: string;
  imageTablet?: string;
  imageMobile?: string;
  imageAlt: string;
  capacity: number;
  requiresLicense: boolean;
  description: string;
  basePrice: number;
  features: string[];
  available: boolean;
  enginePower?: string;
  isPopular?: boolean;
  isRecommended?: boolean;
  /** Jet ski product: slot-based request modal, links to dedicated landing. */
  isJetSki?: boolean;
  /** Dedicated landing page href for jet ski products (image links here). */
  jetskiHref?: string;
  onBooking: (boatId: string) => void;
  onDetails: (boatId: string) => void;
}

/** Wide on purpose: the photos are 4:3 and a taller crop cuts the boats in half. */
const PHOTO = "relative w-full aspect-[3/2] bajo:aspect-[5/2] overflow-hidden rounded-[16px]";

/** Memoized boat image with picture element and error fallback */
const BoatCardImage = memo(function BoatCardImage({
  image,
  imageSrcSet,
  imageTablet,
  imageMobile,
  imageAlt,
  imageError,
  onImageError,
}: {
  image: string;
  imageSrcSet?: string;
  imageTablet?: string;
  imageMobile?: string;
  imageAlt: string;
  imageError: boolean;
  onImageError: () => void;
}) {
  if (imageError) {
    return (
      <div className={cn(PHOTO, "flex items-center justify-center bg-background")}>
        <Anchor className="w-12 h-12 text-muted-foreground/50" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div data-card-photo className={cn(PHOTO, "boat-image-reveal")}>
      <picture>
        {imageMobile && (
          <source media="(max-width: 767px)" srcSet={imageMobile} type="image/webp" />
        )}
        {imageTablet && (
          <source media="(max-width: 1024px)" srcSet={imageTablet} type="image/webp" />
        )}
        <img
          src={image}
          srcSet={imageSrcSet || undefined}
          sizes="(max-width: 639px) 88vw, (max-width: 1023px) 50vw, 340px"
          alt={imageAlt}
          className="w-full h-full object-cover object-[50%_60%] transition-[scale] duration-300 group-hover:[scale:1.03]"
          loading="lazy"
          decoding="async"
          width={400}
          height={300}
          onError={onImageError}
        />
      </picture>
    </div>
  );
});

/** Price block: total is the headline (what you pay), per-person is the second line. */
export const BoatCardPricing = memo(function BoatCardPricing({
  basePrice,
  capacity,
  perPersonLabel,
  fromLabel,
  hidePerPerson,
}: {
  basePrice: number;
  capacity: number;
  perPersonLabel: string;
  fromLabel: string;
  hidePerPerson?: boolean;
}) {
  return (
    <div className="min-w-0">
      <div className="text-xs text-muted-foreground leading-none mb-1">{fromLabel}</div>
      <div className="font-heading font-semibold text-2xl leading-none tracking-tight text-foreground tabular-nums">
        {basePrice}&euro;
      </div>
      {!hidePerPerson && (
        <div className="mt-1.5 text-xs text-muted-foreground tabular-nums">
          <span className="font-medium text-foreground/80">
            {Math.ceil(basePrice / capacity)}&euro;
          </span>{" "}
          / {perPersonLabel}
        </div>
      )}
    </div>
  );
});

function BoatCard({
  id,
  name,
  image,
  imageSrcSet,
  imageTablet,
  imageMobile,
  imageAlt,
  capacity,
  requiresLicense,
  description,
  basePrice,
  features,
  available,
  enginePower,
  isPopular,
  isRecommended,
  isJetSki,
  jetskiHref,
  onBooking,
  onDetails,
}: BoatCardProps) {
  const t = useTranslations();
  const { localizedPath } = useLanguage();
  const [imageError, setImageError] = useState(false);
  const [quickOpen, setQuickOpen] = useState(false);
  const [quickMounted, setQuickMounted] = useState(false);
  // Radix only restores focus to a <Trigger>; here the opener is a plain link, so remember it.
  const quickTrigger = useRef<HTMLElement | null>(null);
  const handleDetails = useCallback(() => {
    onDetails(id);
    setTimeout(() => window.scrollTo(0, 0), 50);
  }, [onDetails, id]);

  const handleImageError = useCallback(() => setImageError(true), []);

  const handleBooking = useCallback(() => onBooking(id), [onBooking, id]);

  const handleDetailsClick = useCallback(
    (e: React.MouseEvent) => {
      // Modified / non-primary clicks keep the browser default (new tab on the full boat page).
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      if (isJetSki) {
        handleDetails();
        return;
      }
      quickTrigger.current = e.currentTarget as HTMLElement;
      setQuickMounted(true);
      setQuickOpen(true);
      trackEvent("boat_quickview_open", { boat_id: id });
    },
    [handleDetails, isJetSki, id]
  );
  const preloadQuickView = useCallback(() => {
    if (!isJetSki) void loadQuickView();
  }, [isJetSki]);

  const licenseLabel = isCaptainedBoat(id)
    ? (t.nav.captained ?? t.boats.withoutLicense)
    : requiresLicense
      ? t.boats.navigationLicenseName
      : t.boats.withoutLicense;
  const detailsHref = isJetSki ? jetskiHref || "#" : localizedPath("boatDetail", id);

  const quickView = quickMounted && !isJetSki && (
    <Suspense fallback={null}>
      <BoatQuickView
        open={quickOpen}
        onOpenChange={setQuickOpen}
        id={id}
        name={name}
        image={image}
        imageSrcSet={imageSrcSet}
        imageAlt={imageAlt}
        capacity={capacity}
        requiresLicense={requiresLicense}
        licenseLabel={licenseLabel}
        description={description}
        basePrice={basePrice}
        features={features}
        enginePower={enginePower}
        detailsHref={detailsHref}
        returnFocusRef={quickTrigger}
        onBooking={onBooking}
        onDetails={onDetails}
      />
    </Suspense>
  );

  // One card for every size: whole boat in the photo, facts under it, and price and button always in sight (never on hover).
  return (
    <Card
      data-boat-card
      className={cn(
        "flex h-full flex-col rounded-[24px] border-0 bg-muted p-[8px] text-left",
        isRecommended && "ring-2 ring-cta"
      )}
    >
      <a
        href={detailsHref}
        onClick={handleDetailsClick}
        onPointerEnter={preloadQuickView}
        onFocus={preloadQuickView}
        className="group relative block cursor-pointer rounded-[16px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta"
        data-testid={`image-${id}`}
        aria-label={isJetSki ? name : `${t.a11y.viewBoatDetails} ${name}`}
      >
        <BoatCardImage
          image={image}
          imageSrcSet={imageSrcSet}
          imageTablet={imageTablet}
          imageMobile={imageMobile}
          imageAlt={imageAlt}
          imageError={imageError}
          onImageError={handleImageError}
        />
        {!isJetSki && (isRecommended || isPopular) && (
          <span
            className={cn(
              "absolute right-3 top-3 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold",
              isRecommended
                ? "bg-cta text-primary-foreground dark:text-background"
                : "bg-popular text-popular-foreground"
            )}
          >
            {isRecommended ? (
              <ThumbsUp className="h-3 w-3" aria-hidden="true" />
            ) : (
              <Star className="h-3 w-3 fill-popular-foreground" aria-hidden="true" />
            )}
            {isRecommended ? t.recommendation?.recommendedForYou : t.boats.mostPopular}
          </span>
        )}
      </a>

      <div className="flex grow flex-col px-[10px] pb-[10px] pt-4 bajo:pt-3">
        <h3 className="text-balance font-heading text-[21px] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground xl:text-[23px]">
          {name}
        </h3>
        <p className="mt-2 text-sm leading-snug text-foreground">
          {!isJetSki && <span className="block">{licenseLabel}</span>}
          <span className="block">
            {capacity} {t.boats.people}
            {enginePower ? ` · ${enginePower}` : ""}
          </span>
        </p>
        {description && (
          <p className="mt-2 text-pretty text-sm leading-snug text-muted-foreground bajo:hidden">
            {description}
          </p>
        )}

        <div className="mt-auto flex flex-wrap items-end justify-between gap-x-3 pt-4 bajo:pt-2">
          <p className="whitespace-nowrap text-sm text-muted-foreground">
            {isJetSki ? t.jetski?.fromLabel || t.boats.from : t.boats.from}{" "}
            <span className="font-heading text-[28px] font-semibold leading-none tracking-[-0.02em] tabular-nums text-foreground">
              {basePrice}&euro;
            </span>
          </p>
          <a
            href={detailsHref}
            onClick={handleDetailsClick}
            onPointerEnter={preloadQuickView}
            aria-label={`${t.boats.viewDetails}: ${name}`}
            className="-my-2 inline-flex min-h-[44px] items-center whitespace-nowrap text-sm font-medium text-foreground underline underline-offset-4 hover:decoration-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cta"
          >
            {t.boats.viewDetails}
          </a>
        </div>
        {/* "Book", not t.boats.book ("See price" in seven languages): the price is right above. */}
        <button
          type="button"
          onClick={handleBooking}
          className={cn(PILL_CTA, "mt-3 h-[52px] pl-[20px] pr-[16px] text-[16px] bajo:mt-2 bajo:h-[44px]")}
          data-testid={`button-book-${id}`}
        >
          {isJetSki ? t.jetski?.requestCta || t.boats.book : t.availability.book}
          <ArrowRight className={cn("h-[20px] w-[20px] shrink-0", PILL_ARROW)} aria-hidden="true" />
        </button>
      </div>

      {quickView}
    </Card>
  );
}

export default memo(BoatCard);
