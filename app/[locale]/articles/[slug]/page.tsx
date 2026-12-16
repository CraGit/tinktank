import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import {
  contentfulImageUrl,
  getAllArticleSlugs,
  getArticleBySlug,
} from "@/lib/contentful";
import HeroSecondary from "@/components/HeroSecondary";
import Section from "@/components/Section";
import RichText from "@/components/RichText";
import FaqList from "@/components/FaqList";

type Props = {
  params: Promise<{ locale: string; slug: string }>;
};

export const revalidate = 1800;

export async function generateStaticParams() {
  const slugs = await getAllArticleSlugs();
  return routing.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug }))
  );
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const article = await getArticleBySlug(locale, slug);
  if (!article) return {};

  const ogImage = contentfulImageUrl(
    article.heroPozadina.fields.file.url,
    1200
  );

  return {
    title: article.metaTitle,
    description: article.metaDescription,
    openGraph: {
      title: article.metaTitle,
      description: article.metaDescription,
      images: [{ url: ogImage }],
    },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const article = await getArticleBySlug(locale, slug);
  if (!article) notFound();

  return (
    <>
      <HeroSecondary
        background={article.heroPozadina}
        title={article.heroNaslov}
      />
      <Section>
        <RichText document={article.sadrzaj} />
      </Section>
      {article.faqPitanjeOdgovori && article.faqPitanjeOdgovori.length > 1 ? (
        <Section title={article.faqNaslov} id="faq">
          <FaqList items={article.faqPitanjeOdgovori} />
        </Section>
      ) : null}
    </>
  );
}
