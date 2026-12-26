import { forwardRef, useRef, useState, type FormEvent, type InputHTMLAttributes, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, ChevronDown, Eye, EyeOff, Mail, X } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { PILL_ARROW, PILL_CTA } from "@/components/page/cta";
import { Pastilla } from "@/components/titulin/Pastilla";
import { useTranslations } from "@/lib/translations";
import { useLanguage } from "@/hooks/use-language";
import { AccountApiError, accountFetch, useSiteAccount, type SiteAccountInfo } from "@/hooks/useSiteAccount";
import { cn } from "@/lib/utils";
import { PHONE_PREFIXES, flagEmojiToIso2, getDefaultPhonePrefixForLanguage } from "@/utils/phone-prefixes";

/**
 * Sign in and sign up, with the look of the school's waiting-list window: a sheet at the foot of the screen on phones,
 * photo and form from `md`, form only on a phone on its side (`bajo:`). It must always fit the viewport without scrolling:
 * that is why signing up is two short steps. Step 1 stays in the DOM during step 2, so password managers can save it.
 */
type Mode = "login" | "register" | "registered";
type HowHeard = "social" | "ai" | "friend" | "search" | "ad" | "press" | "other";
const HOW_HEARD: readonly HowHeard[] = ["social", "ai", "friend", "search", "ad", "press", "other"];

const FIELD =
  "h-[52px] w-full rounded-xl border border-input bg-background px-4 text-[16px] text-foreground transition-[border-color,box-shadow] focus:border-cta focus:outline-none focus:ring-4 focus:ring-cta/10 [@media(max-height:700px)]:h-[46px] bajo:!h-[44px]";

const CHECK = "mt-0.5 h-5 w-5 shrink-0 accent-[hsl(var(--cta))]";

function Field({ id, label, hint, children }: { id: string; label: string; hint?: string; children: ReactNode }) {
  return (
    <div className="min-w-0">
      <div className="mb-1.5 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-foreground">
          {label}
        </label>
        {hint && (
          <span id={`${id}-hint`} className="text-right text-[13px] leading-tight text-muted-foreground">
            {hint}
          </span>
        )}
      </div>
      {children}
    </div>
  );
}

const TextInput = forwardRef<HTMLInputElement, InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => <input ref={ref} {...props} className={cn(FIELD, className)} />
);
TextInput.displayName = "TextInput";

// Native select, native picker on mobile, but with our own chevron: the browser one hugs the right
// edge and differs between Chrome and Safari.
function SelectBox({ children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select {...props} className={cn(FIELD, "appearance-none truncate pr-11")}>
        {children}
      </select>
      <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2" />
    </div>
  );
}

export default function AuthDialog({
  open,
  onOpenChange,
  initialMode = "login",
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialMode?: "login" | "register";
}) {
  const { account: t, booking } = useTranslations();
  const { language, localizedPath } = useLanguage();
  const { setAccount } = useSiteAccount();
  const [mode, setMode] = useState<Mode>(initialMode);
  const [step, setStep] = useState<1 | 2>(1);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phonePrefix, setPhonePrefix] = useState(() => getDefaultPhonePrefixForLanguage(language));
  const [phone, setPhone] = useState("");
  const [howHeard, setHowHeard] = useState<HowHeard>("social");
  const [wantsOffers, setWantsOffers] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const switchMode = (next: Mode) => {
    setMode(next);
    setStep(1);
    setError(null);
    setNotice(null);
  };

  const errorText = (err: unknown) => {
    if (err instanceof AccountApiError) {
      if (err.status === 401) return t.errInvalid;
      if (err.status === 409) return t.errExists;
      if (err.status === 429) return t.errRate;
    }
    return t.errGeneric;
  };

  // With a mouse the cursor goes to the first field of the step; on touch it would open the keyboard unasked.
  const goTo = (next: 1 | 2) => {
    setStep(next);
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const id = next === 2 ? "account-phone" : "account-first";
    requestAnimationFrame(() => document.getElementById(id)?.focus());
  };

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (mode === "register" && step === 1) {
      setError(null);
      goTo(2);
      return;
    }
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      if (mode === "register") {
        const r = await accountFetch<{ account: SiteAccountInfo }>("register", {
          email,
          password,
          firstName,
          lastName,
          phonePrefix,
          phone,
          howHeard,
          marketingConsent: wantsOffers,
          acceptTerms: accepted,
          language,
        });
        setAccount(r.account);
        setPassword("");
        setMode("registered");
      } else {
        const r = await accountFetch<{ account: SiteAccountInfo }>("login", { email, password });
        setAccount(r.account);
        setPassword("");
        onOpenChange(false);
      }
    } catch (err) {
      // "That email already has an account" is about step 1: go back to where the email is.
      if (err instanceof AccountApiError && err.status === 409) setStep(1);
      setError(errorText(err));
    } finally {
      setBusy(false);
    }
  }

  async function sendLink() {
    // The browser says what is missing, in the visitor's language, next to the field.
    if (!emailRef.current?.reportValidity()) return;
    setBusy(true);
    setError(null);
    setNotice(null);
    try {
      await accountFetch("link", { email, language });
      setNotice(t.linkSent);
    } catch (err) {
      setError(errorText(err));
    } finally {
      setBusy(false);
    }
  }

  const register = mode === "register";
  // +1 and +7 belong to several countries: then the code goes alone, never the wrong country.
  const countries = PHONE_PREFIXES.filter((p) => p.code === phonePrefix);
  const iso = countries.length === 1 ? flagEmojiToIso2(countries[0].flag) : "";

  const emailField = (
    <Field id="account-email" label={t.email}>
      <TextInput
        ref={emailRef}
        id="account-email"
        type="email"
        inputMode="email"
        autoComplete="email"
        autoCapitalize="none"
        spellCheck={false}
        required
        maxLength={200}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
    </Field>
  );

  const passwordField = (
    <Field id="account-password" label={t.password} hint={register ? t.passwordHint : undefined}>
      <div className="relative">
        <TextInput
          id="account-password"
          type={showPassword ? "text" : "password"}
          autoComplete={register ? "new-password" : "current-password"}
          autoCapitalize="none"
          autoCorrect="off"
          spellCheck={false}
          required
          minLength={register ? 8 : 1}
          maxLength={72}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="pr-[56px]"
          aria-describedby={register ? "account-password-hint" : undefined}
        />
        <button
          type="button"
          onClick={() => setShowPassword((v) => !v)}
          aria-label={showPassword ? t.hidePassword : t.showPassword}
          aria-controls="account-password"
          className="absolute right-[4px] top-1/2 grid h-[44px] w-[44px] -translate-y-1/2 place-items-center rounded-lg text-muted-foreground transition-colors hover:text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-cta"
        >
          {showPassword ? <EyeOff className="h-5 w-5" aria-hidden="true" /> : <Eye className="h-5 w-5" aria-hidden="true" />}
        </button>
      </div>
    </Field>
  );

  const link = "font-medium text-foreground underline underline-offset-2";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        hideCloseButton
        data-testid="account-dialog"
        // With a mouse the cursor waits in the email; on touch the keyboard would cover half the window before it is read.
        onOpenAutoFocus={(e) => {
          if (!window.matchMedia("(pointer: fine)").matches) return;
          e.preventDefault();
          emailRef.current?.focus();
        }}
        className="z-[310] flex w-[calc(100%-2rem)] max-w-md gap-0 overflow-hidden rounded-[24px] border-0 p-0 text-foreground shadow-[0_24px_60px_-20px_rgb(0_0_0/0.45)] sm:rounded-[24px] md:max-w-[54rem] bajo:!max-w-[46rem] max-sm:bottom-0 max-sm:top-auto max-sm:w-full max-sm:max-w-none max-sm:translate-y-0 max-sm:rounded-b-none max-sm:data-[state=closed]:slide-out-to-bottom max-sm:data-[state=open]:slide-in-from-bottom max-sm:data-[state=closed]:zoom-out-100 max-sm:data-[state=open]:zoom-in-100"
      >
        <DialogClose
          aria-label={t.close}
          className="absolute right-3 top-3 z-10 grid h-[44px] w-[44px] place-items-center rounded-full bg-muted text-foreground transition-colors hover:bg-foreground/15 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </DialogClose>

        {/* From `md`: what the account is for, over one of our boats. */}
        <div className="relative isolate hidden w-[19rem] shrink-0 flex-col justify-end p-7 text-white md:flex bajo:!hidden">
          <img
            src="/images/alquiler-barco-brava-familia-cala-costa-brava.webp"
            alt=""
            decoding="async"
            className="absolute inset-0 -z-10 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-gradient-to-t from-[hsl(215_45%_12%)] via-[hsl(215_45%_12%/0.7)] via-40% to-transparent to-75%"
          />
          <p className="text-pretty font-heading text-xl font-semibold leading-snug tracking-[-0.01em]">
            {t.registerIntro}
          </p>
        </div>

        <div className="max-h-[calc(100dvh-0.5rem)] min-w-0 flex-1 overflow-y-auto overscroll-contain p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-8 [@media(max-height:700px)]:sm:py-5 bajo:!px-6 bajo:!py-3">
          {mode === "registered" ? (
            <div className="flex min-h-full flex-col justify-center pt-1">
              <span className="grid h-[56px] w-[56px] place-items-center rounded-full bg-cielo">
                <Mail className="h-6 w-6" aria-hidden="true" />
              </span>
              <DialogTitle className="mt-5 text-balance pr-[52px] font-heading text-[1.75rem] leading-[1.1] tracking-[-0.02em]">
                {t.registeredTitle}
              </DialogTitle>
              <DialogDescription className="mt-3 text-pretty text-base leading-relaxed text-muted-foreground">
                {t.registeredBody}
              </DialogDescription>
              <button type="button" className={cn(PILL_CTA, "mt-7")} onClick={() => onOpenChange(false)}>
                {t.close}
                <ArrowRight className={cn("h-[20px] w-[20px] shrink-0", PILL_ARROW)} aria-hidden="true" />
              </button>
            </div>
          ) : (
            <form onSubmit={submit}>
              <DialogTitle className="flex min-h-[36px] items-center gap-3 text-balance pr-[52px] font-heading text-2xl leading-[1.1] tracking-[-0.02em] bajo:sr-only">
                {register ? t.registerTitle : t.loginTitle}
                {register && (
                  <span className="shrink-0 text-sm font-medium tabular-nums tracking-normal text-muted-foreground">
                    {step} / 2
                  </span>
                )}
              </DialogTitle>
              {/* From `md` the photo already says it. */}
              <DialogDescription className="mt-1.5 text-pretty leading-relaxed md:sr-only bajo:!sr-only [@media(max-height:700px)]:sr-only">
                {register ? t.registerIntro : t.signedOutBody}
              </DialogDescription>

              <div className="relative mt-5 [@media(max-height:700px)]:mt-3 grid grid-cols-2 rounded-full bg-muted p-[4px] bajo:!mt-0 bajo:mr-[56px]">
                <Pastilla indice={register ? 1 : 0} total={2} margen={4} hueco={0} className="rounded-full" />
                {(["login", "register"] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    aria-pressed={mode === m}
                    onClick={() => mode !== m && switchMode(m)}
                    className={cn(
                      "relative min-h-[44px] rounded-full px-2 text-sm font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-cta",
                      mode === m ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {m === "login" ? t.submitLogin : t.submitRegister}
                  </button>
                ))}
              </div>

              <div className={cn("mt-5 grid gap-4 [@media(max-height:700px)]:mt-4 [@media(max-height:700px)]:gap-3 bajo:!mt-3 bajo:grid-cols-2 bajo:gap-3", register && step === 2 && "hidden")}>
                {register && (
                  <div className="grid grid-cols-2 gap-3 bajo:col-span-2">
                    <Field id="account-first" label={t.firstName}>
                      <TextInput id="account-first" autoComplete="given-name" required maxLength={100} value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                    </Field>
                    <Field id="account-last" label={t.lastName}>
                      <TextInput id="account-last" autoComplete="family-name" required maxLength={100} value={lastName} onChange={(e) => setLastName(e.target.value)} />
                    </Field>
                  </div>
                )}
                {emailField}
                {passwordField}
              </div>

              {register && (
                // Disabled in step 1 so its required fields do not block "Continue".
                <fieldset disabled={step === 1} className={cn("mt-5 grid min-w-0 gap-4 [@media(max-height:700px)]:mt-4 [@media(max-height:700px)]:gap-3 bajo:!mt-3 bajo:grid-cols-2 bajo:gap-3", step === 1 && "hidden")}>
                  <Field id="account-phone" label={t.phone}>
                    <div className="flex gap-2">
                      {/* The native list, under a label that fits: "ES +34". */}
                      <div className="relative flex h-[52px] shrink-0 items-center gap-1.5 rounded-xl border border-input bg-background px-3 focus-within:border-cta focus-within:ring-4 focus-within:ring-cta/10 [@media(max-height:700px)]:h-[46px] bajo:!h-[44px]">
                        <span aria-hidden="true" className="whitespace-nowrap text-[15px] tabular-nums">
                          {iso} <span className="text-muted-foreground">{phonePrefix}</span>
                        </span>
                        <ChevronDown aria-hidden="true" className="h-4 w-4 shrink-0" />
                        <select
                          aria-label={t.phonePrefix}
                          value={phonePrefix}
                          onChange={(e) => setPhonePrefix(e.target.value)}
                          className="absolute inset-0 h-full w-full cursor-pointer appearance-none text-[16px] opacity-0"
                        >
                          {PHONE_PREFIXES.map((p) => (
                            <option key={`${p.country}-${p.code}`} value={p.code}>
                              {p.country} {p.code}
                            </option>
                          ))}
                        </select>
                      </div>
                      <TextInput id="account-phone" type="tel" inputMode="tel" autoComplete="tel-national" required pattern="[\d\s.\-\(\)]{6,20}" value={phone} onChange={(e) => setPhone(e.target.value)} className="min-w-0 flex-1" />
                    </div>
                  </Field>
                    <Field id="account-heard" label={t.howHeard}>
                      <SelectBox id="account-heard" value={howHeard} onChange={(e) => setHowHeard(e.target.value as HowHeard)}>
                        {HOW_HEARD.map((k) => (
                          <option key={k} value={k}>
                            {t.howHeardOptions[k]}
                          </option>
                        ))}
                      </SelectBox>
                    </Field>
                    <div className="bajo:col-span-2 bajo:grid bajo:grid-cols-2 bajo:gap-3">
                      <label className="flex min-h-[44px] cursor-pointer items-start gap-3 py-1.5 text-sm leading-snug text-foreground/80">
                        <input type="checkbox" checked={wantsOffers} onChange={(e) => setWantsOffers(e.target.checked)} className={CHECK} />
                        <span>{t.marketingOptIn}</span>
                      </label>
                      <label className="flex min-h-[44px] cursor-pointer items-start gap-3 py-1.5 text-sm leading-snug text-foreground/80">
                        <input type="checkbox" required checked={accepted} onChange={(e) => setAccepted(e.target.checked)} className={CHECK} />
                        <span>
                          {t.acceptPrefix}
                          <a href={localizedPath("termsConditions")} target="_blank" rel="noopener noreferrer" className={link}>
                            {t.termsLabel}
                          </a>
                          {t.acceptMid}
                          <a href={localizedPath("privacyPolicy")} target="_blank" rel="noopener noreferrer" className={link}>
                            {t.privacyLabel}
                          </a>
                          {t.acceptSuffix}
                        </span>
                      </label>
                    </div>
                </fieldset>
              )}

              <div aria-live="polite" className="text-sm leading-relaxed">
                {error && <p className="mt-4 font-medium text-destructive dark:text-red-300">{error}</p>}
                {notice && (
                  <p className="mt-4 flex items-start gap-3 rounded-xl bg-cielo p-4">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    {notice}
                  </p>
                )}
              </div>

              <div className={cn("mt-5 grid gap-[10px] [@media(max-height:700px)]:mt-4 bajo:!mt-3", !register && "bajo:grid-cols-2", register && step === 2 && "grid-cols-[56px_minmax(0,1fr)]")}>
                {register && step === 2 && (
                  <button
                    type="button"
                    onClick={() => goTo(1)}
                    aria-label={booking.back}
                    title={booking.back}
                    className="grid h-[56px] w-[56px] place-items-center rounded-full border border-foreground/25 text-foreground transition-colors hover:border-foreground/50 hover:bg-foreground/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta bajo:h-[48px]"
                  >
                    <ArrowLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                )}
                <button type="submit" className={cn(PILL_CTA, "disabled:opacity-60 bajo:h-[48px]")} disabled={busy}>
                  {busy ? t.working : !register ? t.submitLogin : step === 1 ? booking.continue : t.submitRegister}
                  <ArrowRight className={cn("h-[20px] w-[20px] shrink-0", PILL_ARROW)} aria-hidden="true" />
                </button>
                {!register && (
                  <button
                    type="button"
                    onClick={sendLink}
                    disabled={busy}
                    className="flex min-h-[52px] w-full items-center justify-between gap-3 rounded-full border border-foreground/25 py-1.5 pl-[24px] pr-[20px] text-left text-[15px] font-medium leading-tight text-foreground transition-colors hover:border-foreground/50 hover:bg-foreground/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cta disabled:opacity-60 bajo:min-h-[48px]"
                  >
                    {t.sendLink}
                    <Mail className="h-[18px] w-[18px] shrink-0" aria-hidden="true" />
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
