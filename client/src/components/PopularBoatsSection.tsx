import { useQuery } from "@tanstack/react-query";
import { useLanguage } from "@/hooks/use-language";
import { useTranslations } from "@/lib/translations";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import {
  BOAT_DATA,
  boatDataRequiresLicense,
  isCaptainedBoat,
  isPubliclyListed,
} from "@shared/boatData";
import { isCatalogBoatPubliclyListed } from "@shared/publicFleet";
import { getBoatImage } from "@/utils/boatImages";
import type { Boat } from "@shared/schema";
import { translateBoatText } from "@shared/boatTextTranslations";

interface PopularBoatsSectionProps {
  /** Section title (already localized by caller). */
  title: string;
  /** Optional intro paragraph (already localized). */
  description?: string;
  /** Boat IDs to render, in display order. Unknown IDs are silently skipped. */
  boatIds: string[];
  /** Resolves the badge label for each boat (e.g. "Sin licencia" / "Con LNB"). */
  badgeLabel?: (boatId: string) => string;
  /** Optional CTA suffix used on each card. Defaults to the localized "Ver detalles →". */
  ctaLabel?: string;
  /** Section background class. Defaults to "bg-muted". */
  bgClass?: string;
}

/**
 * Reusable section listing popular/relevant boats with internal links to their
 * detail pages. Exists primarily as an SEO crosslinking helper: each card uses
 * the boat name as anchor text on a link to /barco/{id}, so location landings
 * pass signal to boat detail pages without duplicating layout code.
 */
function RevealSection({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { ref, isVisible } = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform,filter] duration-700 ${
        isVisible ? "opacity-100 translate-y-0 blur-none" : "opacity-0 translate-y-6 blur-[2px]"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function PopularBoatsSection({
  title,
  description,
  boatIds,
  badgeLabel,
  ctaLabel,
  bgClass = "bg-muted",
}: PopularBoatsSectionProps) {
  const { language, localizedPath } = useLanguage();
  const t = useTranslations();
  // Localized defaults so a non-Spanish visitor never sees Spanish badges/CTA
  // mixed into an otherwise translated page. Callers can still override.
  const effectiveCtaLabel = ctaLabel ?? `${t.boats.viewDetails} →`;

  // Live fleet: never recommend a boat the owner deactivated in the CRM.
  // While loading (or if the API fails) fall back to the static catalog so
  // SSR/first paint still shows cards.
  const { data: liveBoats } = useQuery<Boat[]>({ queryKey: ["/api/boats"] });
  // RD 1188/2025: licence-free boats leave public surfaces on 2026-10-01.
  const isLive = (boatId: string) =>
    isCatalogBoatPubliclyListed(BOAT_DATA[boatId]) &&
    (!liveBoats || liveBoats.some(b => b.id === boatId && isPubliclyListed(b)));

  return (
    <RevealSection className={`py-12 sm:py-20 ${bgClass}`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="mb-6 text-h2 font-heading font-semibold tracking-tight text-foreground text-balance">
          {title}
        </h2>
        {description && <p className="text-muted-foreground leading-relaxed mb-6">{description}</p>}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {boatIds
            .map(boatId => ({ boatId, boat: BOAT_DATA[boatId] }))
            .filter(({ boatId, boat }) => !!boat && isLive(boatId))
            .map(({ boatId, boat }) => {
              const lowestPrice = Math.min(...Object.values(boat.pricing.BAJA.prices));
              const isNoLicense = !boatDataRequiresLicense(boat);
              // The captained excursion needs no licence but is not a licence-free rental: badge it as such.
              const defaultLabel = isCaptainedBoat(boatId)
                ? (t.popularBoatsSection?.badges?.captain ?? t.booking.withLicense)
                : isNoLicense
                  ? t.booking.withoutLicense
                  : t.booking.withLicense;
              const label = badgeLabel ? badgeLabel(boatId) : defaultLabel;
              return (
                <a
                  key={boat.id}
                  href={localizedPath("boatDetail", boat.id)}
                  className="flex items-center gap-4 overflow-hidden rounded-[20px] bg-panel p-3 transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta sm:block sm:p-0 [@media(hover:hover)]:hover:ring-1 [@media(hover:hover)]:hover:ring-foreground/25"
                  data-testid={`link-popular-boat-${boat.id}`}
                >
                  <img
                    src={getBoatImage(boat.image)}
                    alt={translateBoatText(boat.name, language)}
                    className="aspect-[4/3] w-28 shrink-0 rounded-[calc(1rem*var(--rs,1)_-_13px)] object-cover sm:aspect-[3/2] sm:w-full sm:rounded-none"
                    loading="lazy"
                    width={600}
                    height={400}
                  />
                  <div className="min-w-0 sm:p-4">
                    <h3 className="font-heading text-lg font-semibold leading-snug">
                      {translateBoatText(boat.name, language)}
                    </h3>
                    <p className="mt-0.5 hidden text-sm text-muted-foreground line-clamp-2 sm:mb-3 sm:block">
                      {boat.subtitle}
                    </p>
                    <p className="mt-1 text-sm text-muted-foreground sm:mt-0">
                      {label} · {t.boats.from} {lowestPrice} €
                    </p>
                    <span className="mt-1 hidden text-sm font-semibold text-primary dark:text-chart-1 sm:mt-2 sm:inline-block">
                      {effectiveCtaLabel}
                    </span>
                  </div>
                </a>
              );
            })}
        </div>
      </div>
    </RevealSection>
  );
}
