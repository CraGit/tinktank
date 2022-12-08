import Head from "next/head";
import Link from "next/link";
import { createClient } from "contentful";
import Section from "../components/Section";
import { useRouter } from "next/router";

export default function Promo({ home }) {
  console.log(home);
  const { aboutAmenities } = home;
  const router = useRouter();
  return (
    <div>
      <Head>
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <main>
        <section className="text-gray-600 body-font overflow-hidden">
          <div className="container px-5 py-12 mx-auto">
            <div className="lg:w-4/5 mx-auto flex flex-wrap">
              <img
                alt="ecommerce"
                className="lg:w-1/2 w-full lg:h-auto h-64 object-cover object-center rounded"
                src="https://dummyimage.com/400x400"
              />
              <div className="lg:w-1/2 w-full lg:pl-10 lg:py-6 mt-6 lg:mt-0">
                <h2 className="text-base title-font text-red-700 tracking-widest">
                  OPENING SALE
                </h2>
                <h1 className="text-gray-900 text-3xl title-font font-medium mb-1">
                  Working Unit @ TinkTank Coworking Space
                </h1>

                <div className="flex flex-col mt-6 justify-start">
                  <span className="title-font font-medium text-4xl text-red-700">
                    for only
                    <span className="text-gray-900 line-through text-2xl">
                      <br /> €230.00 <br />
                    </span>
                    <span className="text-red-700"> €99.00</span>
                  </span>
                  <div className="flex flex-row justify-start itemc-center mt-4">
                    <Link
                      href="/#contact"
                      className="text-white bg-red-700 border-2 w-[45%] md:w-[30%] border-red-700 mr-2 py-2 px-6 focus:outline-none hover:bg-red-600 rounded text-center"
                    >
                      Book now
                    </Link>
                    <Link
                      href="/"
                      className="text-red-700 bg-white-700 border-2 w-[45%] md:w-[30%] border-red-700 py-2 px-6 focus:outline-none hover:border-red-500 hover:text-red-900 rounded text-center"
                    >
                      See more
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <Section naslov={router.locale === "en" ? "Amenities" : "Uključeno"}>
          <div className="grid grid-cols-1 gap-y-4 md:grid-cols-3 border-red-700 border rounded-lg p-6 lg:items-center lg:gap-x-12 mb-8 shadow-lg">
            {aboutAmenities.map((item, index) => (
              <p key={index}>
                <span className="text-black w-4 h-4 mr-2 rounded-full inline-flex items-center justify-center">
                  <svg
                    fill="none"
                    stroke="#b70000"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={3}
                    className="w-3 h-3"
                    viewBox="0 0 24 24"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </span>
                {item}
              </p>
            ))}
          </div>
        </Section>
      </main>
    </div>
  );
}

export async function getStaticProps({ locale }) {
  const client = createClient({
    space: process.env.CONTENTFUL_SPACE_ID,
    accessToken: process.env.CONTENTFUL_ACCESS_KEY,
  });
  const home = await client.getEntries({
    content_type: "naslovnica",
    locale,
  });

  return {
    revalidate: 30,
    props: {
      home: home.items[0].fields,
    },
  };
}
