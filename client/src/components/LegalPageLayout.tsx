import { useTranslations } from "@/lib/translations";
import { PageHero, PageShell, Sheet } from "@/components/page";

// Shared layout for legal pages (privacy, terms, cookies, accessibility).
// Content comes from t.legalPages.<page>.sections — each { title, body }.
// Body supports newline-separated paragraphs + '- ' bullet lines rendered
// with whitespace-pre-line (no rich JSX inside).
//
// A disclaimer banner stating that the Spanish version prevails legally
// is rendered at the top, because these texts are auto-translated by
// npm run i18n:translate and jurisdictional authority stays with ES.

interface LegalPageLayoutProps {
  heroTitle: string;
  lastUpdated: string;
  sections: Array<{ title: string; body: string }>;
}

export function LegalPageLayout({ heroTitle, lastUpdated, sections }: LegalPageLayoutProps) {
  const t = useTranslations();
  const disclaimer = t.legalPages?.legalDisclaimer;

  return (
    <PageShell>
      <>
        <PageHero variant="panel" title={heroTitle} subtitle={lastUpdated} />

        {/* Content: typography only, the legal text is untouched */}
        <Sheet tone="background" next="footer" className="py-12 sm:py-16">
          <div className="mx-auto max-w-3xl space-y-10 px-4 sm:px-6 lg:px-8">
            {disclaimer && (
              <div className="rounded-[20px] bg-amber-50 p-5 text-sm text-amber-900 dark:bg-amber-950/30 dark:text-amber-200">
                <p>{disclaimer}</p>
              </div>
            )}

            {sections.map((section, i) => (
              <section key={i} aria-labelledby={`legal-section-${i}`}>
                <h2
                  id={`legal-section-${i}`}
                  className="mb-4 border-t border-border pt-6 font-heading text-xl font-semibold tracking-tight text-foreground"
                >
                  {section.title}
                </h2>
                <p className="whitespace-pre-line text-base leading-relaxed text-muted-foreground">
                  {section.body}
                </p>
              </section>
            ))}
          </div>
        </Sheet>
      </>
    </PageShell>
  );
}
