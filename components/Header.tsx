"use client";

import Image from "next/image";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import LangSwitch from "./LangSwitch";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/" as const, key: "home" as const },
  { href: { pathname: "/" as const, hash: "about" }, key: "about" as const },
  { href: { pathname: "/" as const, hash: "price" }, key: "price" as const },
  { href: { pathname: "/" as const, hash: "photos" }, key: "photos" as const },
  { href: "/articles" as const, key: "articles" as const },
  {
    href: { pathname: "/" as const, hash: "location" },
    key: "location" as const,
  },
  {
    href: { pathname: "/" as const, hash: "contact" },
    key: "contact" as const,
  },
];

export default function Header() {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);

  const linkClass =
    "text-xs font-bold uppercase tracking-[0.14em] text-neutral-800 transition-colors hover:text-brand";

  return (
    <header className="sticky top-0 z-50 border-b border-neutral-100/80 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-content items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="relative z-50 shrink-0" onClick={() => setOpen(false)}>
          <Image
            src="/images/logo/logo.svg"
            height={44}
            width={130}
            alt="TinkTank"
            priority
          />
        </Link>

        <nav
          className="hidden items-center gap-6 lg:flex"
          aria-label="Desktop Menu"
        >
          {NAV_ITEMS.map((item) => (
            <Link key={item.key} href={item.href} className={linkClass}>
              {t(item.key)}
            </Link>
          ))}
          <a
            className={linkClass}
            href="https://edukacije.tinktank.hr"
            target="_blank"
            rel="noreferrer"
          >
            {t("education")}
          </a>
          <LangSwitch />
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <LangSwitch />
          <button
            type="button"
            className="relative z-50 rounded-lg p-2 text-neutral-800"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t("closeMenu") : t("openMenu")}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              {open ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 z-40 bg-brand transition-transform duration-300 lg:hidden",
          open ? "translate-x-0" : "translate-x-full"
        )}
      >
        <nav
          className="flex h-full flex-col items-end justify-center gap-4 px-8 pt-16"
          aria-label="Mobile Menu"
          onClick={() => setOpen(false)}
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className="text-2xl font-extrabold uppercase tracking-wide text-white"
            >
              {t(item.key)}
            </Link>
          ))}
          <a
            className="text-2xl font-extrabold uppercase tracking-wide text-white"
            href="https://edukacije.tinktank.hr"
            target="_blank"
            rel="noreferrer"
          >
            {t("education")}
          </a>
        </nav>
      </div>
    </header>
  );
}
