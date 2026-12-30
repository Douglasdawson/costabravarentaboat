import { SendContent } from "@/components/ui/click-effects";
import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { useLanguage } from "@/hooks/use-language";
import { useTranslations } from "@/lib/translations";
import { getAttribution } from "@/utils/attribution";
import { trackEvent } from "@/utils/analytics";
import {
  PHONE_PREFIXES,
  flagEmojiToIso2,
  getDefaultPhonePrefixForLanguage,
} from "@/utils/phone-prefixes";

type SubmitStatus = "idle" | "submitting" | "success" | "error";

interface BoatClubWaitlistModalProps {
  open: boolean;
  /** Plan to preselect (index in [...plans, offSeason]); -1 leaves the choice as it was. */
  plan?: number;
  onClose: () => void;
}

const CTA_CLASS =
  "inline-flex items-center justify-center gap-2 rounded-full bg-cta text-cta-foreground hover:bg-cta/90 font-semibold btn-elevated transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cta focus-visible:ring-offset-2 disabled:opacity-60 disabled:pointer-events-none";

const inputClass =
  "w-full rounded-lg border border-border bg-background px-3 py-3 text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring";

/**
 * Pre-launch waitlist for the Boat Club. It reuses /api/booking-inquiries (same CRM list and
 * owner notification as the jet ski requests): the boat id is a free string, so the capacity
 * guard lets it through. The licence answer and chosen plan travel in `notes`, in Spanish,
 * because the owner reads the CRM, not the visitor's language.
 */
export default function BoatClubWaitlistModal({
  open,
  plan = -1,
  onClose,
}: BoatClubWaitlistModalProps) {
  const { language, localizedPath } = useLanguage();
  const t = useTranslations();
  const w = t.boatClubPage.waitlist;
  const plans = [...t.boatClubPage.plans, t.boatClubPage.offSeason];

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phonePrefix, setPhonePrefix] = useState(getDefaultPhonePrefixForLanguage(language));
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [hasLicense, setHasLicense] = useState<"yes" | "no" | null>(null);
  const [planIndex, setPlanIndex] = useState(-1);
  const [website, setWebsite] = useState(""); // honeypot
  const [status, setStatus] = useState<SubmitStatus>("idle");

  useEffect(() => {
    if (open && plan >= 0) setPlanIndex(plan);
  }, [open, plan]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;
    if (!firstName.trim() || phoneNumber.trim().length < 6) {
      setStatus("error");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/booking-inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          boatId: "boat-club",
          boatName: "Costa Brava Boat Club",
          bookingDate: "Lista de espera",
          duration: planIndex >= 0 ? (plans[planIndex]?.name ?? "") : "Plan sin decidir",
          numberOfPeople: 1,
          firstName: firstName.trim(),
          lastName: lastName.trim() || "-",
          phonePrefix,
          phoneNumber: phoneNumber.trim(),
          email: email.trim() || undefined,
          source: "boat_club_waitlist",
          language,
          ...getAttribution(),
          website, // honeypot, empty for real users
          notes: `[BOAT CLUB, lista de espera] Plan: ${planIndex >= 0 ? plans[planIndex]?.name : "sin decidir"} · Licencia de Navegación Básica: ${hasLicense === null ? "sin contestar" : hasLicense === "yes" ? "sí" : "todavía no"} · Idioma: ${language}`,
        }),
      });
      if (!res.ok) throw new Error("submit failed");
      trackEvent("boat_club_waitlist_submit", {
        plan: planIndex >= 0 ? (plans[planIndex]?.name ?? "") : "none",
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  return (
    <Dialog open={open} onOpenChange={o => !o && onClose()}>
      <DialogContent className="w-[calc(100%-2rem)] max-w-md max-h-[90vh] overflow-y-auto overflow-x-hidden">
        {status === "success" ? (
          <div role="status" className="py-6 text-center">
            <CheckCircle2 className="mx-auto mb-4 h-12 w-12 text-[hsl(var(--ring))]" />
            <DialogTitle className="mb-2 font-heading text-2xl font-bold text-foreground">
              {w.successTitle}
            </DialogTitle>
            <DialogDescription className="text-base">{w.successText}</DialogDescription>
            <button
              type="button"
              onClick={onClose}
              className={`${CTA_CLASS} mt-6 min-h-11 px-8 text-sm`}
            >
              {w.close}
            </button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle className="font-heading text-xl font-bold text-foreground">
                {w.title}
              </DialogTitle>
              <DialogDescription>{w.intro}</DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div className="hidden" aria-hidden="true">
                <label htmlFor="bc-website">Website</label>
                <input
                  id="bc-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={website}
                  onChange={e => setWebsite(e.target.value)}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="bc-firstname"
                    className="mb-1 block text-sm font-medium text-muted-foreground"
                  >
                    {w.firstName}
                  </label>
                  <input
                    id="bc-firstname"
                    className={inputClass}
                    value={firstName}
                    onChange={e => setFirstName(e.target.value)}
                    autoComplete="given-name"
                  />
                </div>
                <div>
                  <label
                    htmlFor="bc-lastname"
                    className="mb-1 block text-sm font-medium text-muted-foreground"
                  >
                    {w.lastName}
                  </label>
                  <input
                    id="bc-lastname"
                    className={inputClass}
                    value={lastName}
                    onChange={e => setLastName(e.target.value)}
                    autoComplete="family-name"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="bc-phone"
                  className="mb-1 block text-sm font-medium text-muted-foreground"
                >
                  {w.phone}
                </label>
                <div className="flex gap-2">
                  <select
                    aria-label={w.phone}
                    className="w-24 flex-shrink-0 rounded-lg border border-border bg-background px-2 py-3 text-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring"
                    value={phonePrefix}
                    onChange={e => setPhonePrefix(e.target.value)}
                  >
                    {PHONE_PREFIXES.map(p => (
                      <option key={`${p.code}-${p.country}`} value={p.code}>
                        {p.code} {flagEmojiToIso2(p.flag)}
                      </option>
                    ))}
                  </select>
                  <input
                    id="bc-phone"
                    className={`${inputClass} min-w-0`}
                    type="tel"
                    inputMode="tel"
                    value={phoneNumber}
                    onChange={e => setPhoneNumber(e.target.value)}
                    autoComplete="tel-national"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="bc-email"
                  className="mb-1 block text-sm font-medium text-muted-foreground"
                >
                  {w.email}
                </label>
                <input
                  id="bc-email"
                  className={inputClass}
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  autoComplete="email"
                />
              </div>

              <fieldset>
                <legend className="mb-1.5 block text-sm font-medium text-muted-foreground">
                  {w.license}
                </legend>
                <div className="grid grid-cols-2 gap-2">
                  {(["yes", "no"] as const).map(v => (
                    <label
                      key={v}
                      className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2.5 pointer-coarse:min-h-11 transition-colors ${
                        hasLicense === v
                          ? "border-cta bg-cta/5"
                          : "border-border hover:border-cta/50"
                      }`}
                    >
                      <input
                        type="radio"
                        name="bc-license"
                        value={v}
                        checked={hasLicense === v}
                        onChange={() => setHasLicense(v)}
                        className="accent-cta"
                      />
                      <span className="text-sm font-medium text-foreground">
                        {v === "yes" ? w.licenseYes : w.licenseNo}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <label
                  htmlFor="bc-plan"
                  className="mb-1 block text-sm font-medium text-muted-foreground"
                >
                  {w.planLabel}
                </label>
                <select
                  id="bc-plan"
                  className={inputClass}
                  value={planIndex}
                  onChange={e => setPlanIndex(Number(e.target.value))}
                >
                  <option value={-1}>{w.planAny}</option>
                  {plans.map((p, i) => (
                    <option key={p.name} value={i}>
                      {p.name} ({p.price} {p.per})
                    </option>
                  ))}
                </select>
              </div>

              {status === "error" && (
                <p role="alert" className="text-sm text-destructive">
                  {w.error}
                </p>
              )}

              <button
                type="submit"
                disabled={status === "submitting"}
                className={`${CTA_CLASS} min-h-12 w-full px-8 text-base`}
              >
                <SendContent
                  state={
                    status === "submitting" ? "sending" : status === "error" ? "error" : "idle"
                  }
                  label={w.submit}
                  sending={w.submitting}
                />
              </button>
              <p className="text-center text-xs text-muted-foreground">
                {w.privacy}{" "}
                <a
                  href={localizedPath("privacyPolicy")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-foreground focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {w.privacyLink}
                </a>
              </p>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
