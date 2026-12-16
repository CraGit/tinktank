"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { assetUrl } from "@/lib/contentful";
import type { ContentfulAsset } from "@/lib/types";
import BlurText from "./react-bits/BlurText";
import Button from "./Button";

type HeroProps = {
  background: ContentfulAsset;
  buttonText: string;
};

export default function Hero({ background, buttonText }: HeroProps) {
  const t = useTranslations("hero");
  const isVideo = background.fields.file.contentType === "video/mp4";
  const src = assetUrl(background.fields.file.url);

  return (
    <section className="relative flex min-h-[70vh] flex-col justify-end overflow-hidden sm:min-h-[100svh]">
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/70 via-black/35 to-black/20" />

      {isVideo ? (
        <video
          src={src}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 z-0 h-full w-full object-cover"
        />
      ) : (
        <Image
          src={src}
          alt={background.fields.title || "TinkTank"}
          fill
          priority
          className="z-0 object-cover"
          sizes="100vw"
        />
      )}

      <div className="relative z-20 mx-auto flex w-full max-w-content flex-col gap-6 px-4 pb-16 pt-28 sm:px-6 sm:pb-24 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-black leading-[1.05] tracking-tight text-white sm:text-5xl md:text-7xl">
            <BlurText
              text={t("titleBefore")}
              className="block"
              animateBy="words"
              delay={80}
              as="span"
            />
            <span className="mt-2 inline-block bg-white/85 px-2 py-1 text-brand sm:mt-3 sm:px-3">
              <BlurText
                text={t("titleHighlight")}
                animateBy="words"
                delay={120}
                as="span"
              />
            </span>
            <BlurText
              text={t("titleAfter")}
              className="mt-2 block sm:mt-3"
              animateBy="words"
              delay={160}
              as="span"
            />
          </h1>

          <p className="mt-5 max-w-xl text-lg font-semibold text-white/90 md:text-xl">
            {t("subtitle")}
          </p>
        </div>

        <div>
          <Button href="#contact">{buttonText}</Button>
        </div>
      </div>
    </section>
  );
}
