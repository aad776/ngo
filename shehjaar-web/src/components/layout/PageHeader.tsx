import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

type Accent = "brand" | "accent" | "warm" | "wine";

const orbColors: Record<Accent, string> = {
  brand: "from-brand-300/50 to-brand-500/30",
  accent: "from-accent-300/50 to-accent-500/30",
  warm: "from-warm-300/50 to-warm-500/30",
  wine: "from-wine-500/30 to-warm-400/20",
};

const eyebrowColors: Record<Accent, string> = {
  brand: "text-brand-600",
  accent: "text-accent-600",
  warm: "text-warm-600",
  wine: "text-wine-600",
};

/**
 * Inner-page header. Split layout: a large serif title on the left and a soft
 * warm gradient orb on the right, over a subtle dot pattern. Clears the fixed
 * navbar with generous top padding. Each page can pass a unique accent colour.
 */
export function PageHeader({
  title,
  subtitle,
  eyebrow,
  accent = "brand",
  breadcrumb,
}: {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  accent?: Accent;
  breadcrumb?: { label: string; href?: string }[];
}) {
  return (
    <header className="relative overflow-hidden bg-stone-50 pt-28 pb-14 sm:pt-32 sm:pb-20">
      <div className="dot-pattern absolute inset-0 opacity-70" aria-hidden />
      {/* Decorative warm orb */}
      <div
        className={cn(
          "blob-shape pointer-events-none absolute -right-24 -top-10 h-72 w-72 bg-gradient-to-br blur-2xl sm:h-96 sm:w-96",
          orbColors[accent],
        )}
        aria-hidden
      />
      <Container className="relative">
        {breadcrumb && breadcrumb.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-stone-500">
              <li>
                <Link href="/" className="hover:text-stone-700">Home</Link>
              </li>
              {breadcrumb.map((b) => (
                <li key={b.label} className="flex items-center gap-1.5">
                  <ChevronRight className="h-3.5 w-3.5 text-stone-400" aria-hidden />
                  {b.href ? (
                    <Link href={b.href} className="hover:text-stone-700">{b.label}</Link>
                  ) : (
                    <span className="font-medium text-stone-700">{b.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <div className="max-w-3xl">
          {eyebrow && (
            <p className={cn("mb-4 text-sm font-semibold uppercase tracking-[0.2em] animate-fade-up", eyebrowColors[accent])}>
              {eyebrow}
            </p>
          )}
          <h1 className="animate-fade-up text-4xl font-bold leading-[1.08] tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {subtitle && (
            <p className="animate-fade-up-delay-1 mt-5 max-w-2xl text-lg leading-relaxed text-stone-600">
              {subtitle}
            </p>
          )}
        </div>
      </Container>
    </header>
  );
}
