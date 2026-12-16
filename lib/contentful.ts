import { createClient } from "contentful";
import type {
  ArticleEntry,
  ArticleFields,
  ArticlesPageFields,
  HomeFields,
  LegalFields,
} from "./types";
import {
  mockArticle,
  mockArticles,
  mockArticlesPage,
  mockHome,
  mockLegal,
} from "./mock-content";

function hasContentfulEnv() {
  return Boolean(
    process.env.CONTENTFUL_SPACE_ID && process.env.CONTENTFUL_ACCESS_KEY
  );
}

function getClient() {
  const space = process.env.CONTENTFUL_SPACE_ID;
  const accessToken = process.env.CONTENTFUL_ACCESS_KEY;

  if (!space || !accessToken) {
    throw new Error("Missing Contentful environment variables");
  }

  return createClient({ space, accessToken });
}

export function assetUrl(url: string) {
  return url.startsWith("//") ? `https:${url}` : url;
}

export async function getHome(locale: string): Promise<HomeFields> {
  if (!hasContentfulEnv()) return mockHome(locale);

  const client = getClient();
  const res = await client.getEntries({
    content_type: "naslovnica",
    locale,
    limit: 1,
    include: 2,
  });

  if (!res.items[0]) {
    throw new Error("Homepage content not found in Contentful");
  }

  return res.items[0].fields as unknown as HomeFields;
}

export async function getArticles(
  locale: string,
  limit?: number
): Promise<ArticleEntry[]> {
  if (!hasContentfulEnv()) {
    const articles = mockArticles(locale);
    return limit ? articles.slice(0, limit) : articles;
  }

  const client = getClient();
  const res = await client.getEntries({
    content_type: "clanak",
    locale,
    ...(limit ? { limit } : {}),
  });

  return res.items.map((item) => ({
    fields: item.fields as unknown as ArticleFields,
  }));
}

export async function getArticleBySlug(
  locale: string,
  slug: string
): Promise<ArticleFields | null> {
  if (!hasContentfulEnv()) return mockArticle(locale, slug);

  const client = getClient();
  const res = await client.getEntries({
    content_type: "clanak",
    locale,
    "fields.slug": slug,
    limit: 1,
  } as Parameters<typeof client.getEntries>[0]);

  if (!res.items[0]) return null;
  return res.items[0].fields as unknown as ArticleFields;
}

export async function getAllArticleSlugs(): Promise<string[]> {
  if (!hasContentfulEnv()) {
    return mockArticles("hr").map((a) => a.fields.slug);
  }

  const client = getClient();
  const res = await client.getEntries({
    content_type: "clanak",
    locale: "hr",
    limit: 1000,
  });

  return res.items
    .map((item) => (item.fields as { slug?: string }).slug)
    .filter((slug): slug is string => Boolean(slug));
}

export async function getArticlesPage(
  locale: string
): Promise<ArticlesPageFields> {
  if (!hasContentfulEnv()) return mockArticlesPage(locale);

  const client = getClient();
  const res = await client.getEntries({
    content_type: "clanciStranicaSListom",
    locale,
    limit: 1,
  });

  if (!res.items[0]) {
    throw new Error("Articles page content not found in Contentful");
  }

  return res.items[0].fields as unknown as ArticlesPageFields;
}

export async function getPrivacyPolicy(locale: string): Promise<LegalFields> {
  if (!hasContentfulEnv()) return mockLegal(locale, "privacy");

  const client = getClient();
  const res = await client.getEntries({
    content_type: "privacyPolicy",
    locale,
    limit: 1,
  });

  if (!res.items[0]) {
    throw new Error("Privacy policy not found in Contentful");
  }

  return res.items[0].fields as unknown as LegalFields;
}

export async function getTermsOfUse(locale: string): Promise<LegalFields> {
  if (!hasContentfulEnv()) return mockLegal(locale, "terms");

  const client = getClient();
  const res = await client.getEntries({
    content_type: "termsOfUse",
    locale,
    limit: 1,
  });

  if (!res.items[0]) {
    throw new Error("Terms of use not found in Contentful");
  }

  return res.items[0].fields as unknown as LegalFields;
}

export function contentfulImageUrl(url: string, width = 1200) {
  const full = assetUrl(url);
  const sep = full.includes("?") ? "&" : "?";
  return `${full}${sep}w=${width}&fm=jpg&fl=progressive`;
}
