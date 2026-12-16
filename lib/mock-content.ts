import type {
  ArticleEntry,
  ArticleFields,
  ArticlesPageFields,
  ContentfulAsset,
  HomeFields,
  LegalFields,
} from "./types";
import type { Document } from "@contentful/rich-text-types";
import { BLOCKS } from "@contentful/rich-text-types";

const placeholderImage = (title: string): ContentfulAsset => ({
  fields: {
    title,
    description: title,
    file: {
      url: "//images.ctfassets.net/4mlhun5iurl4/2vMSR4XzsaMjHSMWQvW6AF/f79ac3cbc658683ee22be10696d0c614/DSC01540.jpg",
      contentType: "image/jpeg",
    },
  },
});

const richText = (paragraph: string): Document => ({
  nodeType: BLOCKS.DOCUMENT,
  data: {},
  content: [
    {
      nodeType: BLOCKS.PARAGRAPH,
      data: {},
      content: [
        {
          nodeType: "text",
          value: paragraph,
          marks: [],
          data: {},
        },
      ],
    },
  ],
});

export const mockHome = (locale: string): HomeFields => {
  const hr = locale !== "en";
  return {
    metaTitle: hr
      ? "TinkTank Coworking | Split"
      : "TinkTank Coworking | Split",
    metaDescription: hr
      ? "Coworking i edukacije u srcu Splita."
      : "Coworking and education in the heart of Split.",
    heroPozadina: placeholderImage("Hero"),
    heroBotunTekst: hr ? "Pošalji upit" : "Send inquiry",
    aboutSekcija: hr ? "O nama" : "About",
    aboutNaslov: hr
      ? "Prostor za rad i učenje"
      : "A space to work and learn",
    aboutOpis: hr
      ? "TinkTank je ugodan coworking u Splitu — za freelancere, timove i edukacije."
      : "TinkTank is a cozy coworking space in Split — for freelancers, teams, and education.",
    aboutTablica: [
      {
        key: hr ? "Coworking" : "Coworking",
        value: hr
          ? "Fleksibilna radna mjesta u mirnom prostoru."
          : "Flexible desks in a calm space.",
      },
      {
        key: hr ? "Edukacije" : "Education",
        value: hr
          ? "Radionice i programi za rast."
          : "Workshops and programs for growth.",
      },
      {
        key: hr ? "Zajednica" : "Community",
        value: hr
          ? "Poveži se s lokalnom scenom."
          : "Connect with the local scene.",
      },
    ],
    aboutAmenities: hr
      ? ["Brzi internet", "Kava & čaj", "Meeting soba", "Klima", "Parking u blizini", "24/7 pristup"]
      : ["Fast internet", "Coffee & tea", "Meeting room", "AC", "Nearby parking", "24/7 access"],
    aboutSlika: placeholderImage("Space"),
    aboutNaslovNaSlici: hr ? "U srcu Splita" : "In the heart of Split",
    aboutTekstNaSlici: hr
      ? "Vrančićeva 6 — blizu centra, idealno za fokusiran rad."
      : "Vrančićeva 6 — close to the center, ideal for focused work.",
    price1StupacNaslov: hr ? "Dan" : "Day",
    price2StupacNaslov: hr ? "Tjedan" : "Week",
    price3StupacNaslov: hr ? "Hot desk" : "Hot desk",
    price4StupacNaslov: hr ? "Mjesečno" : "Monthly",
    price1StupacCijena: "€15",
    price2StupacCijena: "€60",
    price3StupacCijena: "€120",
    price4StupacCijena: "€180",
    price1StupacLista: hr
      ? ["Radno mjesto", "Wi‑Fi", "Kava"]
      : ["Desk", "Wi‑Fi", "Coffee"],
    price2StupacLista: hr
      ? ["5 dana", "Wi‑Fi", "Kava", "Meeting soba"]
      : ["5 days", "Wi‑Fi", "Coffee", "Meeting room"],
    price3StupacLista: hr
      ? ["Fleksibilno", "Wi‑Fi", "Kava", "Zajednica"]
      : ["Flexible", "Wi‑Fi", "Coffee", "Community"],
    price4StupacLista: hr
      ? ["Fiksno mjesto", "24/7", "Meeting soba", "Sve pogodnosti"]
      : ["Fixed desk", "24/7", "Meeting room", "All amenities"],
    photosGalerija: [
      placeholderImage("Photo 1"),
      placeholderImage("Photo 2"),
      placeholderImage("Photo 3"),
    ],
    faqNaslov: "FAQ",
    faqPitanjeOdgovori: [
      {
        key: hr ? "Kako rezervirati?" : "How do I book?",
        value: hr
          ? "Pošaljite upit putem kontakt forme."
          : "Send an inquiry via the contact form.",
      },
      {
        key: hr ? "Ima li parking?" : "Is there parking?",
        value: hr
          ? "Javni parking nalazi se u blizini."
          : "Public parking is available nearby.",
      },
    ],
    contactNaslov: hr ? "Kontakt" : "Contact",
  };
};

export const mockArticles = (locale: string): ArticleEntry[] => {
  const hr = locale !== "en";
  return [
    {
      fields: {
        slug: "welcome",
        heroNaslov: hr ? "Dobrodošli u TinkTank" : "Welcome to TinkTank",
        heroPozadina: placeholderImage("Article"),
        kratkiOpis: hr
          ? "Upoznajte naš coworking prostor u Splitu."
          : "Meet our coworking space in Split.",
        sadrzaj: richText(
          hr
            ? "TinkTank je mjesto za rad, učenje i povezivanje."
            : "TinkTank is a place to work, learn, and connect."
        ),
        metaTitle: hr ? "Dobrodošli | TinkTank" : "Welcome | TinkTank",
        metaDescription: hr
          ? "Upoznajte TinkTank coworking."
          : "Meet TinkTank coworking.",
      },
    },
  ];
};

export const mockArticle = (
  locale: string,
  slug: string
): ArticleFields | null => {
  const article = mockArticles(locale).find((a) => a.fields.slug === slug);
  return article?.fields ?? null;
};

export const mockArticlesPage = (locale: string): ArticlesPageFields => {
  const hr = locale !== "en";
  return {
    heroPozadina: placeholderImage("Articles"),
    heroNaslov: hr ? "Članci" : "Articles",
    metaTitle: hr ? "Članci | TinkTank" : "Articles | TinkTank",
    metaDescription: hr
      ? "Novosti i priče iz TinkTanka."
      : "News and stories from TinkTank.",
  };
};

export const mockLegal = (locale: string, kind: "privacy" | "terms"): LegalFields => {
  const hr = locale !== "en";
  if (kind === "privacy") {
    return {
      naslov: hr ? "Pravila privatnosti" : "Privacy Policy",
      sadrzaj: richText(
        hr
          ? "Ovdje će se prikazati sadržaj iz Contentfula."
          : "Contentful content will appear here."
      ),
      metaTitle: hr ? "Privatnost | TinkTank" : "Privacy | TinkTank",
      metaDescription: hr ? "Pravila privatnosti" : "Privacy policy",
    };
  }
  return {
    naslov: hr ? "Uvjeti korištenja" : "Terms of Use",
    sadrzaj: richText(
      hr
        ? "Ovdje će se prikazati sadržaj iz Contentfula."
        : "Contentful content will appear here."
    ),
    metaTitle: hr ? "Uvjeti | TinkTank" : "Terms | TinkTank",
    metaDescription: hr ? "Uvjeti korištenja" : "Terms of use",
  };
};
