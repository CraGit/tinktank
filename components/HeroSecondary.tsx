import Image from "next/image";
import { assetUrl } from "@/lib/contentful";
import type { ContentfulAsset } from "@/lib/types";

type HeroSecondaryProps = {
  background: ContentfulAsset;
  title: string;
};

export default function HeroSecondary({ background, title }: HeroSecondaryProps) {
  const isVideo = background.fields.file.contentType === "video/mp4";
  const src = assetUrl(background.fields.file.url);

  return (
    <section className="relative flex min-h-[42vh] items-end overflow-hidden sm:min-h-[48vh]">
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/65 via-black/30 to-black/15" />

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
          alt={background.fields.title || title}
          fill
          priority
          className="z-0 object-cover"
          sizes="100vw"
        />
      )}

      <div className="relative z-20 mx-auto w-full max-w-content px-4 pb-12 pt-28 sm:px-6 lg:px-8">
        <h1 className="max-w-4xl text-4xl font-black tracking-tight text-white md:text-6xl">
          {title}
        </h1>
      </div>
    </section>
  );
}
