type FaqItemProps = {
  question: string;
  answer: string;
};

export default function FaqItem({ question, answer }: FaqItemProps) {
  return (
    <details className="group border-b border-neutral-200 py-5">
      <summary className="flex cursor-pointer items-center justify-between gap-4">
        <h3 className="text-left text-base font-bold text-neutral-900 md:text-lg">
          {question}
        </h3>
        <span className="relative h-5 w-5 shrink-0 text-brand">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="absolute inset-0 h-5 w-5 group-open:hidden"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m6-6H6" />
          </svg>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="absolute inset-0 hidden h-5 w-5 group-open:block"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M18 12H6" />
          </svg>
        </span>
      </summary>
      <p className="mt-3 max-w-3xl leading-relaxed text-neutral-600">{answer}</p>
    </details>
  );
}
