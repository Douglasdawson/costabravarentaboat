import { useEffect, useId, useRef } from "react";
import { X, type LucideIcon } from "lucide-react";
import type { SchoolPerkIcon, SchoolPlansCopy } from "@shared/escolaNauticaPlans";

interface Props {
  open: boolean;
  onClose: () => void;
  copy: SchoolPlansCopy["groupExtras"];
  icons: Record<SchoolPerkIcon, LucideIcon>;
}

/**
 * The perks of the Private Group only, opened from its card. A native <dialog>, like ToteModal.
 */
export function GrupoModal({ open, onClose, copy, icons }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  // The page behind does not scroll while it is open.
  useEffect(() => {
    if (!open) return;
    const antes = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = antes;
    };
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={e => e.target === e.currentTarget && onClose()}
      aria-labelledby={`${id}-t`}
      className="m-auto max-h-[88svh] w-[calc(100%-2rem)] max-w-3xl overflow-y-auto rounded-2xl border border-border bg-background p-0 text-left text-foreground shadow-[0_24px_60px_-20px_rgb(0_0_0/0.45)] backdrop:bg-foreground/50"
    >
      <div className="p-5 sm:p-7">
        <div className="flex items-start justify-between gap-2 sm:gap-4">
          {/* One line on phones: the size comes from the width of the title in em (`titleK`), per language. */}
          <h2
            id={`${id}-t`}
            style={
              {
                "--gp": `min(1.25rem, calc((100vw - 112px) * 0.97 / ${copy.titleK}))`,
              } as React.CSSProperties
            }
            className="font-heading text-xl font-semibold tracking-tight text-balance sm:text-2xl max-sm:whitespace-nowrap max-sm:text-balance max-sm:[font-size:var(--gp)]"
          >
            {copy.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            title={copy.close}
            className="-mr-3 -mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-xl text-muted-foreground transition-colors hover:bg-foreground/[0.07] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <ul role="list" className="mt-6 grid list-none gap-x-8 gap-y-6 sm:grid-cols-2">
          {copy.items.map(it => {
            const Icon = icons[it.icon];
            return (
              <li key={it.title} className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[calc(17px*var(--rs,1)_-_4px)] bg-foreground/[0.07]">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="flex flex-wrap items-baseline gap-x-2 text-sm font-medium text-foreground">
                    {it.title}
                    {it.status && (
                      <span className="text-xs font-normal text-muted-foreground">{it.status}</span>
                    )}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-pretty text-muted-foreground">
                    {it.text}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </dialog>
  );
}
