import Link from "next/link";
export default function PromoBanner({ text, botun, link }) {
  return (
    <div className="bg-red-700 flex items-center justify-center py-2 text-sm md:text-base">
      <h4 className="text-center text-white">{text}</h4>
      <Link
        href={link}
        className="inline-block rounded bg-white px-2 py-1 font-medium text-red-700 hover:bg-white hover:text-red-500 focus:outline-none focus:ring active:text-red-900 mx-2 whitespace-nowrap"
      >
        {botun}
      </Link>
    </div>
  );
}
