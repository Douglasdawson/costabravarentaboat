import { ArrowRight } from "lucide-react";
import { HeroImage } from "@/components/HeroImage";
import { GoogleBadge, HERO_BADGES, HERO_PILL, HERO_PILL_DISC, PageHero } from "@/components/page";
import { PILL_ARROW, PILL_CTA } from "@/components/page/cta";
import { useBookingModal } from "@/hooks/bookingModalContext";
import { useTranslations } from "@/lib/translations";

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
          <ul className={HERO_BADGES}>
            <GoogleBadge />
            <li className="flex min-w-0 !flex-1 !p-0">
              <a
                href={secondaryCta.href}
                className={`${HERO_PILL} max-sm:!text-[11.5px] max-sm:!leading-[13px]`}
                data-testid={`link-${testId}-hero-sister`}
              >
                {secondaryCta.label}
                <span className={`${HERO_PILL_DISC} bajo:max-[740px]:hidden`}>
                  <ArrowRight className={`h-[16px] w-[16px] ${PILL_ARROW}`} aria-hidden="true" />
                </span>
              </a>
            </li>
          </ul>
          <button
            type="button"
            onClick={() => openBookingModal()}
            className={`${PILL_CTA} bajo:!h-[48px]`}
            data-testid={`button-${testId}-hero-book`}
          >
            {t.nav.bookNow}
            <ArrowRight className={`h-[20px] w-[20px] shrink-0 ${PILL_ARROW}`} aria-hidden="true" />
          </button>
        </>
      }
    />
  );
}
