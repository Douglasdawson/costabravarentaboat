import type { ComponentProps, ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { joinFullName } from "@/lib/fullName";
import { cn } from "@/lib/utils";
import { FOCUS } from "@/components/booking/kit";
import { flagEmojiToIso2 } from "@/utils/phone-prefixes";
import CountryFlag from "@/components/booking/CountryFlag";
import type { BookingWizardProps } from "@/components/BookingWizard";

export const FIELD =
  "h-[52px] w-full rounded-xl border border-input bg-background px-4 text-[16px] text-foreground transition-[border-color,box-shadow] placeholder:text-muted-foreground focus:border-cta focus:outline-none focus:ring-4 focus:ring-cta/10";
export const FIELD_ERROR = "border-destructive ring-4 ring-destructive/15";

export function Field({
  id,
  label,
  hint,
  error,
  children,
}: {
  id: string;
  label: ReactNode;
  hint?: string;
  error?: string | false;
  children: ReactNode;
}) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 flex items-baseline gap-2 text-sm font-medium text-foreground"
      >
        {label}
      </label>
      {children}
      {error ? (
        <p id={`error-${id}`} className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      ) : hint ? (
        <p id={`hint-${id}`} className="mt-1.5 text-[13px] leading-snug text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

type TextFieldProps = {
  id: string;
  label: ReactNode;
  hint?: string;
  error?: string | false;
} & (
  | ({ multiline?: false } & ComponentProps<"input">)
  | ({ multiline: true } & ComponentProps<"textarea">)
);

/** A labelled text field with its error under it, for the forms with their own data. */
export function TextField({ id, label, hint, error, className, ...rest }: TextFieldProps) {
  const aria = {
    id,
    "aria-invalid": !!error,
    "aria-describedby": error ? `error-${id}` : hint ? `hint-${id}` : undefined,
  };
  const { multiline, ...props } = rest;
  return (
    <Field id={id} label={label} hint={hint} error={error}>
      {multiline ? (
        <textarea
          {...(props as ComponentProps<"textarea">)}
          {...aria}
          className={cn(FIELD, "block h-auto min-h-[104px] py-3", error && FIELD_ERROR, className)}
        />
      ) : (
        <input
          {...(props as ComponentProps<"input">)}
          {...aria}
          className={cn(FIELD, error && FIELD_ERROR, className)}
        />
      )}
    </Field>
  );
}

/** "(optional)" next to a label. */
export function Optional({ children }: { children: ReactNode }) {
  return <span className="text-xs font-normal text-muted-foreground">({children})</span>;
}

type ContactFieldsProps = Pick<
  BookingWizardProps,
  | "firstName"
  | "lastName"
  | "onFullNameChange"
  | "phonePrefix"
  | "setPhonePrefix"
  | "phoneNumber"
  | "setPhoneNumber"
  | "email"
  | "setEmail"
  | "showPrefixDropdown"
  | "setShowPrefixDropdown"
  | "prefixSearch"
  | "setPrefixSearch"
  | "prefixDropdownRef"
  | "filteredPrefixes"
  | "selectedPrefixInfo"
  | "showFieldError"
  | "getFieldError"
  | "handleBlur"
  | "t"
> & {
  /** Prefix of the ids: another form of the page can be in sight at the same time. */
  idPrefix?: string;
  /** What the email is for. `null` when nothing is sent to it. */
  emailHint?: string | null;
};

/** Who is asking: name, phone and email. The last step of every request form. */
export default function ContactFields({
  firstName,
  lastName,
  onFullNameChange,
  phonePrefix,
  setPhonePrefix,
  phoneNumber,
  setPhoneNumber,
  email,
  setEmail,
  showPrefixDropdown,
  setShowPrefixDropdown,
  prefixSearch,
  setPrefixSearch,
  prefixDropdownRef,
  filteredPrefixes,
  selectedPrefixInfo,
  showFieldError,
  getFieldError,
  handleBlur,
  t,
  idPrefix = "confirm",
  emailHint = t.wizard.emailHelper,
}: ContactFieldsProps) {
  const nameError = showFieldError("firstName") && getFieldError("firstName");
  const phoneError = showFieldError("phone") && getFieldError("phone");
  const emailError = showFieldError("email") && getFieldError("email");

  return (
    <section aria-label={t.wizard.yourData} className="space-y-3.5">
      <Field id={`${idPrefix}-fullname`} label={t.wizard.fullName} error={nameError}>
        <input
          type="text"
          id={`${idPrefix}-fullname`}
          value={joinFullName(firstName, lastName)}
          onChange={e => onFullNameChange(e.target.value)}
          onBlur={() => handleBlur("firstName")}
          autoComplete="name"
          maxLength={200}
          aria-required="true"
          aria-invalid={nameError ? "true" : "false"}
          aria-describedby={nameError ? `error-${idPrefix}-fullname` : undefined}
          className={cn(FIELD, nameError && FIELD_ERROR)}
        />
      </Field>

      <Field id={`${idPrefix}-phone`} label={t.wizard.phone} error={phoneError}>
        <div className="flex gap-2">
          <div className="relative shrink-0" ref={prefixDropdownRef}>
            <button
              type="button"
              onClick={() => setShowPrefixDropdown(!showPrefixDropdown)}
              onKeyDown={e => {
                if (e.key === "Escape") setShowPrefixDropdown(false);
              }}
              aria-haspopup="listbox"
              aria-expanded={showPrefixDropdown}
              aria-label={`${t.a11y.phonePrefix}: ${phonePrefix}`}
              className={cn(
                "flex h-[52px] items-center gap-2 rounded-xl border border-input bg-background pl-3.5 pr-3 text-base text-foreground transition-colors hover:border-foreground/40",
                FOCUS
              )}
            >
              {selectedPrefixInfo && (
                <CountryFlag
                  iso2={flagEmojiToIso2(selectedPrefixInfo.flag)}
                  emoji={selectedPrefixInfo.flag}
                />
              )}
              <span>{phonePrefix}</span>
              <ChevronDown
                className="chevron-fold h-4 w-4 text-muted-foreground"
                aria-hidden="true"
              />
            </button>
            {showPrefixDropdown && (
              <div className="absolute left-0 top-full z-50 mt-2 max-h-64 w-72 max-w-[calc(100vw-3rem)] overflow-y-auto rounded-[14px] border border-border bg-popover p-2 shadow-lg animate-in fade-in slide-in-from-top-1 duration-150">
                <input
                  type="text"
                  value={prefixSearch}
                  onChange={e => setPrefixSearch(e.target.value)}
                  placeholder={t.wizard.searchCountry}
                  className="sticky top-0 mb-1 h-11 w-full rounded-lg border border-input bg-background px-3 text-base text-foreground focus:border-cta focus:outline-none"
                />
                {filteredPrefixes.map(prefix => (
                  <button
                    key={`${prefix.code}-${prefix.country}`}
                    type="button"
                    onClick={() => {
                      setPhonePrefix(prefix.code);
                      setShowPrefixDropdown(false);
                      setPrefixSearch("");
                    }}
                    className="flex min-h-11 w-full items-center gap-2.5 rounded-lg px-3 text-left text-sm hover:bg-muted"
                  >
                    <CountryFlag iso2={flagEmojiToIso2(prefix.flag)} emoji={prefix.flag} />
                    <span className="font-medium">{prefix.code}</span>
                    <span className="truncate text-muted-foreground">{prefix.country}</span>
                  </button>
                ))}
              </div>
            )}
          </div>
          <input
            type="tel"
            id={`${idPrefix}-phone`}
            value={phoneNumber}
            onChange={e => setPhoneNumber(e.target.value)}
            onBlur={() => handleBlur("phone")}
            placeholder="612345678"
            autoComplete="tel"
            maxLength={15}
            aria-required="true"
            aria-invalid={phoneError ? "true" : "false"}
            aria-describedby={phoneError ? `error-${idPrefix}-phone` : undefined}
            className={cn(FIELD, "min-w-0 flex-1", phoneError && FIELD_ERROR)}
          />
        </div>
      </Field>

      <Field
        id={`${idPrefix}-email`}
        label={
          <>
            <span>{t.wizard.email}</span>
            <Optional>{t.booking.optional}</Optional>
          </>
        }
        hint={emailHint ?? undefined}
        error={emailError}
      >
        <input
          type="email"
          id={`${idPrefix}-email`}
          value={email}
          onChange={e => setEmail(e.target.value)}
          onBlur={() => handleBlur("email")}
          placeholder="email@example.com"
          autoComplete="email"
          maxLength={254}
          aria-required="false"
          aria-invalid={emailError ? "true" : "false"}
          aria-describedby={
            emailError
              ? `error-${idPrefix}-email`
              : emailHint
                ? `hint-${idPrefix}-email`
                : undefined
          }
          className={cn(FIELD, emailError && FIELD_ERROR)}
        />
      </Field>
    </section>
  );
}
