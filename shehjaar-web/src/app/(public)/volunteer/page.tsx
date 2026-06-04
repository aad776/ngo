import type { Metadata } from "next";
import { HandHeart, Handshake } from "lucide-react";
import { getVolunteerOpportunities } from "@/lib/data";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { VolunteerForm } from "@/components/forms/VolunteerForm";

export const metadata: Metadata = {
  title: "Volunteer",
  description: "Volunteer or partner with Shehjaar Homes to support senior citizens.",
};

export default async function VolunteerPage() {
  const opportunities = await getVolunteerOpportunities();

  return (
    <>
      <PageHeader
        title="Get Involved"
        subtitle="Whether you give your time or partner with us, every contribution helps an elder feel cared for."
      />

      <Section>
        <SectionHeader eyebrow="Ways to help" title="Volunteer Opportunities" />
        <div className="grid gap-6 sm:grid-cols-2">
          {opportunities.map((o, i) => (
            <Card key={o.id} className="hover:translate-y-0">
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
                {i % 2 === 0 ? <HandHeart className="h-6 w-6" aria-hidden /> : <Handshake className="h-6 w-6" aria-hidden />}
              </div>
              <h3 className="text-lg font-semibold">{o.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{o.description}</p>
              {o.commitment && <p className="mt-3 text-xs font-medium uppercase tracking-wide text-brand-500">Commitment: {o.commitment}</p>}
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <div className="mx-auto max-w-2xl">
          <SectionHeader eyebrow="Join us" title="Apply to volunteer" subtitle="Tell us a little about yourself and we'll be in touch." />
          <VolunteerForm opportunities={opportunities} />
        </div>
      </Section>
    </>
  );
}
