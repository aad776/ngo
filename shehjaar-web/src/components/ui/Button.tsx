import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "accent" | "outline-light" | "dark";
type Size = "sm" | "md" | "lg" | "xl";

const base =
  "inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-all duration-300 disabled:opacity-50 disabled:pointer-events-none cursor-pointer select-none";

const variants: Record<Variant, string> = {
  primary:
    "bg-brand-600 text-white hover:bg-brand-700 hover:-translate-y-0.5 shadow-soft hover:shadow-card active:translate-y-0",
  secondary:
    "border-2 border-brand-500 text-brand-600 hover:bg-brand-500 hover:text-white hover:-translate-y-0.5 active:translate-y-0",
  accent:
    "bg-gradient-to-r from-accent-500 to-accent-600 text-white hover:from-accent-600 hover:to-accent-700 hover:-translate-y-0.5 shadow-soft hover:shadow-glow active:translate-y-0",
  ghost:
    "text-brand-600 hover:bg-brand-50 hover:text-brand-700",
  "outline-light":
    "border-2 border-white/40 text-white hover:bg-white/10 hover:border-white/70 backdrop-blur-sm",
  dark:
    "bg-stone-900 text-white hover:bg-stone-800 hover:-translate-y-0.5 shadow-soft active:translate-y-0",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm",
  lg: "px-8 py-4 text-base",
  xl: "px-10 py-5 text-lg",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: React.ReactNode;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  ...props
}: CommonProps & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(base, variants[variant], sizes[size], className)}
      {...props}
    />
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  href,
  children,
  ...props
}: CommonProps & { href: string } & React.AnchorHTMLAttributes<HTMLAnchorElement>) {
  const isExternal = href.startsWith("http");
  if (isExternal) {
    return (
      <a
        href={href}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cn(base, variants[variant], sizes[size], className)}>
      {children}
    </Link>
  );
}
