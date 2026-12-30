import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import { ArrowRight, Check, Copy, Loader2, type LucideIcon } from "lucide-react";
import { useTranslations } from "@/lib/translations";
import {
  growFromButton,
  installClickEffects,
  reducedMotion,
  setOpeningWhatsAppLabel,
  shake,
} from "@/lib/clickEffects";
import { cn } from "@/lib/utils";

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/** Mounted once in App. */
export function ClickEffects() {
  const label = useTranslations().a11y.openingWhatsApp;
  useEffect(() => setOpeningWhatsAppLabel(label ?? ""), [label]);
  useEffect(() => installClickEffects(), []);
  return null;
}

/** Inside a Radix window: it grows from the button that opened it and folds back into it. */
export function GrowFromButton() {
  const ref = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const win = ref.current?.closest<HTMLElement>("[data-state]");
    return win ? growFromButton(win) : undefined;
  }, []);
  return <span ref={ref} hidden />;
}

/** Text that rolls to its new value: up when a number grows, down when it shrinks. */
export function Roll({ value, className }: { value: string | number; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const before = useRef(value);
  useLayoutEffect(() => {
    const old = before.current;
    before.current = value;
    const el = ref.current;
    const now = el?.firstElementChild;
    if (old === value || !el || !now || reducedMotion()) return;
    const n = (v: string | number) => parseFloat(String(v).replace(",", "."));
    const dir = n(value) < n(old) ? -1 : 1;
    const ghost = document.createElement("span");
    ghost.textContent = String(old);
    ghost.setAttribute("aria-hidden", "true");
    ghost.style.cssText = "position:absolute;inset:0;white-space:nowrap";
    el.append(ghost);
    const opts = { duration: 300, easing: EASE };
    now.animate(
      [
        { translate: `0 ${dir * 100}%`, opacity: 0 },
        { translate: "0 0", opacity: 1 },
      ],
      opts
    );
    const out = ghost.animate(
      [
        { translate: "0 0", opacity: 1 },
        { translate: `0 ${-dir * 100}%`, opacity: 0 },
      ],
      { ...opts, fill: "forwards" }
    );
    out.onfinish = () => ghost.remove();
    return () => ghost.remove();
  }, [value]);
  return (
    <span
      ref={ref}
      className={cn("relative inline-block [clip-path:inset(-0.1em_-0.5em)]", className)}
    >
      <span className="inline-block">{value}</span>
    </span>
  );
}

/** Icons that swap inside the same slot, so the button never changes width. */
function Slot({ icon, className }: { icon: ReactNode; className?: string }) {
  return (
    <span aria-hidden="true" className={cn("grid size-5 shrink-0 place-items-center", className)}>
      {icon}
    </span>
  );
}

export type SendState = "idle" | "sending" | "error";

/** Content of every submit button: the label rolls and the arrow gives way to the spinner in its slot. */
export function SendContent({
  state,
  label,
  sending,
  icon: Icon = ArrowRight,
}: {
  state: SendState;
  label: string;
  sending: string;
  icon?: LucideIcon;
}) {
  const t = useTranslations();
  const ref = useRef<HTMLSpanElement>(null);
  const before = useRef(state);
  useEffect(() => {
    if (state === "error" && before.current === "sending")
      shake(ref.current?.closest("button") ?? null);
    before.current = state;
  }, [state]);
  return (
    <>
      <span ref={ref} aria-live="polite">
        <Roll
          value={
            state === "sending" ? sending : state === "error" ? (t.a11y.retry ?? label) : label
          }
        />
      </span>
      <Slot
        icon={
          state === "sending" ? (
            <Loader2 className="size-5 animate-spin" />
          ) : (
            <Icon className="size-5" />
          )
        }
      />
    </>
  );
}

/** Copy icon that turns into a check drawn stroke by stroke. */
export function CopyIcon({ copied, className }: { copied: boolean; className?: string }) {
  const cls = cn("size-[18px]", className);
  return copied ? (
    <Check className={cn(cls, "draw-check")} aria-hidden="true" />
  ) : (
    <Copy className={cls} aria-hidden="true" />
  );
}
