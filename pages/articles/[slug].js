import { createClient } from "contentful";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";
import { INLINES, BLOCKS } from "@contentful/rich-text-types";
import HeroSecondary from "../../components/HeroSecondary";
import Link from "next/link";
import Head from "next/head";
import Section from "../../components/Section";
import Image from "next/image";
import { useRouter } from "next/router";
import FaqList from "../../components/FaqList";

const client = createClient({
  space: process.env.CONTENTFUL_SPACE_ID,
  accessToken: process.env.CONTENTFUL_ACCESS_KEY,
});

export default function BlogPage({ blog }) {
  const {
    metaTitle,
    metaDescription,
    heroNaslov,
    heroPozadina,
    sadrzaj,
    faqNaslov,
    faqPitanjeOdgovori,
  } = blog;
  const router = useRouter();
  const options = {
    renderNode: {
      [INLINES.HYPERLINK]: (node, children) => {
        return (
          <Link href={node.data.uri}>
            <a>{children}</a>
          </Link>
        );
      },
    },
    renderNode: {
      [BLOCKS.EMBEDDED_ASSET]: (node, children) => {
        return (
          <div className="flex justify-center items-center my-2">
            <Image
              src={`https:${node.data.target.fields.file.url}`}
              height={300}
              width={500}
              className="rounded-lg"
              alt={node.data.target.fields.title}
            />
          </div>
        );
      },
    },
  };
  console.log(blog);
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
        <div className="flex flex-col">
          <div className="prose md:leading-7 prose-p:my-0 prose-headings:my-6 max-w-none prose-p:text-justify text-lg prose-headings:text-red-700">
            {documentToReactComponents(sadrzaj, options)}
          </div>
        </div>
      </Section>
      {/* FAQ
       */}
      {faqPitanjeOdgovori && faqPitanjeOdgovori.length > 1 && (
        <Section naslov={faqNaslov} id="faq">
          <FaqList faqList={faqPitanjeOdgovori} />
        </Section>
      )}
    </>
  );
}

export async function getStaticProps({ locale, params }) {
  const blogs = await client.getEntries({
    content_type: "clanak",
    "fields.slug": params.slug,
    locale,
  });

  return {
    revalidate: 1800,
    props: {
      blog: blogs.items[0].fields,
    },
  };
}

export const getStaticPaths = async () => {
  const res = await client.getEntries({
    content_type: "clanak",
  });

  const pathsHr = res.items.map((item) => {
    return { params: { slug: item.fields.slug }, locale: "hr" };
  });
  const pathsEn = res.items.map((item) => {
    return { params: { slug: item.fields.slug }, locale: "en" };
  });
  const paths = pathsHr.concat(pathsEn);
  return {
    paths,
    fallback: "blocking",
  };
};
