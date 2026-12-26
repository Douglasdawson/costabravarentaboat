import { ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { H2, Rise, Sheet } from "@/components/page";
import { FoldPanel } from "@/components/location/LocationSections";
import { useTranslations } from "@/lib/translations";
import { useLanguage } from "@/hooks/use-language";

// Structural data, not translatable. Proper nouns (place names) stay in
// Spanish/Catalan regardless of locale because they are geographic names.
interface CalaStop {
  n: number;
  name: string;
  time: string;
  nm: number;
  limit?: boolean;
}
const SIN_LICENCIA_CALAS: readonly CalaStop[] = [
  { n: 1, name: "Sa Forcanera", time: "5 min", nm: 0.4 },
  { n: 2, name: "Cala Sant Francesc (Blanes)", time: "8 min", nm: 0.7 },
  { n: 3, name: "Cala de s'Agulla", time: "12 min", nm: 1.2 },
  { n: 4, name: "Cala Treumal", time: "15 min", nm: 1.6 },
  { n: 5, name: "Playa de Santa Cristina", time: "18 min", nm: 2.0 },
  { n: 6, name: "Cala Sa Boadella", time: "22 min", nm: 2.4 },
  { n: 7, name: "Playa de Fenals", time: "25 min", nm: 2.8, limit: true },
];

interface RangeFromBlanesSectionProps {
  variant?: "home" | "lloret";
}

const TEXT_LINK =
  "inline-flex min-h-11 items-center gap-1.5 text-base font-medium text-foreground underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta";

/**
 * The seven coves between Blanes and Fenals as one ruled list, with the "why it ends at Fenals"
 * and the licensed extension folded. The eyebrow (i18n `eyebrow*`) is no longer shown.
 */
export default function RangeFromBlanesSection({ variant = "home" }: RangeFromBlanesSectionProps) {
  const t = useTranslations();
  const { localizedPath } = useLanguage();

  const r = t.rangeFromBlanes;
  const headline = variant === "lloret" ? r?.headlineLloret : r?.headlineHome;
  const intro = variant === "lloret" ? r?.introLloret : r?.introHome;
  const extension = [
    r?.ext?.lloretCenter,
    r?.ext?.canyelles,
    r?.ext?.morisca,
    r?.ext?.tossa,
    r?.ext?.platjaAro,
  ].filter(Boolean);

  return (
    <Sheet tone="muted" next="background" aria-labelledby="range-from-blanes-title" contained>
      <div className="grid gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <Rise>
          <h2 id="range-from-blanes-title" className={H2}>
            {headline}
          </h2>
          {intro && (
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground text-pretty">
              {intro}
            </p>
          )}
          <div className="mt-5 flex flex-col items-start">
            <Link href={localizedPath("categoryLicensed")} className={TEXT_LINK}>
              {r?.ctaLicensed}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link href={localizedPath("navigationLicense")} className={TEXT_LINK}>
              {r?.ctaFleet}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Rise>
        <Rise delay={0.1} className="space-y-4">
          <h3 className="sr-only">{r?.sinLicenciaTitle}</h3>
          <ol className="overflow-hidden rounded-[20px] bg-panel">
            {SIN_LICENCIA_CALAS.map(c => (
              <li
                key={c.n}
                className="flex items-baseline justify-between gap-4 border-b border-border px-5 py-3.5 last:border-b-0 sm:px-6"
              >
                <span className="flex items-baseline gap-3">
                  <span className="w-5 text-sm tabular-nums text-muted-foreground">{c.n}</span>
                  <span className="text-base font-semibold leading-snug text-foreground">
                    {c.name}
                  </span>
                </span>
                <span className="shrink-0 text-right text-sm text-muted-foreground">
                  {c.time} · {c.nm} nm
                  {c.limit && <span className="block text-foreground">{r?.limitLabel}</span>}
                </span>
              </li>
            ))}
          </ol>
          <FoldPanel
            idPrefix="range"
            items={[
              {
                title: r?.limitBoxTitle,
                desc: [r?.limitBoxBody, r?.noteNorthOfFenals].filter(Boolean).join(" "),
              },
              {
                title: r?.conLicenciaTitle,
                desc: r?.conLicenciaIntro,
                list: extension.map(text => ({ text })),
              },
            ]}
          />
        </Rise>
      </div>
      {variant === "home" && r?.internalLinks && (
        <p
          className="mt-10 max-w-3xl text-sm leading-relaxed text-muted-foreground"
          dangerouslySetInnerHTML={{ __html: r.internalLinks }}
        />
      )}
    </Sheet>
  );
}
