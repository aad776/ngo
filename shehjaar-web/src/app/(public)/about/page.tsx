import type { Metadata } from "next";
import Image from "next/image";
import { Target, Eye, HeartHandshake } from "lucide-react";
import { getSettings } from "@/lib/data";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Shehjaar Homes is a not-for-profit working for the care and welfare of senior citizens across India since 2005.",
};

export default async function AboutPage() {
  const { about } = await getSettings();

  return (
    <>
      <PageHeader
        title="About Us"
        subtitle="Shehjaar Homes operates with the single-minded focus of empowering the elderly in India — through best practices, modern technology and timeless values."
      />

      <Section>
        <SectionHeader eyebrow="Who we are" title="Welcome to Shehjaar Homes" />
        <p className="mx-auto max-w-3xl text-center text-lg leading-relaxed text-ink-600">{about.description}</p>
      </Section>

      <Section tone="muted">
        <div className="grid gap-6 md:grid-cols-2">
          <Card className="hover:translate-y-0">
            <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
              <Target className="h-6 w-6" aria-hidden />
            </div>
            <h3 className="text-xl font-semibold">Our Mission</h3>
            <p className="mt-3 leading-relaxed text-ink-600">{about.mission}</p>
          </Card>
          <Card className="hover:translate-y-0">
            <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-accentblue-50 text-accentblue-600">
              <Eye className="h-6 w-6" aria-hidden />
            </div>
            <h3 className="text-xl font-semibold">Our Vision</h3>
            <p className="mt-3 leading-relaxed text-ink-600">{about.vision}</p>
          </Card>
        </div>
      </Section>

      <Section>
        <SectionHeader eyebrow="What guides us" title="Our Values" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {about.values.map((v) => (
            <Card key={v.title}>
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-warm-400/20 text-warm-600">
                <HeartHandshake className="h-6 w-6" aria-hidden />
              </div>
              <h3 className="text-lg font-semibold">{v.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{v.body}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="cream">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold">Why Shehjaar Homes?</h2>
            <div className="mt-4 h-1 w-20 rounded-full bg-warm-500" />
            <div className="mt-6 space-y-4 text-ink-600">
              <p>
                The emerging challenge of the 21st century is the ageing population. The number of senior citizens in
                India rose from 19.8 million in 1951 to 104 million in 2011 (about 9%), and is projected to reach 323
                million (about 20%) by 2050.
              </p>
              <p>
                With the fragmentation of the joint family system, many elderly lack emotional, physical and financial
                support. The National Policy on Older Persons recognises NGOs as a vital mechanism to provide friendly,
                affordable services to the elderly — and that is the gap Shehjaar Homes fills.
              </p>
            </div>
          </div>
          <Image
            src="/images/center-2.png"
            alt="A Shehjaar Homes community gathering"
            width={720}
            height={520}
            className="rounded-3xl object-cover shadow-lift"
          />
        </div>
      </Section>
    </>
  );
}
