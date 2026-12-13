import { useState, type FormEvent } from "react";
import { ChevronDown, Eye, EyeOff } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useTranslations } from "@/lib/translations";
import { useLanguage } from "@/hooks/use-language";
import { AccountApiError, accountFetch, useSiteAccount, type SiteAccountInfo } from "@/hooks/useSiteAccount";
import { PHONE_PREFIXES, getDefaultPhonePrefixForLanguage } from "@/utils/phone-prefixes";

type Mode = "login" | "register" | "registered";
type HowHeard = "social" | "ai" | "friend" | "search" | "ad" | "press" | "other";
const HOW_HEARD: readonly HowHeard[] = ["social", "ai", "friend", "search", "ad", "press", "other"];

const selectClass =
  "h-11 w-full appearance-none truncate rounded-md border border-input bg-background pl-3 pr-10 text-base ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 md:text-sm";

// Native select, native picker on mobile, but with our own chevron: the browser one hugs the right
// edge and differs between Chrome and Safari.
function SelectBox({ children, ...props }: React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <div className="relative">
      <select {...props} className={selectClass}>
        {children}
      </select>
      <ChevronDown aria-hidden className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
    </div>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id} className="text-sm font-medium text-foreground">
        {label}
      </Label>
      {children}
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
  const t = useTranslations().account;
  const { language, localizedPath } = useLanguage();
  const { setAccount } = useSiteAccount();
  const [mode, setMode] = useState<Mode>(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phonePrefix, setPhonePrefix] = useState(() => getDefaultPhonePrefixForLanguage(language));
  const [phone, setPhone] = useState("");
  const [howHeard, setHowHeard] = useState<HowHeard>("social");
  const [noOffers, setNoOffers] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const switchMode = (next: Mode) => {
    setMode(next);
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

  async function submit(e: FormEvent) {
    e.preventDefault();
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
          marketingConsent: !noOffers,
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
      setError(errorText(err));
    } finally {
      setBusy(false);
    }
  }

  async function sendLink() {
    if (!email) return;
    setBusy(true);
    setError(null);
    try {
      await accountFetch("link", { email, language });
      setNotice(t.linkSent);
    } catch (err) {
      setError(errorText(err));
    } finally {
      setBusy(false);
    }
  }

  const passwordField = (
    <Field id="account-password" label={t.password}>
      <div className="relative">
        <Input
          id="account-password"
          type={showPassword ? "text" : "password"}
          autoComplete={mode === "register" ? "new-password" : "current-password"}
          required
          minLength={mode === "register" ? 8 : 1}
          maxLength={72}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="pr-12"
          aria-describedby={mode === "register" ? "account-password-hint" : undefined}
        />
        <button
          type="button"
          onClick={() => setShowPassword((v) => !v)}
          aria-label={showPassword ? t.hidePassword : t.showPassword}
          className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-muted-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {showPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
        </button>
      </div>
      {mode === "register" && (
        <p id="account-password-hint" className="text-xs text-muted-foreground">
          {t.passwordHint}
        </p>
      )}
    </Field>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-md overflow-y-auto p-6 sm:p-8" data-testid="account-dialog">
        {mode === "registered" ? (
          <div className="space-y-4 py-2">
            <DialogHeader>
              <DialogTitle className="font-display text-2xl">{t.registeredTitle}</DialogTitle>
              <DialogDescription className="text-base text-muted-foreground">{t.registeredBody}</DialogDescription>
            </DialogHeader>
            <Button className="w-full" onClick={() => onOpenChange(false)}>
              {t.close}
            </Button>
          </div>
        ) : (
          <form onSubmit={submit} className="space-y-5">
            <DialogHeader className="space-y-2 text-left">
              <DialogTitle className="font-display text-2xl">
                {mode === "register" ? t.registerTitle : t.loginTitle}
              </DialogTitle>
              <DialogDescription className="text-sm text-muted-foreground">
                {mode === "register" ? t.registerIntro : t.signedOutBody}
              </DialogDescription>
            </DialogHeader>

            <Field id="account-email" label={t.email}>
              <Input
                id="account-email"
                type="email"
                autoComplete="email"
                required
                maxLength={200}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Field>

            {mode === "register" && (
              <>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Field id="account-first" label={t.firstName}>
                    <Input id="account-first" autoComplete="given-name" required maxLength={100} value={firstName} onChange={(e) => setFirstName(e.target.value)} />
                  </Field>
                  <Field id="account-last" label={t.lastName}>
                    <Input id="account-last" autoComplete="family-name" required maxLength={100} value={lastName} onChange={(e) => setLastName(e.target.value)} />
                  </Field>
                </div>
                <div className="grid grid-cols-[minmax(0,9rem)_minmax(0,1fr)] gap-3">
                  <Field id="account-prefix" label={t.phonePrefix}>
                    <SelectBox id="account-prefix" value={phonePrefix} onChange={(e) => setPhonePrefix(e.target.value)}>
                      {PHONE_PREFIXES.map((p) => (
                        <option key={`${p.country}-${p.code}`} value={p.code}>
                          {p.country} {p.code}
                        </option>
                      ))}
                    </SelectBox>
                  </Field>
                  <Field id="account-phone" label={t.phone}>
                    <Input id="account-phone" type="tel" inputMode="tel" autoComplete="tel-national" required pattern="[\d\s.\-()]{6,20}" value={phone} onChange={(e) => setPhone(e.target.value)} />
                  </Field>
                </div>
              </>
            )}

            {passwordField}

            {mode === "register" && (
              <>
                <Field id="account-heard" label={t.howHeard}>
                  <SelectBox id="account-heard" value={howHeard} onChange={(e) => setHowHeard(e.target.value as HowHeard)}>
                    {HOW_HEARD.map((k) => (
                      <option key={k} value={k}>
                        {t.howHeardOptions[k]}
                      </option>
                    ))}
                  </SelectBox>
                </Field>
                <label className="flex cursor-pointer items-start gap-3 text-sm leading-snug text-foreground/80">
                  <input type="checkbox" checked={noOffers} onChange={(e) => setNoOffers(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[hsl(var(--cta))]" />
                  <span>{t.marketingOptOut}</span>
                </label>
                <label className="flex cursor-pointer items-start gap-3 text-sm leading-snug text-foreground/80">
                  <input type="checkbox" required checked={accepted} onChange={(e) => setAccepted(e.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-[hsl(var(--cta))]" />
                  <span>
                    {t.acceptPrefix}
                    <a href={localizedPath("termsConditions")} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                      {t.termsLabel}
                    </a>
                    {t.acceptMid}
                    <a href={localizedPath("privacyPolicy")} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                      {t.privacyLabel}
                    </a>
                    {t.acceptSuffix}
                  </span>
                </label>
              </>
            )}

            <div aria-live="polite" className="min-h-0 text-sm">
              {error && <p className="text-destructive">{error}</p>}
              {notice && <p className="text-foreground/80">{notice}</p>}
            </div>

            <Button type="submit" className="w-full" disabled={busy}>
              {busy ? t.working : mode === "register" ? t.submitRegister : t.submitLogin}
            </Button>

            {mode === "login" && (
              <button
                type="button"
                onClick={sendLink}
                disabled={busy || !email}
                className="w-full text-center text-sm text-foreground/80 underline underline-offset-2 hover:text-foreground disabled:no-underline disabled:opacity-50"
              >
                {t.sendLink}
              </button>
            )}

            <p className="text-center text-sm text-muted-foreground">
              {mode === "register" ? t.haveAccount : t.noAccount}{" "}
              <button
                type="button"
                onClick={() => switchMode(mode === "register" ? "login" : "register")}
                className="font-medium text-foreground underline underline-offset-2"
              >
                {mode === "register" ? t.goLogin : t.goRegister}
              </button>
            </p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
