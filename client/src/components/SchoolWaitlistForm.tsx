import { SendContent } from "@/components/ui/click-effects";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { SiWhatsapp } from "@/components/icons/BrandIcons";
import { PillButton } from "@/components/ui/pill-button";
import { getAttribution } from "@/utils/attribution";
import type { SchoolHubCopy } from "@shared/escolaNauticaHub";
import type { SchoolHubLang } from "@shared/i18n-routes";

type Status = "idle" | "submitting" | "success" | "error";
type FieldName = "name" | "email" | "phone" | "consent";

const WHATSAPP_URL = "https://wa.me/34611500372";

const INPUT =
  "block min-h-11 w-full rounded-lg border border-border bg-background px-3 py-2.5 text-base text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-2 focus:ring-ring aria-[invalid=true]:border-destructive";
const LABEL = "mb-1.5 block text-sm font-medium text-foreground";
const ERROR_TEXT = "mt-1.5 text-sm text-destructive";

const EMAIL_SHAPE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** `?ref=` of the school's invite link, trimmed to the 20 characters its list accepts. */
function refFromUrl(): string {
  try {
    return (new URLSearchParams(window.location.search).get("ref") ?? "").trim().slice(0, 20);
  } catch {
    return "";
  }
}

const clip = (v: string | undefined | null): string | undefined =>
  v ? v.slice(0, 100) : undefined;

/**
 * `utm_*` of the hub's OWN url: the school's invite links land here with `?ref=CODE&utm_*`, and its
 * old landing now redirects here keeping the whole query. They win over the stored first-touch
 * attribution, which is only the fallback (a visit that arrived without a query).
 */
function utmFromUrl() {
  try {
    const q = new URLSearchParams(window.location.search);
    const get = (k: string) => clip(q.get(k)?.trim());
    return {
      utmSource: get("utm_source"),
      utmMedium: get("utm_medium"),
      utmCampaign: get("utm_campaign"),
      utmContent: get("utm_content"),
    };
  } catch {
    return {};
  }
}

/**
 * Waiting list of Escola Nàutica Blanes. Posts to /api/school-waitlist (the server forwards it to the
 * school's own list and emits the GA4 lead: the browser sends no analytics event of its own, so nothing
 * is counted twice). The school is not authorised yet, so this is the only action of the hub and it sells
 * nothing: no price, no seat, no payment. Born on a light card (it sits on the navy band).
 */
export function SchoolWaitlistForm({
  copy,
  language,
  privacyHref,
}: {
  copy: SchoolHubCopy["form"];
  language: SchoolHubLang;
  privacyHref: string;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [ref, setRef] = useState(refFromUrl);
  const [urlUtm] = useState(utmFromUrl); // read once, at mount, before any client navigation can drop the query
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot: empty for real people
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [refApplied, setRefApplied] = useState<boolean | null>(null);
  const [code, setCode] = useState<string | null>(null);
  const successRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === "success") successRef.current?.focus();
  }, [status]);

  const validate = (): Partial<Record<FieldName, string>> => {
    const found: Partial<Record<FieldName, string>> = {};
    if (name.trim().length < 2) found.name = copy.errors.name;
    if (!EMAIL_SHAPE.test(email.trim())) found.email = copy.errors.email;
    if (phone.trim().length > 30) found.phone = copy.errors.phone;
    if (!consent) found.consent = copy.errors.consent;
    return found;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "submitting") return;
    const found = validate();
    setErrors(found);
    setFormError(null);
    const first = (["name", "email", "phone", "consent"] as const).find(f => found[f]);
    if (first) {
      document.getElementById(`school-${first}`)?.focus();
      return;
    }

    setStatus("submitting");
    const attribution = getAttribution();
    try {
      const res = await fetch("/api/school-waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          ref: ref.trim(),
          consent: true,
          language,
          utmSource: urlUtm.utmSource ?? clip(attribution.utmSource),
          utmMedium: urlUtm.utmMedium ?? clip(attribution.utmMedium),
          utmCampaign: urlUtm.utmCampaign ?? clip(attribution.utmCampaign),
          utmContent: urlUtm.utmContent,
          website,
        }),
      });
      if (res.ok) {
        const body = (await res.json().catch(() => ({}))) as {
          refApplied?: boolean | null;
          code?: string | null;
        };
        setRefApplied(typeof body.refApplied === "boolean" ? body.refApplied : null);
        setCode(typeof body.code === "string" && body.code ? body.code : null);
        setStatus("success");
        return;
      }
      const body = (await res.json().catch(() => ({}))) as { code?: string };
      setFormError(
        res.status === 429 || body.code === "too_many" ? copy.errors.tooMany : copy.errors.send
      );
      setStatus("error");
    } catch {
      setFormError(copy.errors.send);
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="py-4 text-center sm:py-8" data-testid="school-waitlist-success">
        <CheckCircle2 className="mx-auto mb-4 h-10 w-10 text-success" aria-hidden="true" />
        <h3
          ref={successRef}
          tabIndex={-1}
          className="font-heading text-xl font-semibold leading-snug text-foreground text-balance focus:outline-none"
        >
          {copy.success.title}
        </h3>
        <p className="mx-auto mt-3 max-w-sm text-base font-medium leading-relaxed text-foreground text-pretty">
          {copy.success.earlyBird}
        </p>
        {code && (
          <>
            <p className="mx-auto mt-4 max-w-sm text-base leading-relaxed text-muted-foreground text-pretty">
              {copy.success.yourCode}
            </p>
            <p
              className="mx-auto mt-3 inline-block select-all rounded-lg border border-border bg-muted px-4 py-2 font-mono text-lg font-semibold tracking-wider text-foreground"
              data-testid="school-waitlist-code"
            >
              {code}
            </p>
          </>
        )}
        <p className="mx-auto mt-4 max-w-sm text-base leading-relaxed text-muted-foreground text-pretty">
          {copy.success.body}
        </p>
        {refApplied === false && (
          <p className="mx-auto mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground text-pretty">
            {copy.success.refNotApplied}
          </p>
        )}
      </div>
    );
  }

  const describe = (field: FieldName) => (errors[field] ? `school-${field}-error` : undefined);

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-4"
      data-testid="school-waitlist-form"
    >
      {/* Honeypot: off-screen and out of the tab order, never display:none (some bots skip those). */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="school-website">Website</label>
        <input
          id="school-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={e => setWebsite(e.target.value)}
        />
      </div>

      <div>
        <label htmlFor="school-name" className={LABEL}>
          {copy.name}
        </label>
        <input
          id="school-name"
          type="text"
          autoComplete="name"
          maxLength={120}
          value={name}
          onChange={e => setName(e.target.value)}
          aria-invalid={errors.name ? true : undefined}
          aria-describedby={describe("name")}
          className={INPUT}
        />
        {errors.name && (
          <p id="school-name-error" className={ERROR_TEXT}>
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="school-email" className={LABEL}>
          {copy.email}
        </label>
        <input
          id="school-email"
          type="email"
          inputMode="email"
          autoComplete="email"
          maxLength={254}
          value={email}
          onChange={e => setEmail(e.target.value)}
          aria-invalid={errors.email ? true : undefined}
          aria-describedby={describe("email")}
          className={INPUT}
        />
        {errors.email && (
          <p id="school-email-error" className={ERROR_TEXT}>
            {errors.email}
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="school-phone" className={LABEL}>
            {copy.phone} <span className="font-normal text-muted-foreground">{copy.optional}</span>
          </label>
          <input
            id="school-phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={30}
            value={phone}
            onChange={e => setPhone(e.target.value)}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describe("phone")}
            className={INPUT}
          />
          {errors.phone && (
            <p id="school-phone-error" className={ERROR_TEXT}>
              {errors.phone}
            </p>
          )}
        </div>
        <div>
          <label htmlFor="school-ref" className={LABEL}>
            {copy.ref} <span className="font-normal text-muted-foreground">{copy.optional}</span>
          </label>
          <input
            id="school-ref"
            type="text"
            autoComplete="off"
            autoCapitalize="characters"
            maxLength={20}
            value={ref}
            onChange={e => setRef(e.target.value)}
            className={INPUT}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="school-consent"
          className="flex min-h-11 cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted-foreground"
        >
          <input
            id="school-consent"
            type="checkbox"
            checked={consent}
            onChange={e => setConsent(e.target.checked)}
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={describe("consent")}
            className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[hsl(var(--cta))]"
          />
          <span>
            {copy.consent}{" "}
            <a
              href={privacyHref}
              target="_blank"
              rel="noopener"
              className="font-medium text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground"
            >
              {copy.privacyLink}
            </a>
          </span>
        </label>
        {errors.consent && (
          <p id="school-consent-error" className={ERROR_TEXT}>
            {errors.consent}
          </p>
        )}
      </div>

      <div aria-live="polite">
        {formError && (
          <div
            role="alert"
            className="rounded-xl border border-destructive/40 bg-destructive/5 p-4 text-sm leading-relaxed text-foreground"
          >
            <p>{formError}</p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener"
              className="mt-3 inline-flex min-h-11 items-center gap-2 font-medium underline decoration-border underline-offset-4 hover:decoration-foreground"
            >
              <SiWhatsapp className="h-4 w-4" aria-hidden="true" />
              {copy.whatsapp}
            </a>
          </div>
        )}
      </div>

      <PillButton
        tone="dark"
        type="submit"
        disabled={status === "submitting"}
        className="sm:w-full"
        data-testid="school-waitlist-submit"
        content={
          <SendContent
            state={status === "submitting" ? "sending" : formError ? "error" : "idle"}
            label={copy.submit}
            sending={copy.submitting}
          />
        }
      >
        {status === "submitting" ? copy.submitting : copy.submit}
      </PillButton>
    </form>
  );
}

export default SchoolWaitlistForm;
