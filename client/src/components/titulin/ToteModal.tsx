import { useEffect, useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { SchoolToteCopy } from "@shared/escolaNauticaPlans";

interface Props {
  open: boolean;
  onClose: () => void;
  copy: SchoolToteCopy;
}

/** The two photos of the shop's tote bag (the same one the students get). */
const FOTOS = ["tote-bag-costa-brava-editorial", "tote-bag-costa-brava-royal"] as const;

/**
 * Window with the photos of the free tote bag: a native <dialog> (focus trap, Esc and backdrop for free).
 */
export function ToteModal({ open, onClose, copy }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [i, setI] = useState(0);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) {
      setI(0);
      d.showModal();
    }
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

  const ir = (paso: number) => setI(a => (a + paso + FOTOS.length) % FOTOS.length);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onKeyDown={e => {
        if (e.key === "ArrowLeft") ir(-1);
        if (e.key === "ArrowRight") ir(1);
      }}
      onClick={e => e.target === e.currentTarget && onClose()}
      aria-labelledby={`${id}-t`}
      className="m-auto max-h-[calc(100svh-1rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl border border-border bg-background p-0 text-left text-foreground shadow-[0_24px_60px_-20px_rgb(0_0_0/0.45)] backdrop:bg-foreground/50"
    >
      <div className="p-5 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <h2
            id={`${id}-t`}
            className="font-heading text-xl font-semibold tracking-tight text-balance sm:text-2xl"
          >
            {copy.title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            title={copy.close}
            className="-mr-2 -mt-1 grid h-11 w-11 shrink-0 place-items-center rounded-xl text-muted-foreground transition-colors hover:bg-foreground/[0.07] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground text-pretty">
          {copy.text}
        </p>

        <div className="relative mt-5 overflow-hidden rounded-2xl bg-muted/30">
          <picture>
            <source type="image/avif" srcSet={`/images/${FOTOS[i]}.avif`} />
            <img
              src={`/images/${FOTOS[i]}.webp`}
              alt={copy.views[i].alt}
              width={1200}
              height={1200}
              decoding="async"
              className={`aspect-square max-h-[max(14rem,calc(100svh-17rem))] w-full ${i === 0 ? "object-cover" : "object-contain bg-white"}`}
            />
          </picture>
          {[
            { paso: -1, label: copy.prev, Icon: ChevronLeft, lado: "left-2" },
            { paso: 1, label: copy.next, Icon: ChevronRight, lado: "right-2" },
          ].map(({ paso, label, Icon, lado }) => (
            <button
              key={paso}
              type="button"
              onClick={() => ir(paso)}
              aria-label={label}
              title={label}
              className={`absolute top-1/2 ${lado} grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-background/90 text-foreground ring-1 ring-border transition-colors hover:bg-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta`}
            >
              <Icon className="h-5 w-5" aria-hidden="true" />
            </button>
          ))}
        </div>

        <div className="mt-3 flex gap-3">
          {FOTOS.map((f, j) => (
            <button
              key={f}
              type="button"
              aria-label={copy.views[j].label}
              aria-pressed={i === j}
              onClick={() => setI(j)}
              className={`h-16 w-16 shrink-0 overflow-hidden rounded-xl ring-1 transition-[box-shadow,opacity] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 pointer-coarse:h-20 pointer-coarse:w-20 ${
                i === j ? "ring-2 ring-foreground" : "opacity-70 ring-border hover:opacity-100"
              }`}
            >
              <picture>
                <source type="image/avif" srcSet={`/images/${f}.avif`} />
                <img
                  src={`/images/${f}.webp`}
                  alt=""
                  width={160}
                  height={160}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full ${j === 0 ? "object-cover" : "object-contain bg-white"}`}
                />
              </picture>
            </button>
          ))}
        </div>
      </div>
    </dialog>
  );
}
