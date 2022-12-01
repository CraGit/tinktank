

const FaqItem = ({ pitanje, odgovor }) => {
  return (
    <>
      <details className="p-6 rounded-lg bg-gray-50 border-2 border-gray-100">
        <summary className="flex items-center justify-between cursor-pointer">
          <h5 className=" text-black font-semibold">{pitanje}</h5>

          <span className="relative flex-shrink-0 ml-1.5 w-5 h-5 text-gray-700">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="absolute inset-0 w-5 h-5 opacity-100 group-open:opacity-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 9v3m0 0v3m0-3h3m-3 0H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>

            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="absolute inset-0 w-5 h-5 opacity-0 group-open:opacity-100"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          </span>
        </summary>

        <p className="mt-4 leading-relaxed text-gray-700">{odgovor}</p>
      </details>
    </>
  );
};

export default FaqItem;
