import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { ChevronDown, Upload } from "lucide-react";
import {
  Dialog,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";
import { PillButton } from "@/components/ui/pill-button";
import BookingFrame from "@/components/booking/BookingFrame";
import { BookingWindow, SentPanel } from "@/components/booking/BookingWindow";
import { FIELD, Field, TextField } from "@/components/booking/ContactFields";
import { Honeypot, StepHeader, choice } from "@/components/booking/kit";
import { useTranslations } from "@/lib/translations";
import { cn } from "@/lib/utils";
import type { Boat } from "@shared/schema";

// Not mounted anywhere: /api/gallery/upload-url is gone and /api/gallery/submit wants a full URL.
// To show it again, give customers an upload like POST /api/admin/boat-images (server/lib/boatPhotos.ts).
interface PhotoSubmissionFormProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const MAX_BYTES = 10 * 1024 * 1024;

/** A customer's photo for the gallery: first the photo, then who sends it. Same window as a boat request. */
export default function PhotoSubmissionForm({
  open,
  onOpenChange,
  onSuccess,
}: PhotoSubmissionFormProps) {
  const t = useTranslations();
  const g = t.gallery;
  const [step, setStep] = useState(1);
  const [customerName, setCustomerName] = useState("");
  const [caption, setCaption] = useState("");
  const [boatId, setBoatId] = useState("");
  const [tripDate, setTripDate] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [photoError, setPhotoError] = useState("");
  const [nameMissing, setNameMissing] = useState(false);
  const [website, setWebsite] = useState("");

  const { data: boats = [] } = useQuery<Boat[]>({ queryKey: ["/api/boats"] });

  // It opens at the start; what was typed stays until it is sent.
  useEffect(() => {
    if (!open) return;
    setStep(1);
    setStatus("idle");
    setPhotoError("");
  }, [open]);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return setPhotoError(g.onlyImages);
    if (file.size > MAX_BYTES) return setPhotoError(g.tooBig);

    setPhotoError("");
    setIsUploading(true);
    try {
      const urlRes = await fetch("/api/gallery/upload-url", { method: "POST" });
      if (!urlRes.ok) throw new Error("no upload url");
      const { uploadURL } = await urlRes.json();
      const uploadRes = await fetch(uploadURL, {
        method: "PUT",
        body: file,
        headers: { "Content-Type": file.type },
      });
      if (!uploadRes.ok) throw new Error("upload failed");
      setImageUrl(new URL(uploadURL).pathname);
    } catch {
      setPhotoError(g.uploadError);
    } finally {
      setIsUploading(false);
    }
  };

  const handleSubmit = async () => {
    if (status === "submitting") return;
    if (!customerName.trim()) {
      setNameMissing(true);
      document.getElementById("photo-name")?.focus();
      return;
    }
    setStatus("submitting");
    try {
      const res = await fetch("/api/gallery/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          website,
          imageUrl,
          caption: caption || null,
          customerName: customerName.trim(),
          boatName: boats.find(b => b.id === boatId)?.name || null,
          boatId: boatId || null,
          tripDate: tripDate || null,
        }),
      });
      if (!res.ok) throw new Error("submit failed");
      setStatus("success");
      setCustomerName("");
      setCaption("");
      setBoatId("");
      setTripDate("");
      setImageUrl("");
      onSuccess?.();
    } catch {
      setStatus("error");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay />
        <BookingWindow className="md:max-w-2xl lg:max-w-2xl">
          <DialogTitle className="sr-only">{g.submitTitle}</DialogTitle>
          <DialogDescription className="sr-only">{g.subtitle}</DialogDescription>
          {status === "success" ? (
            <SentPanel title={g.sent} text={g.sentText}>
              <PillButton onClick={() => onOpenChange(false)} className="mt-7">
                {t.booking.close}
              </PillButton>
            </SentPanel>
          ) : (
            <BookingFrame
              label={g.submitTitle}
              currentStep={step}
              stepLabels={[g.photo, t.wizard.yourData]}
              onGoToStep={setStep}
              onNext={() => {
                if (isUploading) return;
                if (imageUrl) setStep(2);
                else setPhotoError(p => p || g.photoRequired);
              }}
              onBack={() => setStep(1)}
              onClose={() => onOpenChange(false)}
              nextLabel={isUploading ? g.uploading : t.booking.next}
              onSend={() => void handleSubmit()}
              busy={status === "submitting"}
              send={{
                label: g.submit,
                sending: g.sending,
                state: status === "submitting" ? "sending" : status === "error" ? "error" : "idle",
                note: g.sentText,
              }}
              t={t}
            >
              {step === 1 ? (
                <div className="space-y-6">
                  <StepHeader title={g.submitTitle} text={g.subtitle} />
                  <label
                    className={cn(
                      choice(!!imageUrl),
                      "relative flex min-h-[260px] cursor-pointer flex-col items-center justify-center gap-3 overflow-hidden p-5 text-center has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-cta"
                    )}
                  >
                    {imageUrl ? (
                      <img
                        src={imageUrl}
                        alt=""
                        className="h-[260px] w-full rounded-[calc(12px*var(--rs,1))] object-cover"
                      />
                    ) : (
                      <Upload className="h-8 w-8" aria-hidden="true" />
                    )}
                    <span className="text-base font-semibold" aria-live="polite">
                      {isUploading ? g.uploading : imageUrl ? g.changePhoto : g.choosePhoto}
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="sr-only"
                      disabled={isUploading}
                    />
                  </label>
                  {photoError && (
                    <p role="alert" className="text-sm text-destructive">
                      {photoError}
                    </p>
                  )}
                </div>
              ) : (
                <div className="space-y-5">
                  <StepHeader title={t.wizard.yourData} text={g.submitTitle} />
                  <Honeypot id="photo-website" value={website} onChange={setWebsite} />
                  <div className="space-y-3.5">
                    <TextField
                      id="photo-name"
                      label={g.yourName}
                      error={nameMissing && !customerName.trim() && t.validation.addName}
                      autoComplete="name"
                      maxLength={100}
                      value={customerName}
                      onChange={e => setCustomerName(e.target.value)}
                    />
                    <TextField
                      multiline
                      id="photo-caption"
                      label={g.caption}
                      maxLength={500}
                      value={caption}
                      onChange={e => setCaption(e.target.value)}
                    />
                    <div className="grid gap-3.5 sm:grid-cols-2">
                      <Field id="photo-boat" label={g.boat}>
                        <div className="relative">
                          <select
                            id="photo-boat"
                            value={boatId}
                            onChange={e => setBoatId(e.target.value)}
                            className={cn(FIELD, "appearance-none truncate pr-11")}
                          >
                            <option value="">{g.chooseBoat}</option>
                            {boats
                              .filter(b => b.isActive)
                              .map(boat => (
                                <option key={boat.id} value={boat.id}>
                                  {boat.name}
                                </option>
                              ))}
                          </select>
                          <ChevronDown
                            className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2"
                            aria-hidden="true"
                          />
                        </div>
                      </Field>
                      <TextField
                        id="photo-date"
                        label={g.tripDate}
                        type="date"
                        value={tripDate}
                        onChange={e => setTripDate(e.target.value)}
                      />
                    </div>
                  </div>
                  {status === "error" && (
                    <p role="alert" className="text-sm text-destructive">
                      {g.sendError}
                    </p>
                  )}
                </div>
              )}
            </BookingFrame>
          )}
        </BookingWindow>
      </DialogPortal>
    </Dialog>
  );
}
