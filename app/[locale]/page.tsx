import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { Link } from "@/i18n/navigation";
import {
  assetUrl,
  contentfulImageUrl,
  getArticles,
  getHome,
} from "@/lib/contentful";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import Amenities from "@/components/Amenities";
import Gallery from "@/components/Gallery";
import FaqList from "@/components/FaqList";
import ContactForm from "@/components/ContactForm";
import ArticleCard from "@/components/ArticleCard";
import Pricing from "@/components/Pricing";
import SpaceRental from "@/components/SpaceRental";
import FadeContent from "@/components/react-bits/FadeContent";

type Props = {
  params: Promise<{ locale: string }>;
};

export const revalidate = 30;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const home = await getHome(locale);
  const ogImage = contentfulImageUrl(home.heroPozadina.fields.file.url, 1200);

  return {
    title: home.metaTitle,
    description: home.metaDescription,
    openGraph: {
      title: home.metaTitle,
      description: home.metaDescription,
      images: [{ url: ogImage }],
    },
  };
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const [home, articles, t] = await Promise.all([
    getHome(locale),
    getArticles(locale, 3),
    getTranslations("sections"),
  ]);

  const tiers = [
    {
      title: home.price1StupacNaslov,
      price: home.price1StupacCijena,
      features: home.price1StupacLista,
    },
    {
      title: home.price2StupacNaslov,
      price: home.price2StupacCijena,
      features: home.price2StupacLista,
    },
    {
      title: home.price3StupacNaslov,
      price: home.price3StupacCijena,
      features: home.price3StupacLista,
    },
    {
      title: home.price4StupacNaslov,
      price: home.price4StupacCijena,
      features: home.price4StupacLista,
      popular: true,
    },
  ];

  return (
    <div id="home">
      <Hero background={home.heroPozadina} buttonText={home.heroBotunTekst} />

      <Section title={home.aboutSekcija} id="about">
        <FadeContent>
          <div className="grid gap-12 lg:gap-16">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl md:text-5xl">
                {home.aboutNaslov}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-neutral-600">
                {home.aboutOpis}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
              {home.aboutTablica.map((item, index) => (
                <div key={item.key} className="space-y-3">
                  <Image
                    src={`/images/icons/services-${index + 1}.svg`}
                    height={46}
                    width={46}
                    alt=""
                  />
                  <h3 className="text-xl font-bold text-brand">{item.key}</h3>
                  <p className="text-neutral-600">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeContent>
      </Section>

      <Section title={t("amenities")}>
        <FadeContent delay={0.05}>
          <Amenities amenities={home.aboutAmenities} />
        </FadeContent>
      </Section>

      <section className="relative flex min-h-[55vh] items-center overflow-hidden">
        <Image
          src={assetUrl(home.aboutSlika.fields.file.url)}
          alt={home.aboutSlika.fields.title}
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-black/35" />
        <div className="relative z-10 mx-auto w-full max-w-content px-4 py-16 sm:px-6 lg:px-8">
          <FadeContent className="ml-auto max-w-md bg-white/90 p-6 backdrop-blur-sm sm:p-8 md:p-10">
            <h2 className="mb-4 text-2xl font-extrabold uppercase tracking-wide text-neutral-900">
              {home.aboutNaslovNaSlici}
            </h2>
            <p className="leading-relaxed text-neutral-700">
              {home.aboutTekstNaSlici}
            </p>
          </FadeContent>
        </div>
      </section>

      <Section title={t("price")} id="price">
        <FadeContent>
          <Pricing tiers={tiers} />
        </FadeContent>
      </Section>

      {home.rentalNaslov ? (
        <Section title={home.rentalSekcija} id="rental">
          <SpaceRental
            content={{
              headline: home.rentalNaslov,
              tagline: home.rentalPodnaslov || "",
              body: home.rentalOpis || "",
              uses: home.rentalLista || [],
              oneOffLabel: home.rentalJednokratnoNaslov || "",
              oneOffText: home.rentalJednokratnoTekst || "",
              recurringLabel: home.rentalStalniNaslov || "",
              recurringText: home.rentalStalniTekst || "",
              note: home.rentalNapomena || "",
              cta: home.rentalBotunTekst || "",
            }}
          />
        </Section>
      ) : null}

      <Section title={t("photos")} id="photos">
        <Gallery images={home.photosGalerija} showCaptions />
      </Section>

      <Section title={t("articles")} id="articles">
        <FadeContent>
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-3">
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
          <div className="mt-10 flex justify-center">
            <Link
              href="/articles"
              className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-3 text-sm font-bold uppercase tracking-wide text-white transition hover:bg-brand-800"
            >
              {t("viewAllArticles")}
              <svg
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                className="h-4 w-4"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </FadeContent>
      </Section>

      {home.faqPitanjeOdgovori && home.faqPitanjeOdgovori.length > 1 ? (
        <Section title={home.faqNaslov} id="faq">
          <FadeContent>
            <FaqList items={home.faqPitanjeOdgovori} />
          </FadeContent>
        </Section>
      ) : null}

      <Section title={t("location")} id="location">
        <FadeContent>
          <div className="overflow-hidden rounded-2xl">
            <iframe
              title="TinkTank Location"
              src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d11574.130014553826!2d16.4637115!3d43.5120872!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x68a33a2820601663!2sTinkTank%20Coworking!5e0!3m2!1sen!2shr!4v1670836592320!5m2!1sen!2shr"
              style={{ border: 0, width: "100%", height: "450px" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </FadeContent>
      </Section>

      <Section title={home.contactNaslov} id="contact">
        <FadeContent>
          <div className="max-w-3xl">
            <ContactForm />
          </div>
        </FadeContent>
      </Section>
    </div>
  );
}
