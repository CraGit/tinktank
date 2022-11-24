export default function Button({ link, text }) {
  return (
    <a
      href={link}
      className="inline-block border-2 rounded border-red-700 bg-red-700 px-14 md:px-18 py-3 md:py-3 md:text-lg font-medium text-white hover:bg-white hover:text-red-700 focus:outline-none focus:ring active:text-red-500"
    >
      {text}
    </a>
  );
}
