import Button from "./Button";
import FadeContent from "./react-bits/FadeContent";

export type SpaceRentalContent = {
  headline: string;
  tagline: string;
  body: string;
  uses: string[];
  oneOffLabel: string;
  oneOffText: string;
  recurringLabel: string;
  recurringText: string;
  note: string;
  cta: string;
};

type SpaceRentalProps = {
  content: SpaceRentalContent;
};

export default function SpaceRental({ content }: SpaceRentalProps) {
  return (
    <FadeContent>
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-start lg:gap-16">
        <div>
          <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl md:text-5xl">
            {content.headline}
          </h2>
          <p className="mt-3 text-lg font-semibold text-brand">{content.tagline}</p>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-neutral-600">
            {content.body}
          </p>

          <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {content.uses.map((item) => (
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

          <div className="mt-10">
            <Button href="#contact">{content.cta}</Button>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="border border-neutral-200 bg-stone-soft p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand">
              {content.oneOffLabel}
            </p>
            <p className="mt-3 text-neutral-700">{content.oneOffText}</p>
          </div>
          <div className="border border-brand/30 bg-white p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand">
              {content.recurringLabel}
            </p>
            <p className="mt-3 text-neutral-700">{content.recurringText}</p>
          </div>
          <p className="text-sm text-neutral-500">{content.note}</p>
        </div>
      </div>
    </FadeContent>
  );
}
