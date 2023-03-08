import { createClient } from "contentful";
import HeroSecondary from "../../components/HeroSecondary";
import Section from "../../components/Section";
import ArticleCard from "../../components/ArticleCard";
import Head from "next/head";

export default function ArticlesPage({ stranica, clanci }) {
  const { heroPozadina, heroNaslov, metaTitle, metaDescription } = stranica;
  console.log(clanci);
  return (
    <>
      <Head>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />

        <meta property="og:title" content={metaTitle} />
        <meta
          property="og:image"
          content="https://tinktank.hr/_next/image?url=https%3A%2F%2Fimages.ctfassets.net%2F4mlhun5iurl4%2F2vMSR4XzsaMjHSMWQvW6AF%2Ff79ac3cbc658683ee22be10696d0c614%2FDSC01540.jpg&w=750&q=75"
        />
        <meta property="og:description" content={metaDescription} />
      </Head>
      <HeroSecondary heroNaslov={heroNaslov} background={heroPozadina} />
      <Section>
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {clanci.map((clanak) => (
            <ArticleCard
              key={clanak.fields.slug}
              image={clanak.fields.heroPozadina.fields.file.url}
              title={clanak.fields.heroNaslov}
              slug={clanak.fields.slug}
              description={clanak.fields.kratkiOpis}
              alt={clanak.fields.heroPozadina.fields.title}
            />
          ))}
        </div>
      </Section>
    </>
  );
}

export async function getStaticProps({ locale }) {
  const client = createClient({
    space: process.env.CONTENTFUL_SPACE_ID,
    accessToken: process.env.CONTENTFUL_ACCESS_KEY,
  });
  const stranica = await client.getEntries({
    content_type: "clanciStranicaSListom",
    locale,
  });
  const clanci = await client.getEntries({
    content_type: "clanak",
    locale,
  });

  return {
    revalidate: 1800,
    props: {
      stranica: stranica.items[0].fields,
      clanci: clanci.items,
    },
  };
}
