import type { Metadata } from "next";
import { HandHeart, Handshake, Clock } from "lucide-react";
import { getVolunteerOpportunities } from "@/lib/data";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { VolunteerForm } from "@/components/forms/VolunteerForm";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export const metadata: Metadata = {
  title: "Volunteer",
  description: "Volunteer or partner with Shehjaar Homes to support senior citizens.",
};

const accents = ["accent", "brand"] as const;

export default async function VolunteerPage() {
  const opportunities = await getVolunteerOpportunities();

  return (
    <>
      <PageHeader
        eyebrow="Get involved"
        title="Be part of something beautiful"
        subtitle="Whether you give your time or partner with us, every contribution helps an elder feel cared for."
        accent="accent"
        breadcrumb={[{ label: "Volunteer" }]}
      />

      <Section>
        <SectionHeader eyebrow="Ways to help" title="Volunteer Opportunities" />
        <div className="grid gap-6 sm:grid-cols-2">
          {opportunities.map((o, i) => (
            <AnimateOnScroll key={o.id} animation="fade-up" delay={i * 80}>
              <Card variant="elevated" accent={accents[i % accents.length]} className="h-full">
                <div className={`mb-4 grid h-12 w-12 place-items-center rounded-xl ${i % 2 === 0 ? "bg-accent-50 text-accent-600" : "bg-brand-50 text-brand-600"}`}>
                  {i % 2 === 0 ? <HandHeart className="h-6 w-6" aria-hidden /> : <Handshake className="h-6 w-6" aria-hidden />}
                </div>
                <h3 className="text-lg font-semibold">{o.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{o.description}</p>
                {o.commitment && (
                  <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-stone-500">
                    <Clock className="h-3.5 w-3.5" aria-hidden /> {o.commitment}
                  </p>
                )}
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      </Section>

      <Section tone="gradient">
        <div className="mx-auto max-w-2xl">
          <SectionHeader eyebrow="Join us" title="Apply to volunteer" subtitle="Tell us a little about yourself and we'll be in touch." />
          <VolunteerForm opportunities={opportunities} />
        </div>
      </Section>
    </>
  );
}
