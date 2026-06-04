import { cn } from "@/lib/utils";
import { Container } from "./Container";

type Tone = "default" | "muted" | "brand" | "cream";

const toneClasses: Record<Tone, string> = {
  default: "bg-white",
  cream: "bg-cream",
  muted: "bg-brand-50/60",
  brand: "bg-gradient-to-br from-brand-600 to-brand-800 text-white",
};

export function Section({
  tone = "default",
  className,
  children,
  id,
}: {
  tone?: Tone;
  className?: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn("py-16 sm:py-20 lg:py-24", toneClasses[tone], className)}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  align = "center",
  invert = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  invert?: boolean;
}) {
  return (
    <div className={cn("mb-12 max-w-2xl", align === "center" ? "mx-auto text-center" : "text-left")}>
      {eyebrow && (
        <p className={cn("mb-2 text-sm font-semibold uppercase tracking-wide", invert ? "text-brand-100" : "text-brand-600")}>
          {eyebrow}
        </p>
      )}
      <h2 className={cn("text-3xl sm:text-4xl font-semibold", invert && "text-white")}>{title}</h2>
      <div className={cn("mt-4 h-1 w-20 rounded-full bg-warm-500", align === "center" && "mx-auto")} />
      {subtitle && (
        <p className={cn("mt-5 text-lg", invert ? "text-brand-50/90" : "text-ink-600")}>{subtitle}</p>
      )}
    </div>
  );
}
