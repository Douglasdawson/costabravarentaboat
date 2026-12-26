import { Star } from "lucide-react";
import { HeroImage } from "@/components/HeroImage";
import { PillButton } from "@/components/ui/pill-button";
import { PageHero } from "@/components/page";
import { useBookingModal } from "@/hooks/bookingModalContext";
import { useTranslations } from "@/lib/translations";
import { BUSINESS_RATING_STR, GBP_PROFILE_URL } from "@shared/businessProfile";

interface CategoryHeroProps {
  /** Photo base path: `<base>.jpg|webp|avif` and `<base>-mobile.*`. */
  imageBasePath: string;
  imageAlt: string;
  title: string;
  /** One sentence with a "{price}" placeholder, filled from the live catalog. */
  subtitleTemplate: string;
  /** Cheapest 2 h price (EUR), derived by the caller from shared/pricing.ts. */
  price: number;
  /** Link to the sister category (licensed <-> captained). */
  secondaryCta: { href: string; label: string };
  testId: string;
}

/**
 * Hero shared by the two category landings (self-drive licensed boats and the
 * captained excursion): photo sheet with rounded bottom corners, short H1, one-sentence
 * subtitle with the derived "from" price, booking CTA, sister-category link and the real
 * Google rating. No icon next to the H1, no chips or kickers.
 */
export default function CategoryHero({
  imageBasePath,
  imageAlt,
  title,
  subtitleTemplate,
  price,
  secondaryCta,
  testId,
}: CategoryHeroProps) {
  const t = useTranslations();
  const { openBookingModal } = useBookingModal();

  return (
    <PageHero
      variant="photo"
      media={<HeroImage basePath={imageBasePath} alt={imageAlt} />}
      title={title}
      subtitle={subtitleTemplate.replace("{price}", String(price))}
      actions={
        <>
          <PillButton
            tone="dark"
            onClick={() => openBookingModal()}
            data-testid={`button-${testId}-hero-book`}
          >
            {t.nav.bookNow}
          </PillButton>
          <a
            href={secondaryCta.href}
            className="inline-flex min-h-11 items-center gap-2 text-base font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta"
            data-testid={`link-${testId}-hero-sister`}
          >
            {secondaryCta.label}
          </a>
          <a
            href={GBP_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 text-base font-medium underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta"
            data-testid={`link-${testId}-hero-rating`}
          >
            <Star className="h-4 w-4 fill-current" aria-hidden="true" />
            {BUSINESS_RATING_STR}/5 · Google
          </a>
        </>
      }
    />
  );
}
