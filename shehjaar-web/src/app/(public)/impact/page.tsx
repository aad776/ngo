import type { Metadata } from "next";
import Image from "next/image";
import { Quote } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { CountUp } from "@/components/ui/CountUp";
import { ageingStats } from "@/lib/content/fallback";

export const metadata: Metadata = {
  title: "Our Impact",
  description: "Ageing concern in India and the advocacy work of Shehjaar Homes.",
};

const conferences = [
  { year: "2024", theme: "Ageing — A National Challenge: Our Responsibility", img: "/images/center-2.png" },
  { year: "2023", theme: "Ageing, A National Challenge: Our Initiatives", img: "/images/center-1.png" },
  { year: "2019", theme: "Ageing & Senior Care: A Collective National Responsibility", img: "/images/center-2.png" },
];

export default function ImpactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Ageing concern"
        title="The scale of the challenge"
        subtitle="Understanding ageing in India — and our response."
        accent="wine"
        breadcrumb={[{ label: "Impact" }]}
      />

      {/* Ageing stats — infographic */}
      <Section tone="dark">
        <SectionHeader eyebrow="The numbers" title="Ageing in India" invert />
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {ageingStats.map((s, i) => (
            <AnimateOnScroll key={s.label} animation="scale-in" delay={i * 80}>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-7 text-center">
                <div className="font-display text-4xl font-bold text-white sm:text-5xl">
                  <CountUp end={s.number} />
                </div>
                {s.sub && <div className="mt-1 text-lg font-semibold text-accent-400">{s.sub}</div>}
                <div className="mt-2 text-sm text-stone-400">{s.label}</div>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
        <p className="mx-auto mt-12 max-w-3xl text-center text-lg text-stone-300">
          We are involved in every initiative that improves the quality of life of senior citizens — through awareness
          and an enabled society — so the elderly can lead protected, productive lives with easy access to opportunities
          and support services.
        </p>
      </Section>

      {/* Pull quote */}
      <Section tone="warm">
        <AnimateOnScroll animation="fade-up" className="mx-auto max-w-3xl text-center">
          <Quote className="mx-auto mb-5 h-10 w-10 text-accent-500" aria-hidden />
          <p className="font-display text-2xl font-medium italic leading-relaxed text-stone-800 sm:text-3xl">
            &ldquo;Ageing is not a burden to be managed, but a stage of life to be honoured with dignity, purpose and
            community.&rdquo;
          </p>
        </AnimateOnScroll>
      </Section>

      {/* Conference timeline */}
      <Section>
        <SectionHeader
          eyebrow="Advocacy"
          title="National Conferences at Haridwar"
          subtitle="Convening leaders, members and experts on ageing — 2019, 2023 and 2024."
        />
        <div className="mx-auto max-w-4xl space-y-12">
          {conferences.map((c, i) => (
            <AnimateOnScroll key={c.year} animation="fade-up" delay={i * 80}>
              <Card variant="elevated" className="overflow-hidden p-0">
                <div className="grid sm:grid-cols-2">
                  <div className="relative aspect-[16/10] sm:aspect-auto">
                    <Image src={c.img} alt={`National Conference ${c.year}`} fill sizes="(max-width:640px) 100vw, 50vw" className="object-cover" />
                  </div>
                  <div className="flex flex-col justify-center p-8">
                    <span className="font-display text-4xl font-bold text-brand-700">{c.year}</span>
                    <p className="mt-3 text-lg leading-relaxed text-stone-700">{c.theme}</p>
                  </div>
                </div>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      </Section>
    </>
  );
}
