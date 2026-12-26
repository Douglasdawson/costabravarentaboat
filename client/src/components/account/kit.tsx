import { useEffect, useState, type ReactNode } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

/** Pieces of /mi-cuenta. Same look as the school's own account: tinted card, photo that melts into it, grey side cards. */
export const CARD = "rounded-[24px] p-5 sm:p-6";
export const CARD_TITLE =
  "font-heading text-xl font-semibold leading-tight tracking-[-0.01em] text-balance";
export const SCENE_TITLE =
  "font-heading text-balance text-[1.75rem] font-semibold leading-[1.05] tracking-[-0.02em] sm:text-4xl bajo:!text-2xl";

/** The main card. `phonePhoto` also shows the photo on a phone, filling whatever height the text leaves. */
export function Scene({
  photo,
  photoClassName,
  phonePhoto = false,
  className,
  children,
  actions,
}: {
  photo: string;
  photoClassName?: string;
  phonePhoto?: boolean;
  className?: string;
  children: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div
      className={cn(
        "relative isolate flex flex-col overflow-hidden rounded-[24px] bg-cielo p-5 text-foreground sm:p-8 bajo:!p-5",
        className
      )}
    >
      <div className="w-full sm:max-w-[54%]">{children}</div>
      <div
        className={cn(
          "sm:absolute sm:inset-y-0 sm:right-0 sm:-z-10 sm:m-0 sm:w-[60%] sm:[mask-image:linear-gradient(to_right,transparent_4%,#000_55%)]",
          phonePhoto
            ? "relative -mx-5 my-2 min-h-[150px] flex-1 [mask-image:linear-gradient(to_bottom,transparent,#000_25%,#000_75%,transparent)]"
            : "max-sm:hidden"
        )}
      >
        <img
          src={photo}
          alt=""
          decoding="async"
          className={cn(
            "absolute inset-0 h-full w-full object-cover dark:brightness-[0.7]",
            photoClassName
          )}
        />
      </div>
      {actions && <div className="mt-auto w-full pt-4 sm:max-w-[min(54%,420px)]">{actions}</div>}
    </div>
  );
}

/** Copies the code and says so. If the browser refuses, nothing changes: the code next to it can be selected. */
export function CopyButton({ text, label, done }: { text: string; label: string; done: string }) {
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const id = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(id);
  }, [copied]);
  const Icon = copied ? Check : Copy;
  return (
    <button
      type="button"
      onClick={() =>
        navigator.clipboard?.writeText(text).then(
          () => setCopied(true),
          () => undefined
        )
      }
      className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-full bg-white px-[18px] text-sm font-medium text-[hsl(215_45%_20%)] shadow-hundida focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <span aria-live="polite">{copied ? done : label}</span>
      <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
    </button>
  );
}
