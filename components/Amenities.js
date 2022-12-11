export default function Amenities({ amenities }) {
  return (
    <div className="grid grid-cols-1 gap-y-4 md:grid-cols-3 border-red-700 border-2 rounded-lg p-6 lg:items-center lg:gap-x-12 mb-8">
      {amenities.map((item, index) => (
        <p key={index}>
          <span className="bg-zuta text-black w-4 h-4 mr-2 rounded-full inline-flex items-center justify-center">
            <svg
              fill="none"
              stroke="#b70000"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={3}
              className="w-3 h-3"
              viewBox="0 0 24 24"
            >
              <path d="M20 6L9 17l-5-5" />
            </svg>
          </span>
          {item}
        </p>
      ))}
    </div>
  );
}
