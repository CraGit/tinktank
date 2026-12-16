"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { usePathname, Link } from "@/i18n/navigation";

export default function LangSwitch() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations("lang");
  const nextLocale = locale === "en" ? "hr" : "en";

  return (
    <Link
      href={pathname}
      locale={nextLocale}
      className="flex h-10 w-10 items-center justify-center rounded-full transition-opacity hover:opacity-80"
      aria-label={t("switch")}
    >
      <Image
        src={locale === "en" ? "/images/flags/hr.svg" : "/images/flags/en.svg"}
        alt={t("switch")}
        height={22}
        width={22}
      />
    </Link>
  );
}
