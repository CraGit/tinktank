import type { Document } from "@contentful/rich-text-types";

export type ContentfulAsset = {
  fields: {
    title: string;
    description?: string;
    file: {
      url: string;
      contentType: string;
      details?: {
        image?: { width: number; height: number };
      };
    };
  };
};

export type KeyValue = {
  id?: string;
  key: string;
  value: string;
};

export type HomeFields = {
  metaTitle: string;
  metaDescription: string;
  heroPozadina: ContentfulAsset;
  heroBotunTekst: string;
  promoBannerText?: string;
  aboutSekcija: string;
  aboutNaslov: string;
  aboutOpis: string;
  aboutTablica: KeyValue[];
  aboutAmenities: string[];
  aboutSlika: ContentfulAsset;
  aboutNaslovNaSlici: string;
  aboutTekstNaSlici: string;
  price1StupacNaslov: string;
  price2StupacNaslov: string;
  price3StupacNaslov: string;
  price4StupacNaslov: string;
  price1StupacCijena: string;
  price2StupacCijena: string;
  price3StupacCijena: string;
  price4StupacCijena: string;
  price1StupacLista: string[];
  price2StupacLista: string[];
  price3StupacLista: string[];
  price4StupacLista: string[];
  photosGalerija: ContentfulAsset[];
  faqNaslov?: string;
  faqPodnaslov?: string;
  faqPitanjeOdgovori?: KeyValue[];
  contactNaslov: string;
  rentalSekcija?: string;
  rentalNaslov?: string;
  rentalPodnaslov?: string;
  rentalOpis?: string;
  rentalLista?: string[];
  rentalJednokratnoNaslov?: string;
  rentalJednokratnoTekst?: string;
  rentalStalniNaslov?: string;
  rentalStalniTekst?: string;
  rentalNapomena?: string;
  rentalBotunTekst?: string;
};

export type ArticleFields = {
  slug: string;
  heroNaslov: string;
  heroPozadina: ContentfulAsset;
  kratkiOpis: string;
  sadrzaj: Document;
  metaTitle: string;
  metaDescription: string;
  faqNaslov?: string;
  faqPitanjeOdgovori?: KeyValue[];
};

export type ArticleEntry = {
  fields: ArticleFields;
};

export type ArticlesPageFields = {
  heroPozadina: ContentfulAsset;
  heroNaslov: string;
  metaTitle: string;
  metaDescription: string;
};

export type LegalFields = {
  naslov: string;
  sadrzaj: Document;
  metaTitle: string;
  metaDescription: string;
};

export type PriceTier = {
  title: string;
  price: string;
  features: string[];
  popular?: boolean;
};
