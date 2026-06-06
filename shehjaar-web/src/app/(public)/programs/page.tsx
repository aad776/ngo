import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { getPrograms } from "@/lib/data";
import { PageHeader } from "@/components/layout/PageHeader";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Programs",
  description: "Healthcare access, nutritious meals, recreational activities and companionship for senior citizens.",
};

const accents = [
  { chip: "bg-brand-50 text-brand-600", grad: "from-brand-500 to-brand-700" },
  { chip: "bg-accent-50 text-accent-600", grad: "from-accent-400 to-accent-600" },
  { chip: "bg-warm-50 text-warm-600", grad: "from-warm-400 to-warm-600" },
  { chip: "bg-wine-500/10 text-wine-600", grad: "from-wine-500 to-wine-700" },
];

const covers = ["/images/center-1.png", "/images/center-2.png"];

export default async function ProgramsPage() {
  const programs = await getPrograms();

  return (
    <>
      <PageHeader
        eyebrow="What we do"
        title="Our Programs"
        subtitle="Initiatives that create lasting change for the elderly we serve."
        accent="accent"
        breadcrumb={[{ label: "Programs" }]}
      />

      <div className="space-y-20 py-20 sm:space-y-28 sm:py-24">
        {programs.map((p, i) => {
          const a = accents[i % accents.length];
          const reversed = i % 2 === 1;
          return (
            <Container key={p.id}>
              <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <AnimateOnScroll
                  animation={reversed ? "slide-left" : "slide-right"}
                  className={cn(reversed && "lg:order-2")}
                >
                  <div className={cn("mb-6 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-soft", a.grad)}>
                    <Icon name={p.icon} className="h-8 w-8" />
                  </div>
                  <span className={cn("inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide", a.chip)}>
                    Program {String(i + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">{p.title}</h2>
                  <p className="mt-4 text-lg leading-relaxed text-stone-600">{p.description || p.summary}</p>
                  <div className="mt-6">
                    <ButtonLink href="/impact" variant="ghost">
                      See the impact <ArrowRight className="h-4 w-4" aria-hidden />
                    </ButtonLink>
                  </div>
                </AnimateOnScroll>

                <AnimateOnScroll
                  animation={reversed ? "slide-right" : "slide-left"}
                  className={cn(reversed && "lg:order-1")}
                >
                  <div className="relative overflow-hidden rounded-4xl shadow-lift">
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={p.cover_url ?? covers[i % covers.length]}
                        alt={p.title}
                        fill
                        sizes="(max-width:1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                      <div className={cn("absolute inset-0 bg-gradient-to-tr opacity-20", a.grad)} />
                    </div>
                  </div>
                </AnimateOnScroll>
              </div>
            </Container>
          );
        })}
      </div>
    </>
  );
}
