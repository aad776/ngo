import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section, SectionHeader } from "@/components/ui/Section";
import { ageingStats } from "@/lib/content/fallback";

export const metadata: Metadata = {
  title: "Our Impact",
  description: "Ageing concern in India and the advocacy work of Shehjaar Homes.",
};

export default function ImpactPage() {
  return (
    <>
      <PageHeader title="Ageing Concern" subtitle="The scale of the challenge — and our response." />

      <Section tone="muted">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {ageingStats.map((s) => (
            <div key={s.label} className="text-center">
              <div className="font-display text-3xl font-semibold text-ink-900 sm:text-4xl">{s.number}</div>
              {s.sub && <div className="text-lg font-semibold text-ink-600">{s.sub}</div>}
              <div className="mt-1 text-ink-600">{s.label}</div>
            </div>
          ))}
        </div>
        <p className="mx-auto mt-12 max-w-3xl border-t-2 border-brand-300 pt-6 text-center text-lg text-ink-600">
          We are involved in every initiative that improves the quality of life of senior citizens — through awareness
          and an enabled society — so the elderly can lead protected, productive lives with easy access to opportunities
          and support services.
        </p>
      </Section>

      <Section>
        <SectionHeader eyebrow="Advocacy" title="Our Impact" subtitle="National Conferences at Haridwar — 2019, 2023 & 2024." />
        <div className="mx-auto max-w-4xl space-y-12">
          <figure>
            <Image src="/images/center-2.png" alt="National Conference 2019" width={960} height={560} className="w-full rounded-3xl object-cover shadow-card" />
            <figcaption className="mt-3 text-center font-medium text-ink-700">
              2019 — Ageing &amp; Senior Care: A Collective National Responsibility
            </figcaption>
          </figure>
          <figure>
            <Image src="/images/center-1.png" alt="National Conference 2023" width={960} height={560} className="w-full rounded-3xl object-cover shadow-card" />
            <figcaption className="mt-3 text-center font-medium text-ink-700">
              2023 — Ageing, A National Challenge: Our Initiatives
            </figcaption>
          </figure>
        </div>
      </Section>
    </>
  );
}
