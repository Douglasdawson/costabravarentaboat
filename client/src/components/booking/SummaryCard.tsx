import type { ReactNode } from "react";
import { Pencil } from "lucide-react";
import type { Translations } from "@/lib/translations";
import { cn } from "@/lib/utils";
import { FOCUS } from "@/components/booking/kit";

interface SummaryCardProps {
  rows: Array<{ label: string; value: string }>;
  onEdit: () => void;
  children?: ReactNode;
  t: Translations;
}

/** What is being requested, in the last step of every request form. */
export default function SummaryCard({ rows, onEdit, children, t }: SummaryCardProps) {
  return (
    <section
      aria-label={t.reviewSummary?.title || "Resumen de tu reserva"}
      className="rounded-[20px] bg-muted p-5"
    >
      <div className="mb-1 flex flex-wrap items-center justify-between gap-x-3">
        <h3 className="font-heading text-lg font-semibold text-foreground">
          {t.reviewSummary?.title || "Resumen de tu reserva"}
        </h3>
        <button
          type="button"
          onClick={onEdit}
          className={cn(
            "-mr-2 inline-flex min-h-11 items-center gap-1.5 rounded-full px-2 text-sm font-medium text-foreground underline underline-offset-4",
            FOCUS
          )}
        >
          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          {t.reviewSummary?.modifyShort || "Editar"}
        </button>
      </div>
      <ul>
        {rows.map(({ label, value }) => (
          <li
            key={label}
            className="flex items-baseline justify-between gap-4 border-b border-foreground/10 py-2.5 text-sm"
          >
            <span className="shrink-0 text-muted-foreground first-letter:uppercase">{label}</span>
            <span className="min-w-0 text-right font-semibold text-foreground">{value}</span>
          </li>
        ))}
      </ul>
      {children}
    </section>
  );
}
