import type { ReactNode } from "react";
import type { Boat } from "@shared/schema";
import { translateBoatText } from "@shared/boatTextTranslations";
import { getBoatImage } from "@/utils/boatImages";
import { cn } from "@/lib/utils";

/** Pieces shared by the steps of the booking window. */

export const FOCUS =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta";

/** A choice (boat, duration, pack, coverage): flat grey panel, tinted with a navy ring once picked. */
export const choice = (selected: boolean, disabled = false) =>
  cn(
    "rounded-[20px] text-left transition-[background-color,box-shadow] duration-200 motion-reduce:transition-none",
    FOCUS,
    selected
      ? "bg-cielo shadow-[inset_0_0_0_2px_hsl(var(--cta))]"
      : cn("bg-muted", !disabled && "[@media(hover:hover)]:hover:bg-cielo"),
    disabled && "cursor-not-allowed opacity-50"
  );

/** A short choice (time, extra): full pill, navy once picked. */
export const pill = (selected: boolean) =>
  cn(
    "inline-flex min-h-11 items-center rounded-full text-sm font-medium transition-colors motion-reduce:transition-none",
    FOCUS,
    selected
      ? "bg-cta text-cta-foreground dark:text-background"
      : "bg-muted text-foreground [@media(hover:hover)]:hover:bg-cielo"
  );

export const LABEL = "text-sm font-medium text-foreground";

/** Field people never see: bots fill it in and the server drops them. */
export function Honeypot({
  id,
  value,
  onChange,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="hidden" aria-hidden="true">
      <label htmlFor={id}>Website</label>
      <input
        id={id}
        name="website"
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={value}
        onChange={e => onChange(e.target.value)}
      />
    </div>
  );
}

interface ChoicesProps<T extends string | number> {
  /** Name of the group, on screen. */
  legend: string;
  /** The title of the step already says it. */
  hideLegend?: boolean;
  hint?: string;
  name: string;
  options: Array<{ value: T; label: string; note?: string; price?: string }>;
  value: T | null;
  onChange: (value: T) => void;
  /** Short options side by side, as pills. */
  pills?: boolean;
  className?: string;
}

/** Pick one: the panels and pills of the booking steps over native radios. */
export function Choices<T extends string | number>({
  legend,
  hideLegend,
  hint,
  name,
  options,
  value,
  onChange,
  pills,
  className,
}: ChoicesProps<T>) {
  return (
    <fieldset className="min-w-0">
      <legend className={hideLegend ? "sr-only" : cn(LABEL, "mb-2")}>{legend}</legend>
      <div className={cn(pills ? "flex flex-wrap gap-2" : "grid gap-2.5", className)}>
        {options.map(o => (
          <label
            key={o.value}
            className={cn(
              pills ? pill(o.value === value) : choice(o.value === value),
              "relative cursor-pointer has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-cta",
              pills
                ? "min-w-11 justify-center px-4"
                : "flex min-h-[60px] items-center justify-between gap-3 px-5 py-2.5"
            )}
          >
            <input
              type="radio"
              name={name}
              value={o.value}
              checked={o.value === value}
              onChange={() => onChange(o.value)}
              className="sr-only"
            />
            <span className="min-w-0">
              <span
                className={cn(
                  "block hyphens-auto [overflow-wrap:anywhere]",
                  !pills && "text-base font-semibold leading-tight"
                )}
              >
                {o.label}
              </span>
              {o.note && (
                <span className="mt-0.5 block text-[13px] leading-snug text-muted-foreground">
                  {o.note}
                </span>
              )}
            </span>
            {o.price && (
              <span className="shrink-0 font-heading text-xl font-semibold leading-none tabular-nums">
                {o.price}
              </span>
            )}
          </label>
        ))}
      </div>
      {hint && <p className="mt-2 text-[13px] leading-snug text-muted-foreground">{hint}</p>}
    </fieldset>
  );
}

/** Title of a step. The window moves the focus here on every step change. */
export function StepHeader({ title, text }: { title: ReactNode; text?: ReactNode }) {
  return (
    <div>
      <h2
        tabIndex={-1}
        className="font-heading text-[length:clamp(24px,6.4vw,32px)] font-semibold leading-[1.1] tracking-[-0.02em] text-foreground text-balance focus:outline-none [@media(max-height:700px)]:text-[22px]"
      >
        {title}
      </h2>
      {text && (
        <p className="mt-1.5 text-[15px] leading-snug text-muted-foreground text-pretty [@media(max-height:700px)]:hidden">
          {text}
        </p>
      )}
    </div>
  );
}

export const boatPhoto = (boat: Boat): string => {
  const first = boat.imageGallery?.[0]?.trim();
  if (first) return getBoatImage(first);
  return boat.imageUrl ? getBoatImage(boat.imageUrl) : "/placeholder-boat.jpg";
};

/** "12:00 → 20:00 (8h)": start time and duration fused; falls back to the raw values if malformed. */
export function scheduleLabel(preferredTime: string, selectedDuration: string): string {
  if (!preferredTime && !selectedDuration) return "--";
  if (!preferredTime || !selectedDuration) {
    return [preferredTime ? `${preferredTime}h` : "", selectedDuration].filter(Boolean).join(" · ");
  }
  const hours = parseFloat(selectedDuration.replace(/[^0-9.]/g, ""));
  const [startH, startM = 0] = preferredTime.split(":").map(Number);
  if (!Number.isFinite(hours) || !Number.isFinite(startH))
    return `${preferredTime}h · ${selectedDuration}`;
  const end = Math.round(startH * 60 + (startM || 0) + hours * 60);
  const endTime = `${String(Math.floor(end / 60) % 24).padStart(2, "0")}:${String(end % 60).padStart(2, "0")}`;
  return `${preferredTime} → ${endTime} (${selectedDuration})`;
}

/** Name of what is being booked: one boat, or the two a large group goes out on. */
export const boatsLabel = (
  boat: Boat,
  secondaryId: string | undefined,
  boats: Boat[],
  language: string
): string =>
  [boat, boats.find(b => b.id === secondaryId)]
    .flatMap(b => (b ? [translateBoatText(b.name, language)] : []))
    .join(" + ");
