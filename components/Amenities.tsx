type AmenitiesProps = {
  amenities: string[];
};

export default function Amenities({ amenities }: AmenitiesProps) {
  return (
    <ul className="grid grid-cols-1 gap-x-10 gap-y-4 border-y border-brand/25 py-8 md:grid-cols-2 lg:grid-cols-3">
      {amenities.map((item) => (
        <li key={item} className="flex items-start gap-3 text-neutral-800">
          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand/10">
            <svg
              fill="none"
              stroke="#b70000"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              className="h-3 w-3"
              viewBox="0 0 24 24"
              aria-hidden
            >
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
