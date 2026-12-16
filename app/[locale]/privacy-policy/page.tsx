import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { getPrivacyPolicy } from "@/lib/contentful";
import Section from "@/components/Section";
import RichText from "@/components/RichText";

type Props = {
  params: Promise<{ locale: string }>;
};

export const revalidate = 86400;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const page = await getPrivacyPolicy(locale);
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
    },
  };
}

export default async function PrivacyPolicyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const page = await getPrivacyPolicy(locale);

  return (
    <Section className="pt-10">
      <h1 className="mb-8 text-center text-3xl font-extrabold tracking-tight sm:text-4xl">
        {page.naslov}
      </h1>
      <RichText
        document={page.sadrzaj}
        className="prose max-w-none prose-headings:my-6 prose-p:my-3 prose-p:text-justify md:leading-7"
      />
    </Section>
  );
}
