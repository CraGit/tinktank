"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  getCountries,
  getCountryCallingCode,
  type CountryCode,
} from "libphonenumber-js";
import enLabels from "react-phone-number-input/locale/en";
import { cn } from "@/lib/utils";

const PRIORITY_COUNTRIES: CountryCode[] = [
  "HR",
  "SI",
  "BA",
  "RS",
  "ME",
  "MK",
  "IT",
  "DE",
  "AT",
  "HU",
];

type PhoneCountrySelectProps = {
  value: CountryCode;
  onChange: (country: CountryCode) => void;
  searchPlaceholder?: string;
  noResultsLabel?: string;
  "aria-label"?: string;
};

function countryLabel(code: CountryCode) {
  return (enLabels as Record<string, string>)[code] || code;
}

export default function PhoneCountrySelect({
  value,
  onChange,
  searchPlaceholder = "Search country…",
  noResultsLabel = "No results",
  "aria-label": ariaLabel,
}: PhoneCountrySelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listId = useId();

  const countries = useMemo(() => {
    const all = getCountries();
    const priority = PRIORITY_COUNTRIES.filter((code) => all.includes(code));
    const rest = all
      .filter((code) => !priority.includes(code))
      .sort((a, b) => countryLabel(a).localeCompare(countryLabel(b)));
    return [...priority, ...rest];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return countries;
    return countries.filter((code) => {
      const calling = getCountryCallingCode(code);
      return (
        countryLabel(code).toLowerCase().includes(q) ||
        code.toLowerCase().includes(q) ||
        `+${calling}`.includes(q) ||
        calling.includes(q)
      );
    });
  }, [countries, query]);

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
        setQuery("");
      }
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setQuery("");
      }
    };

    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    if (open) searchRef.current?.focus();
  }, [open]);

  return (
    <div ref={rootRef} className="relative shrink-0">
      <button
        type="button"
        className="flex h-full items-center gap-1.5 pl-4 pr-2 text-neutral-700 outline-none transition hover:text-brand focus-visible:text-brand"
        aria-label={ariaLabel || "Country"}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => {
          setOpen((prev) => !prev);
          setQuery("");
        }}
      >
        <span className="text-base font-semibold tabular-nums tracking-tight">
          +{getCountryCallingCode(value)}
        </span>
        <svg
          viewBox="0 0 12 8"
          className={cn(
            "h-2 w-2 text-neutral-400 transition",
            open && "rotate-180 text-brand"
          )}
          aria-hidden
        >
          <path
            d="M1 1.5L6 6.5L11 1.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open ? (
        <div className="absolute left-0 top-[calc(100%+0.5rem)] z-30 w-72 overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-lg shadow-black/8">
          <div className="border-b border-neutral-100 p-2">
            <input
              ref={searchRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={searchPlaceholder}
              className="w-full rounded-lg border border-neutral-200 bg-stone-soft px-3 py-2 text-sm outline-none focus:border-brand focus:ring-2 focus:ring-brand/20"
              autoComplete="off"
            />
          </div>
          <ul
            id={listId}
            role="listbox"
            className="max-h-56 overflow-y-auto py-1"
          >
            {filtered.length === 0 ? (
              <li className="px-3 py-2 text-sm text-neutral-500">
                {noResultsLabel}
              </li>
            ) : (
              filtered.map((code) => {
                const active = code === value;
                return (
                  <li key={code}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={active}
                      className={cn(
                        "flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm transition hover:bg-brand/5",
                        active && "bg-brand/10 font-semibold text-brand"
                      )}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => {
                        onChange(code);
                        setOpen(false);
                        setQuery("");
                      }}
                    >
                      <span className="min-w-0 truncate text-neutral-800">
                        {countryLabel(code)}
                      </span>
                      <span
                        className={cn(
                          "shrink-0 tabular-nums text-neutral-500",
                          active && "text-brand"
                        )}
                      >
                        +{getCountryCallingCode(code)}
                      </span>
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
