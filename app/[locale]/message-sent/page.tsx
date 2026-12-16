import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import Section from "@/components/Section";

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("messageSent");
  return {
    title: t("metaTitle"),
    description: t("body"),
    robots: { index: false, follow: false },
  };
}

export default async function MessageSentPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("messageSent");

  return (
    <Section className="py-24 md:py-32">
      <div className="mx-auto max-w-xl text-center">
        <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900">
          {t("title")}
        </h1>
        <p className="mt-4 text-lg text-neutral-600">{t("body")}</p>
      </div>
    </Section>
  );
}
