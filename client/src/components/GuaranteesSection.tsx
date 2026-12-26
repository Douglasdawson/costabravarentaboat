import { PillButton } from "@/components/ui/pill-button";
import { Sheet } from "@/components/page";
import { useLanguage } from "@/hooks/use-language";
import { useTranslations } from "@/lib/translations";

/**
 * Home band for the weather guarantee: the teaser for /garantias (v2: one claim and the way in).
 *
 * The argument is that this guarantee publishes its trigger (an official AEMET coastal warning,
 * wind over 20 knots, or the skipper's call). The criteria, the prices and the legal nuance live
 * on /garantias, so the home only says the claim and links there. It is a commercial guarantee,
 * never an insurance. Every string already exists in the 8 locales (garantiasPage + the wizard's
 * coverage labels): no new i18n.
 */
export default function GuaranteesSection() {
  const t = useTranslations();
  const { localizedPath } = useLanguage();
  const g = t.garantiasPage;

  return (
    <Sheet
      tone="background"
      next="muted"
      pad="md"
      aria-labelledby="guarantees-title"
      containerClassName="max-w-3xl text-center lg:max-w-5xl"
      contained
    >
      <h2
        id="guarantees-title"
        className="font-heading text-h2 font-semibold tracking-tight text-foreground text-balance"
      >
        {g.heroTitle}
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground text-pretty sm:text-lg lg:max-w-5xl lg:text-balance">
        {g.heroSubtitle}
      </p>
      <div className="mt-8 flex justify-center">
        <PillButton tone="dark" href={localizedPath("garantias")} data-testid="home-garantias-link">
          {t.booking.coveragesMoreInfo}
        </PillButton>
      </div>
    </Sheet>
  );
}
