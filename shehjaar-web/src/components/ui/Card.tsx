import { cn } from "@/lib/utils";

type CardVariant = "default" | "elevated" | "glass";

interface CardProps {
  variant?: CardVariant;
  accent?: "brand" | "accent" | "warm" | "wine" | "none";
  className?: string;
  children: React.ReactNode;
}

const variantClasses: Record<CardVariant, string> = {
  default:
    "bg-white border border-stone-200/80 shadow-soft hover:shadow-card hover:-translate-y-1",
  elevated:
    "bg-white border border-stone-100 shadow-card hover:shadow-lift hover:-translate-y-1.5",
  glass:
    "glass hover:shadow-card hover:-translate-y-1",
};

const accentColors: Record<string, string> = {
  brand: "before:bg-brand-500",
  accent: "before:bg-accent-500",
  warm: "before:bg-warm-500",
  wine: "before:bg-wine-500",
  none: "",
};

export function Card({
  variant = "default",
  accent = "none",
  className,
  children,
}: CardProps) {
  const hasAccent = accent !== "none";

  return (
    <div
      className={cn(
        "relative rounded-2xl p-6 transition-all duration-300",
        variantClasses[variant],
        hasAccent && "overflow-hidden before:absolute before:left-0 before:top-0 before:h-full before:w-1 before:rounded-l-2xl",
        hasAccent && accentColors[accent],
        className,
      )}
    >
      {children}
    </div>
  );
}
