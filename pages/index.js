import Head from "next/head";
import Image from "next/image";
import { createClient } from "contentful";
import Hero from "../components/Hero";
import Section from "../components/Section";
import { useRouter } from "next/router";
import Gallery from "../components/Gallery";
import FaqList from "../components/FaqList";
import ContactForm from "../components/ContactForm";
import Amenities from "../components/Amenities";
import ArticleCard from "../components/ArticleCard";
import Link from "next/link";

export default function Home({ home, clanci }) {
  const {
    metaTitle,
    metaDescription,
    heroPozadina,
    heroBotunTekst,
    aboutNaslov,
    aboutOpis,
    aboutTablica,
    aboutSekcija,
    aboutAmenities,
    aboutSlika,
    aboutNaslovNaSlici,
    aboutTekstNaSlici,
    price1StupacNaslov,
    price2StupacNaslov,
    price3StupacNaslov,
    price4StupacNaslov,
    price1StupacCijena,
    price2StupacCijena,
    price3StupacCijena,
    price4StupacCijena,
    price1StupacLista,
    price2StupacLista,
    price3StupacLista,
    price4StupacLista,
    photosGalerija,
    faqNaslov,
    faqPodnaslov,
    faqPitanjeOdgovori,
    contactNaslov,
    promoBannerText,
  } = home;

  const router = useRouter();

  return (
    <div id="home">
      <Head>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDescription} />
        <meta
          name="facebook-domain-verification"
          content="5os01j09gogxswq3fhovnrsce3vz4j"
        />
        <meta property="og:title" content={metaTitle} />
        <meta
          property="og:image"
          content="https://tinktank.hr/_next/image?url=https%3A%2F%2Fimages.ctfassets.net%2F4mlhun5iurl4%2F2vMSR4XzsaMjHSMWQvW6AF%2Ff79ac3cbc658683ee22be10696d0c614%2FDSC01540.jpg&w=750&q=75"
        />
        <meta property="og:description" content={metaDescription} />
      </Head>
      <Hero
        background={heroPozadina}
        botun={heroBotunTekst}
        promoBannerText={promoBannerText}
      />
      {/* ABOUT*/}
      <Section naslov={aboutSekcija} id="about">
        <div className="grid grid-cols-1 gap-y-8  lg:items-center lg:gap-x-12">
          <div className="mx-auto max-w-lg text-center lg:mx-0 lg:text-left">
            <h2 className="text-3xl font-bold sm:text-4xl">{aboutNaslov}</h2>

            <p className="mt-4 text-gray-600">{aboutOpis}</p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {aboutTablica.map((item, index) => (
              <div
                className="block rounded-xl p-4 shadow-lg focus:outline-none focus:ring"
                key={index}
              >
                <span className="inline-block rounded-lg  p-1 relative">
                  <Image
                    src={`/images/icons/services-${index + 1}.svg`}
                    height="46"
                    width="46"
                    alt="services icon"
                  />
                </span>

                <h2 className="mt-2 font-bold text-xl pb-2 text-red-700">
                  {item.key}
                </h2>

                <p className="sm:mt-1 sm:block sm:text-sm sm:text-gray-500">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section>
      {/* ABOUT */}
      {/* <Section naslov={aboutSekcija} id="about">
        <div className="grid grid-cols-1 gap-y-8 lg:grid-cols-2 lg:items-center lg:gap-x-12">
          <div className="mx-auto max-w-lg text-center lg:mx-0 lg:text-left">
            <h2 className="text-3xl font-bold sm:text-4xl">{aboutNaslov}</h2>

            <p className="mt-4 text-gray-600">{aboutOpis}</p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {aboutTablica.map((item, index) => (
              <div
                className="block rounded-xl border p-4 shadow-lg focus:outline-none focus:ring"
                key={index}
              >
                <span className="inline-block rounded-lg bg-gray-50 p-3">
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path d="M12 14l9-5-9-5-9 5 9 5z"></path>
                    <path d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"></path>
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
                    ></path>
                  </svg>
                </span>

                <h2 className="mt-2 font-bold text-xl pb-2 text-black">
                  {item.key}
                </h2>

                <p className="sm:mt-1 sm:block sm:text-sm sm:text-gray-500">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Section> */}
      {/* AMENITIES */}

      <Section naslov={router.locale === "en" ? "Amenities" : "Uključeno"}>
        <Amenities amenities={aboutAmenities} />
      </Section>

      {/* TEKST NA SLICI */}
      <div className="min-h-[60vh] md:min-h-[60vh]  overflow-hidden relative flex flex-col md:flex-row items-center md:justify-end">
        <div className=" text-lg bg-white/80 p-4 md:p-8 rounded-lg m-16 md:m-0 md:mr-16 z-20 md:w-1/3">
          <h2 className="text-2xl uppercase mb-4">{aboutNaslovNaSlici}</h2>
          <p className="leading-6">{aboutTekstNaSlici}</p>
        </div>
        <div className="absolute top-0 left-0 w-full h-full">
          <Image
            src={`https:${aboutSlika.fields.file.url}`}
            fill
            style={{ objectFit: "cover" }}
            priority
            alt={aboutSlika.fields.title}
          />
        </div>
      </div>

      {/* PRICE */}
      <Section naslov={router.locale === "en" ? "Price" : "Cijena"} id="price">
        <div className="container px-5 py-10 mx-auto">
          <div className="flex flex-wrap -m-4">
            <div className="p-4 xl:w-1/4 md:w-1/2 w-full">
              <div className="h-full p-6 rounded-lg border-2 border-gray-300 flex flex-col relative overflow-hidden">
                <h2 className="text-sm tracking-widest title-font mb-1 font-medium uppercase">
                  {price1StupacNaslov}
                </h2>
                <h1 className="text-5xl text-gray-900 leading-none flex items-center pb-4 mb-4 border-b border-gray-200">
                  <span>{price1StupacCijena}</span>
                  <span className="text-lg ml-1 font-normal text-gray-500"></span>
                </h1>
                {price1StupacLista.map((item, index) => (
                  <p
                    className="flex items-center text-gray-600 mb-2"
                    key={index}
                  >
                    <span className="w-4 h-4 mr-2 inline-flex items-center justify-center bg-gray-400 text-white rounded-full flex-shrink-0">
                      <svg
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        className="w-3 h-3"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </span>
                    {item}
                  </p>
                ))}

                <a
                  className="flex items-center mt-auto text-white bg-gray-400 border-0 py-2 px-4 w-full focus:outline-none hover:bg-gray-500 rounded"
                  href="#contact"
                >
                  {router.locale === "en" ? "Book" : "Rezerviraj"}
                  <svg
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    className="w-4 h-4 ml-auto"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="p-4 xl:w-1/4 md:w-1/2 w-full">
              <div className="h-full p-6 rounded-lg border-2 border-gray-300 flex flex-col relative overflow-hidden">
                <h2 className="text-sm tracking-widest title-font mb-1 font-medium uppercase">
                  {price2StupacNaslov}
                </h2>
                <h1 className="text-5xl text-gray-900 pb-4 mb-4 border-b border-gray-200 leading-none">
                  <span>{price2StupacCijena}</span>
                </h1>
                {price2StupacLista.map((item, index) => (
                  <p
                    className="flex items-center text-gray-600 mb-2"
                    key={index}
                  >
                    <span className="w-4 h-4 mr-2 inline-flex items-center justify-center bg-gray-400 text-white rounded-full flex-shrink-0">
                      <svg
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        className="w-3 h-3"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </span>
                    {item}
                  </p>
                ))}

                <a
                  className="flex items-center mt-auto text-white bg-gray-400 border-0 py-2 px-4 w-full focus:outline-none hover:bg-gray-500 rounded"
                  href="#contact"
                >
                  {router.locale === "en" ? "Book" : "Rezerviraj"}
                  <svg
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    className="w-4 h-4 ml-auto"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>

            <div className="p-4 xl:w-1/4 md:w-1/2 w-full">
              <div className="h-full p-6 rounded-lg border-2 border-red-700 flex flex-col relative overflow-hidden">
                <span className="bg-red-700 text-white px-3 py-1 tracking-widest text-xs absolute right-0 top-0 rounded-bl uppercase">
                  {router.locale === "en" ? "Popular" : "Popularno"}
                </span>
                <h2 className="text-sm tracking-widest title-font mb-1 font-medium uppercase">
                  {price3StupacNaslov}
                </h2>
                <h1 className="text-5xl text-gray-900 leading-none flex items-center pb-4 mb-4 border-b border-gray-200">
                  <span>{price3StupacCijena}</span>
                  {/* <span className="text-lg ml-1 font-normal text-gray-500">
                    /mo
                  </span> */}
                </h1>
                {price3StupacLista.map((item, index) => (
                  <p
                    className="flex items-center text-gray-600 mb-2"
                    key={index}
                  >
                    <span className="w-4 h-4 mr-2 inline-flex items-center justify-center bg-gray-400 text-white rounded-full flex-shrink-0">
                      <svg
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        className="w-3 h-3"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </span>
                    {item}
                  </p>
                ))}

                <a
                  className="flex items-center mt-auto text-white bg-red-700 border-0 py-2 px-4 w-full focus:outline-none hover:bg-red-800 rounded"
                  href="#contact"
                >
                  {router.locale === "en" ? "Book" : "Rezerviraj"}
                  <svg
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    className="w-4 h-4 ml-auto"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="p-4 xl:w-1/4 md:w-1/2 w-full">
              <div className="h-full p-6 rounded-lg border-2 border-gray-300 flex flex-col relative overflow-hidden">
                <h2 className="text-sm tracking-widest title-font mb-1 font-medium uppercase">
                  {price4StupacNaslov}
                </h2>
                <h1 className="text-5xl text-gray-900 leading-none flex items-center pb-4 mb-4 border-b border-gray-200">
                  <span>{price4StupacCijena}</span>
                  <span className="text-lg ml-1 font-normal text-gray-500">
                    {router.locale === "en" ? "/mo" : "/mj"}
                  </span>
                </h1>
                {price4StupacLista.map((item, index) => (
                  <p
                    className="flex items-center text-gray-600 mb-2"
                    key={index}
                  >
                    <span className="w-4 h-4 mr-2 inline-flex items-center justify-center bg-gray-400 text-white rounded-full flex-shrink-0">
                      <svg
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2.5"
                        className="w-3 h-3"
                        viewBox="0 0 24 24"
                      >
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </span>
                    {item}
                  </p>
                ))}

                <a
                  className="flex items-center mt-auto text-white bg-gray-400 border-0 py-2 px-4 w-full focus:outline-none hover:bg-gray-500 rounded"
                  href="#contact"
                >
                  {router.locale === "en" ? "Book" : "Rezerviraj"}
                  <svg
                    fill="none"
                    stroke="currentColor"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    className="w-4 h-4 ml-auto"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
                {/* <p className="text-xs text-gray-500 mt-3">
                  {router.locale === "en"
                    ? "1 single payment"
                    : "Jednokratna uplata"}
                </p> */}
              </div>
            </div>
          </div>
        </div>
      </Section>
      {/* GALLERY */}
      <Section
        naslov={router.locale === "en" ? "Photos" : "Fotografije"}
        id="photos"
      >
        <Gallery galerija={photosGalerija} prikazOpisa={true} />
      </Section>
      {/* LATEST ARTICLES */}
      <Section
        naslov={router.locale === "en" ? "Latest Articles" : "Zadnji članci"}
        id="articles"
      >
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
        {/* //add view all articles button */}
        <div className="w-full flex justify-center items-center my-6">
          <Link
            href="/articles"
            className="flex items-center border-2 rounded border-red-700 bg-red-700 px-14 md:px-18 py-3 md:py-3 md:text-lg font-medium text-white hover:bg-white hover:text-red-700 focus:outline-none focus:ring active:text-red-500"
          >
            {router.locale === "en"
              ? "View all articles"
              : "Pogledaj sve članke"}
            <svg
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              className="w-4 h-4 ml-2"
              viewBox="0 0 24 24"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </Section>

      {/* FAQ
       */}
      {faqPitanjeOdgovori && faqPitanjeOdgovori.length > 1 && (
        <Section naslov={faqNaslov} id="faq">
          <FaqList faqList={faqPitanjeOdgovori} />
        </Section>
      )}
      {/* LOCATION */}
      <Section
        naslov={router.locale === "en" ? "Location" : "Lokacija"}
        id="location"
      >
        <div className="google-map-code relative flex scroll-mt-16">
          <iframe
            title="TinkTank Location"
            src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d11574.130014553826!2d16.4637115!3d43.5120872!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x68a33a2820601663!2sTinkTank%20Coworking!5e0!3m2!1sen!2shr!4v1670836592320!5m2!1sen!2shr"
            style={{ border: 0, width: "100%", height: "450px" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgradea"
          ></iframe>
          {/* <div className=" text-lg bg-white/80 p-4 md:p-8 rounded-lg m-16 md:m-0 md:mr-16 z-20 md:w-1/4 left-0 bottom-0">
            <h2>TinkTank - Coworking</h2>
            <p className="leading-6">Vrančićeva 6, Split</p>
          </div> */}
        </div>
      </Section>
      {/* CONTACT FOrM */}
      <Section id="contact" naslov={contactNaslov}>
        <ContactForm />
      </Section>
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
  const clanci = await client.getEntries({
    content_type: "clanak",
    limit: 3,
    locale,
  });

  return {
    revalidate: 30,
    props: {
      home: home.items[0].fields,
      clanci: clanci.items,
    },
  };
}
