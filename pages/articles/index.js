import { createClient } from "contentful";
import HeroSecondary from "../../components/HeroSecondary";
import Section from "../../components/Section";
import ArticleCard from "../../components/ArticleCard";

export default function ArticlesPage({ stranica, clanci }) {
  const { heroPozadina, heroNaslov } = stranica;
  console.log(clanci);
  return (
    <>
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
    revalidate: 30,
    props: {
      stranica: stranica.items[0].fields,
      clanci: clanci.items,
    },
  };
}
