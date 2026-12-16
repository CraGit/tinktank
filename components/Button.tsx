import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
};

export default function Button({
  href,
  children,
  variant = "primary",
  className,
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-bold uppercase tracking-wide transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2";

  const variants = {
    primary:
      "bg-brand text-white hover:bg-brand-800 hover:shadow-lg hover:shadow-brand/20",
    secondary:
      "border-2 border-brand bg-transparent text-brand hover:bg-brand hover:text-white",
    ghost: "bg-white/90 text-brand hover:bg-white",
  };

  return (
    <a href={href} className={cn(base, variants[variant], className)}>
      {children}
    </a>
  );
}
