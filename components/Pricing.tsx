"use client";

import { useTranslations } from "next-intl";
import SpotlightCard from "./react-bits/SpotlightCard";
import { cn } from "@/lib/utils";
import type { PriceTier } from "@/lib/types";

type PricingProps = {
  tiers: PriceTier[];
};

export default function Pricing({ tiers }: PricingProps) {
  const t = useTranslations("sections");

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {tiers.map((tier) => (
        <SpotlightCard
          key={tier.title}
          className={cn(
            "flex h-full flex-col p-6",
            tier.popular && "border-brand shadow-lg shadow-brand/10"
          )}
          spotlightColor={
            tier.popular ? "rgba(183, 0, 0, 0.22)" : "rgba(183, 0, 0, 0.12)"
          }
        >
          {tier.popular ? (
            <span className="absolute right-0 top-0 z-10 rounded-bl-xl bg-brand px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
              {t("popular")}
            </span>
          ) : null}

          <p
            className={cn(
              "text-xs font-bold uppercase tracking-[0.16em] text-neutral-500",
              tier.popular && "pr-24"
            )}
          >
            {tier.title}
          </p>

          <p className="mt-4 flex items-baseline gap-1 border-b border-neutral-100 pb-4 text-4xl font-black text-neutral-900">
            <span>{tier.price}</span>
            {tier.popular ? (
              <span className="text-base font-medium text-neutral-500">
                {t("perMonth")}
              </span>
            ) : null}
          </p>

          <ul className="mt-5 flex flex-1 flex-col gap-2.5">
            {tier.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2 text-sm text-neutral-600">
                <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                  <svg
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    className="h-2.5 w-2.5"
                    viewBox="0 0 24 24"
                    aria-hidden
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </span>
                {feature}
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className={cn(
              "mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold uppercase tracking-wide transition-colors",
              tier.popular
                ? "bg-brand text-white hover:bg-brand-800"
                : "bg-neutral-900 text-white hover:bg-brand"
            )}
          >
            {t("book")}
            <svg
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              className="h-4 w-4"
              viewBox="0 0 24 24"
              aria-hidden
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </a>
        </SpotlightCard>
      ))}
    </div>
  );
}
