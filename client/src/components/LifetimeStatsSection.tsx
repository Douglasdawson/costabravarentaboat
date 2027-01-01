import { Sheet } from "@/components/page";
import { useTranslations } from "@/lib/translations";
import { useLanguage } from "@/hooks/use-language";
import { useLifetimeStats } from "@/hooks/useLifetimeStats";

/**
 * Home, the one trust band (v2): the real CRM figures, still. The Google rating and
 * the reviews live in ReviewsSection, right below. The count-up and the hero's trust strip are gone: one place says it, quietly.
 */
export default function LifetimeStatsSection() {
  const t = useTranslations();
  const { language } = useLanguage();
  const { data, isLoading } = useLifetimeStats();

  // Never invent numbers: no CRM data, no section.
  if (!isLoading && !data?.available) return null;
  if (!data?.available) return <div className="min-h-[220px] below-fold" aria-hidden="true" />;

  const copy = t.lifetimeStats;
  const cards = [
    {
      title: copy.seasons,
      value: data.seasons,
      label: copy.seasonsLabel.replace("{year}", String(data.sinceYear)),
    },
    { title: copy.rentals, value: data.rentals, label: copy.rentalsLabel },
    { title: copy.customers, value: data.customers, label: copy.customersLabel },
  ];

  return (
    <Sheet
      tone="background"
      next="muted"
      pad="md"
      id="stats"
      aria-labelledby="stats-title"
      containerClassName="max-w-5xl"
      contained
    >
      <h2
        id="stats-title"
        className="text-center font-heading text-2xl font-semibold tracking-tight text-foreground text-balance sm:text-3xl"
      >
        {copy.title}
      </h2>

      {/* The figures lead; hairlines separate them instead of three boxes. */}
      <ul className="mt-8 grid grid-cols-3 divide-x divide-border sm:mt-10">
        {cards.map(c => (
          <li key={c.title} className="px-2 text-center sm:px-8">
            <div className="font-heading text-2xl font-semibold tracking-tight tabular-nums text-foreground min-[480px]:text-3xl sm:text-6xl">
              +{c.value.toLocaleString(language)}
            </div>
            <div className="mt-2 text-sm font-medium leading-tight text-foreground sm:mt-3 sm:text-lg">
              {c.title}
            </div>
            <div className="mx-auto mt-1 hidden max-w-[16rem] text-base leading-snug text-muted-foreground text-balance sm:block">
              {c.label}
            </div>
          </li>
        ))}
      </ul>

      {/* Provenance, as a quiet footnote under the figures. */}
      <p className="mx-auto mt-8 max-w-xl px-2 text-center text-sm text-muted-foreground text-balance">
        {copy.subtitle}
      </p>
    </Sheet>
  );
}
