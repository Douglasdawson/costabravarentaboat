import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/hooks/use-language";
import { useTranslations } from "@/lib/translations";
import { splitFullName } from "@/lib/fullName";
import { isValidEmail, validatePhone, validateRequired } from "@/utils/booking-validation";
import {
  PHONE_PREFIXES,
  filterPhonePrefixes,
  findPrefixByCode,
  getDefaultPhonePrefixForLanguage,
} from "@/utils/phone-prefixes";

/** Name, phone and email of a request: `fields` goes into <ContactFields>, `person` into what is sent. */
export function useContactFields(idPrefix = "confirm") {
  const { language } = useLanguage();
  const t = useTranslations();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phonePrefix, setPhonePrefix] = useState(getDefaultPhonePrefixForLanguage(language));
  const [showPrefixDropdown, setShowPrefixDropdown] = useState(false);
  const [prefixSearch, setPrefixSearch] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const prefixDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!showPrefixDropdown) return;
    const close = (e: MouseEvent) => {
      if (!prefixDropdownRef.current?.contains(e.target as Node)) setShowPrefixDropdown(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [showPrefixDropdown]);

  const getFieldError = (field: string): string => {
    const v = t.validation;
    if (field === "firstName") return validateRequired(firstName) ? (v.addName ?? v.required) : "";
    if (field === "email") return !email.trim() || isValidEmail(email) ? "" : v.invalidEmail;
    if (field === "phone") {
      const error = validatePhone(phoneNumber);
      if (error === "required") return v.addPhone ?? v.required;
      return error ? v.invalidPhone : "";
    }
    return "";
  };
  const showFieldError = (field: string) => !!touched[field] && !!getFieldError(field);
  const handleBlur = (field: string) => setTouched(prev => ({ ...prev, [field]: true }));

  /** True if it can be sent. Otherwise it shows what is missing and goes to the first of them. */
  const check = (): boolean => {
    const wrong = ["firstName", "phone", "email"].find(getFieldError);
    if (!wrong) return true;
    setTouched({ firstName: true, phone: true, email: true });
    document.getElementById(`${idPrefix}-${wrong === "firstName" ? "fullname" : wrong}`)?.focus();
    return false;
  };

  return {
    check,
    person: {
      firstName: firstName.trim(),
      lastName: lastName.trim() || "-",
      phonePrefix,
      phoneNumber: phoneNumber.trim(),
      email: email.trim() || undefined,
    },
    showFieldError,
    getFieldError,
    handleBlur,
    fields: {
      idPrefix,
      firstName,
      lastName,
      onFullNameChange: (value: string) => {
        const name = splitFullName(value);
        setFirstName(name.firstName);
        setLastName(name.lastName);
      },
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
      filteredPrefixes: filterPhonePrefixes(PHONE_PREFIXES, prefixSearch),
      selectedPrefixInfo: findPrefixByCode(phonePrefix),
      showFieldError,
      getFieldError,
      handleBlur,
      t,
    },
  };
}
