import type { ReactNode } from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { GrowFromButton } from "@/components/ui/click-effects";
import { cn } from "@/lib/utils";

/**
 * The floating card every request form opens in (boats and jet skis): margin all around and rounded corners at every
 * size, never taller than the window. Fixed height (not h-fit): the steps differ in content height, so a fitted card
 * would make the header and the CTA jump on every step. Built on the Radix primitive instead of DialogContent so no
 * `!important` has to undo its centring transform. Safe-area insets keep it clear of the notch and the home bar.
 */
export function BookingWindow({ children }: { children: ReactNode }) {
  return (
    <DialogPrimitive.Content
      tabIndex={-1}
      onOpenAutoFocus={e => {
        e.preventDefault();
        (e.currentTarget as HTMLElement).focus();
      }}
      className={cn(
        "booking-modal fixed z-50 m-auto transform-gpu flex flex-col overflow-hidden rounded-[20px] bg-background text-foreground focus:outline-none",
        "top-[max(0.75rem,env(safe-area-inset-top))] bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-[max(0.75rem,env(safe-area-inset-left))] right-[max(0.75rem,env(safe-area-inset-right))] md:inset-6",
        "h-[min(56rem,calc(100dvh-1.5rem-env(safe-area-inset-top)-env(safe-area-inset-bottom)))] md:h-[min(56rem,calc(100dvh-3rem))] bajo:!inset-y-2 bajo:!h-auto",
        "max-w-none md:max-w-4xl lg:max-w-5xl"
      )}
    >
      <GrowFromButton />
      {children}
    </DialogPrimitive.Content>
  );
}
