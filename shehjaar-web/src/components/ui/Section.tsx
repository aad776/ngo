import { cn } from "@/lib/utils";
import { Container } from "./Container";

type Tone = "default" | "muted" | "warm" | "brand" | "dark" | "cream" | "gradient";

const toneClasses: Record<Tone, string> = {
  default: "bg-white",
  cream: "bg-stone-50",
  muted: "bg-stone-100",
  warm: "bg-accent-50/50",
  brand: "bg-gradient-to-br from-brand-600 via-brand-700 to-brand-800 text-white",
  dark: "bg-stone-950 text-stone-100",
  gradient: "bg-gradient-to-br from-stone-50 via-accent-50/30 to-stone-50",
};

export function Section({
  tone = "default",
  size,
  className,
  children,
  id,
}: {
  tone?: Tone;
  size?: "narrow" | "default" | "wide";
  className?: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn(
        "relative py-20 sm:py-24 lg:py-32",
        toneClasses[tone],
        className,
      )}
    >
      <Container size={size}>{children}</Container>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  invert = false,
  gradient = false,
  size = "default",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  invert?: boolean;
  gradient?: boolean;
  size?: "default" | "large";
}) {
  return (
    <div
      className={cn(
        "mb-14 lg:mb-16",
        align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-3xl text-left",
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "mb-4 text-sm font-semibold uppercase tracking-[0.2em]",
            invert ? "text-accent-300" : "text-accent-600",
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          size === "large" ? "text-4xl sm:text-5xl" : "text-3xl sm:text-4xl",
          "font-bold",
          gradient && "text-gradient",
          invert && "text-white",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "mt-5 text-lg leading-relaxed",
            invert ? "text-stone-300" : "text-stone-600",
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
