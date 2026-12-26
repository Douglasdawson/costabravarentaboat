import { PageHero, PageShell, PILL_SECONDARY } from "@/components/page";
import { PillButton } from "@/components/ui/pill-button";
import { Link } from "wouter";
import { useTranslations } from "@/lib/translations";
import { useLanguage } from "@/hooks/use-language";
import { trackPhoneClick } from "@/utils/analytics";

export default function NotFound() {
  const t = useTranslations();
  const { localizedPath } = useLanguage();
  return (
    <PageShell progress={false}>
      <PageHero
        variant="panel"
        title={t.notFound?.title || "Page not found"}
        subtitle={
          t.notFound?.description ||
          "The page you are looking for does not exist or has been moved."
        }
        actions={
          <>
            <PillButton as={Link} href={localizedPath("home")}>
              {t.notFound?.backHome || "Back to home"}
            </PillButton>
            <a href={localizedPath("home") + "#fleet"} className={PILL_SECONDARY}>
              {t.nav.fleet}
            </a>
            <Link href={localizedPath("faq")} className={PILL_SECONDARY}>
              {t.nav.faq}
            </Link>
          </>
        }
      >
        <a
          href="tel:+34611500372"
          onClick={() => trackPhoneClick()}
          className="mt-4 inline-flex min-h-11 items-center text-[15px] font-medium underline underline-offset-4"
        >
          +34 611 500 372
        </a>
      </PageHero>
      <div className="h-14 sm:h-20" />
    </PageShell>
  );
}
