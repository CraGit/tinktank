import Image from "next/image";
import { assetUrl } from "@/lib/contentful";
import type { ContentfulAsset } from "@/lib/types";

type GalleryProps = {
  images: ContentfulAsset[];
  showCaptions?: boolean;
};

export default function Gallery({ images, showCaptions = true }: GalleryProps) {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:gap-5">
      {images.map((item, index) => (
        <figure
          key={`${item.fields.title}-${index}`}
          className="group relative h-56 overflow-hidden sm:h-72 md:h-80"
        >
          <Image
            src={assetUrl(item.fields.file.url)}
            alt={item.fields.description || item.fields.title || "TinkTank Coworking"}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
            className="object-cover transition duration-500 group-hover:scale-105"
            placeholder="blur"
            blurDataURL={`${assetUrl(item.fields.file.url)}?fm=jpg&fl=progressive&w=20`}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-70" />
          {showCaptions && item.fields.title ? (
            <figcaption className="absolute bottom-4 left-4 text-sm font-semibold text-white md:text-base">
              {item.fields.title}
            </figcaption>
          ) : null}
        </figure>
      ))}
    </div>
  );
}
