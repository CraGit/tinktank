import { cn } from "@/lib/utils";

type SectionProps = {
  children: React.ReactNode;
  title?: string;
  id?: string;
  className?: string;
  bare?: boolean;
};

export default function Section({
  children,
  title,
  id,
  className,
  bare = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-20",
        !bare && "mx-auto max-w-content px-4 py-16 sm:px-6 md:py-24 lg:px-8",
        className
      )}
    >
      {title ? (
        <p className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-brand md:mb-8 md:text-sm">
          {title}
        </p>
      ) : null}
      {children}
    </section>
  );
}
