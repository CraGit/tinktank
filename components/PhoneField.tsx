"use client";

import { useState } from "react";
import {
  AsYouType,
  getCountryCallingCode,
  isPossiblePhoneNumber,
  parsePhoneNumberFromString,
  type CountryCode,
} from "libphonenumber-js";
import PhoneCountrySelect from "./PhoneCountrySelect";
import { cn } from "@/lib/utils";

type PhoneFieldProps = {
  id?: string;
  onChange: (value: string | undefined) => void;
  searchPlaceholder?: string;
  noResultsLabel?: string;
  placeholder?: string;
  invalid?: boolean;
};

function digitsOnly(value: string) {
  return value.replace(/\D/g, "");
}

function formatNational(country: CountryCode, nationalDigits: string) {
  return new AsYouType(country).input(nationalDigits);
}

function toE164(country: CountryCode, national: string) {
  const parsed = parsePhoneNumberFromString(national, country);
  if (parsed?.number) return parsed.number;

  const digits = digitsOnly(national);
  if (!digits) return undefined;

  return parsePhoneNumberFromString(
    `+${getCountryCallingCode(country)}${digits}`
  )?.number;
}

function parseIncoming(raw: string, fallbackCountry: CountryCode) {
  const trimmed = raw.trim();
  if (!trimmed) {
    return {
      country: fallbackCountry,
      national: "",
      e164: undefined as string | undefined,
    };
  }

  if (trimmed.startsWith("+") || trimmed.startsWith("00")) {
    const normalized = trimmed.startsWith("00")
      ? `+${digitsOnly(trimmed.slice(2))}`
      : `+${digitsOnly(trimmed)}`;
    const parsed = parsePhoneNumberFromString(normalized);
    if (parsed?.country) {
      return {
        country: parsed.country,
        national: formatNational(parsed.country, parsed.nationalNumber),
        e164: parsed.number,
      };
    }
  }

  const national = formatNational(fallbackCountry, digitsOnly(trimmed));
  const nationalE164 = toE164(fallbackCountry, national);

  if (nationalE164 && isPossiblePhoneNumber(nationalE164)) {
    return {
      country: fallbackCountry,
      national,
      e164: nationalE164,
    };
  }

  // Autofill sometimes pastes 38598… without a leading +
  const digits = digitsOnly(trimmed);
  if (digits.length >= 10) {
    const asIntl = parsePhoneNumberFromString(`+${digits}`);
    if (asIntl?.country && isPossiblePhoneNumber(asIntl.number)) {
      return {
        country: asIntl.country,
        national: formatNational(asIntl.country, asIntl.nationalNumber),
        e164: asIntl.number,
      };
    }
  }

  return {
    country: fallbackCountry,
    national,
    e164: nationalE164,
  };
}

export default function PhoneField({
  id = "phone",
  onChange,
  searchPlaceholder,
  noResultsLabel,
  placeholder = "91 234 5678",
  invalid,
}: PhoneFieldProps) {
  const [country, setCountry] = useState<CountryCode>("HR");
  const [national, setNational] = useState("");

  const handleCountryChange = (nextCountry: CountryCode) => {
    const nextNational = formatNational(nextCountry, digitsOnly(national));
    setCountry(nextCountry);
    setNational(nextNational);
    onChange(toE164(nextCountry, nextNational));
  };

  const applyRaw = (raw: string) => {
    const parsed = parseIncoming(raw, country);
    setCountry(parsed.country);
    setNational(parsed.national);
    onChange(parsed.e164);
  };

  return (
    <div
      className={cn(
        "flex w-full items-center rounded-xl border bg-stone-soft transition focus-within:border-brand focus-within:ring-2 focus-within:ring-brand/20",
        invalid ? "border-brand" : "border-neutral-200"
      )}
    >
      <PhoneCountrySelect
        value={country}
        onChange={handleCountryChange}
        searchPlaceholder={searchPlaceholder}
        noResultsLabel={noResultsLabel}
      />
      <input
        id={id}
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        name="phone"
        className="min-w-0 flex-1 border-0 bg-transparent py-3 pr-4 text-neutral-900 outline-none placeholder:text-neutral-400"
        placeholder={placeholder}
        value={national}
        required
        onChange={(e) => applyRaw(e.target.value)}
        onPaste={(e) => {
          const text = e.clipboardData.getData("text");
          if (!text) return;
          e.preventDefault();
          applyRaw(text);
        }}
      />
    </div>
  );
}

export function isPhonePossible(value?: string) {
  return Boolean(value && isPossiblePhoneNumber(value));
}
