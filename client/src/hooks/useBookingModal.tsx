import { useState, useCallback, useMemo, lazy, Suspense } from "react";
import {
  Dialog,
  DialogPortal,
  DialogOverlay,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { BookingWindow } from "@/components/booking/BookingWindow";
import { useTranslations } from "@/lib/translations";
import { trackBookingFormOpen } from "@/utils/analytics";
import { BookingModalContext } from "./bookingModalContext";
import type { BookingPrefillData } from "./bookingModalContext";

// Re-export for backwards compatibility
export { useBookingModal } from "./bookingModalContext";
export type { BookingPrefillData } from "./bookingModalContext";

const BookingFormWidget = lazy(() => import("@/components/BookingFormWidget"));

export function BookingModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedBoatId, setSelectedBoatId] = useState<string | undefined>(undefined);
  const [prefillData, setPrefillData] = useState<BookingPrefillData | undefined>(undefined);
  const t = useTranslations();

  const openBookingModal = useCallback((boatId?: string, prefill?: BookingPrefillData) => {
    trackBookingFormOpen(boatId);
    setSelectedBoatId(boatId);
    setPrefillData(prefill);
    setIsOpen(true);
    // Store booking-started signal for session-aware exit intent
    if (boatId) {
      try {
        sessionStorage.setItem("cbrb_bookingStarted", boatId);
      } catch {
        /* sessionStorage unavailable */
      }
    }
  }, []);

  const closeBookingModal = useCallback(() => {
    setIsOpen(false);
    setSelectedBoatId(undefined);
    setPrefillData(undefined);
  }, []);

  // Memoize the context value so consumers don't re-render when the provider
  // re-renders for unrelated reasons. openBookingModal/closeBookingModal are
  // already stable via useCallback, so this only changes when isOpen flips.
  const contextValue = useMemo(
    () => ({ isOpen, openBookingModal, closeBookingModal }),
    [isOpen, openBookingModal, closeBookingModal]
  );

  return (
    <BookingModalContext.Provider value={contextValue}>
      {children}

      <Dialog
        open={isOpen}
        onOpenChange={open => {
          if (!open) {
            closeBookingModal();
          }
        }}
      >
        <DialogPortal>
          <DialogOverlay />
          <BookingWindow>
            <DialogTitle className="sr-only">{t.booking.title}</DialogTitle>
            <DialogDescription className="sr-only">{t.booking.modalSubtitle}</DialogDescription>
            <Suspense
              fallback={
                <div className="flex flex-col gap-4 p-6 sm:p-8 animate-pulse" aria-hidden="true">
                  <div className="h-1.5 w-full rounded-full bg-muted" />
                  <div className="h-5 w-32 rounded bg-muted" />
                  <div className="h-32 w-full rounded-2xl bg-muted/60 mt-4" />
                  <div className="h-24 w-full rounded-2xl bg-muted/60" />
                  <div className="h-24 w-full rounded-2xl bg-muted/60" />
                </div>
              }
            >
              <BookingFormWidget
                preSelectedBoatId={selectedBoatId}
                prefillDate={prefillData?.date}
                prefillTime={prefillData?.time}
                prefillDuration={prefillData?.duration}
                onClose={closeBookingModal}
              />
            </Suspense>
          </BookingWindow>
        </DialogPortal>
      </Dialog>
    </BookingModalContext.Provider>
  );
}
