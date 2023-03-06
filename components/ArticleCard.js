import Image from "next/image";
import Link from "next/link";
export default function ArticleCard({ image, title, slug, description }) {
  return (
    // //create a card with the image, title, description, and a link to the article in tailwind
    <Link
      className="block rounded-xl p-4 shadow-lg focus:outline-none focus:ring cursor-pointer group"
      href={`/articles/${slug}`}
    >
      <Image
        className="w-full rounded-md group-hover:opacity-80 transition-opacity duration-200"
        src={`https:${image}`}
        alt={title}
        width="400"
        height={200}
      />
      <div className="py-2">
        <div className="font-bold text-xl mb-2">{title}</div>
        <p className="text-gray-700 text-base">{description}</p>
      </div>
    </Link>
  );
}
