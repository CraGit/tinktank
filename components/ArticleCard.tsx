import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { assetUrl } from "@/lib/contentful";

type ArticleCardProps = {
  image: string;
  title: string;
  slug: string;
  description: string;
  alt?: string;
};

export default function ArticleCard({
  image,
  title,
  slug,
  description,
  alt,
}: ArticleCardProps) {
  return (
    <Link
      href={`/articles/${slug}`}
      className="group block overflow-hidden transition-opacity hover:opacity-95"
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-stone-mute">
        <Image
          src={assetUrl(image)}
          alt={alt || title}
          fill
          sizes="(max-width: 640px) 100vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
      <div className="pt-4">
        <h3 className="text-xl font-bold text-neutral-900 transition-colors group-hover:text-brand">
          {title}
        </h3>
        <p className="mt-2 line-clamp-3 text-neutral-600">{description}</p>
      </div>
    </Link>
  );
}
