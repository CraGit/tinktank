"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { Country } from "react-phone-number-input";
import { getCountryCallingCode } from "react-phone-number-input";
import { cn } from "@/lib/utils";

type CountryOption = {
  value?: Country;
  label: string;
  divider?: boolean;
};

type PhoneCountrySelectProps = {
  value?: Country;
  onChange: (country?: Country) => void;
  options: CountryOption[];
  disabled?: boolean;
  readOnly?: boolean;
  name?: string;
  iconComponent?: React.ElementType;
  className?: string;
  onFocus?: (event: React.FocusEvent<HTMLElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLElement>) => void;
  "aria-label"?: string;
  searchPlaceholder?: string;
  noResultsLabel?: string;
};

export default function PhoneCountrySelect({
  value,
  onChange,
  options,
  disabled,
  readOnly,
  name,
  className,
  onFocus,
  onBlur,
  "aria-label": ariaLabel,
  searchPlaceholder = "Search country…",
  noResultsLabel = "No results",
}: PhoneCountrySelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listId = useId();

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return options.filter((option) => {
      if (option.divider || !option.value) return false;
      if (!q) return true;
      const code = getCountryCallingCode(option.value);
      return (
        option.label.toLowerCase().includes(q) ||
        option.value.toLowerCase().includes(q) ||
        `+${code}`.includes(q) ||
        code.includes(q)
      );
    });
  }, [options, query]);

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
    if (open) {
      searchRef.current?.focus();
    }
  }, [open]);

  const toggle = () => {
    if (disabled || readOnly) return;
    setOpen((prev) => !prev);
    setQuery("");
  };

  return (
    <div ref={rootRef} className={cn("relative shrink-0", className)}>
      {name ? <input type="hidden" name={name} value={value || ""} /> : null}

      <button
        type="button"
        className="flex h-full items-center gap-1.5 pl-4 pr-2 text-neutral-700 outline-none transition hover:text-brand focus-visible:text-brand disabled:cursor-not-allowed disabled:opacity-60"
        aria-label={ariaLabel || "Country"}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        disabled={disabled || readOnly}
        onClick={toggle}
        onFocus={onFocus}
        onBlur={onBlur}
      >
        <span className="text-base font-semibold tabular-nums tracking-tight">
          {value ? `+${getCountryCallingCode(value)}` : "+"}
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
              filtered.map((option) => {
                const active = option.value === value;
                const code = option.value
                  ? getCountryCallingCode(option.value)
                  : "";
                return (
                  <li key={option.value}>
                    <button
                      type="button"
                      role="option"
                      aria-selected={active}
                      className={cn(
                        "flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm transition hover:bg-brand/5",
                        active && "bg-brand/10 font-semibold text-brand"
                      )}
                      onClick={() => {
                        onChange(option.value);
                        setOpen(false);
                        setQuery("");
                      }}
                    >
                      <span className="min-w-0 truncate text-neutral-800">
                        {option.label}
                      </span>
                      <span
                        className={cn(
                          "shrink-0 tabular-nums text-neutral-500",
                          active && "text-brand"
                        )}
                      >
                        +{code}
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
