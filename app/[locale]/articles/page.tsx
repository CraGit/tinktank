import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import {
  contentfulImageUrl,
  getArticles,
  getArticlesPage,
} from "@/lib/contentful";
import HeroSecondary from "@/components/HeroSecondary";
import Section from "@/components/Section";
import ArticleCard from "@/components/ArticleCard";

type Props = {
  params: Promise<{ locale: string }>;
};

export const revalidate = 1800;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const page = await getArticlesPage(locale);
  const ogImage = contentfulImageUrl(page.heroPozadina.fields.file.url, 1200);

  return {
    title: page.metaTitle,
    description: page.metaDescription,
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      images: [{ url: ogImage }],
    },
  };
}

export default async function ArticlesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [page, articles] = await Promise.all([
    getArticlesPage(locale),
    getArticles(locale),
  ]);

  return (
    <>
      <HeroSecondary
        background={page.heroPozadina}
        title={page.heroNaslov}
      />
      <Section>
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <ArticleCard
              key={article.fields.slug}
              image={article.fields.heroPozadina.fields.file.url}
              title={article.fields.heroNaslov}
              slug={article.fields.slug}
              description={article.fields.kratkiOpis}
              alt={article.fields.heroPozadina.fields.title}
            />
          ))}
        </div>
      </Section>
    </>
  );
}
