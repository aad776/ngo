import type { Metadata } from "next";
import Image from "next/image";
import { Target, Eye, HeartHandshake, Crown, Users, Sprout } from "lucide-react";
import { getSettings } from "@/lib/data";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Shehjaar Homes is a not-for-profit working for the care and welfare of senior citizens across India since 2005.",
};

const timeline = [
  { year: "2005", text: "Registered as a Section 8 not-for-profit company under the Companies Act." },
  { year: "2019", text: "National Conference on Ageing & Senior Care held at Haridwar." },
  { year: "2023", text: 'Annual Conference — "Ageing, A National Challenge: Our Initiatives".' },
  { year: "2024", text: "National Conference on the International Day for Senior Citizens." },
  { year: "Today", text: "Four Senior Centres operating in Haridwar, Pune, Bhubaneshwar and Faridabad." },
];

export default async function AboutPage() {
  const { about, leadership } = await getSettings();

  return (
    <>
      <PageHeader
        eyebrow="Who we are"
        title="A cool shade for our elders"
        subtitle="Shehjaar Homes empowers the elderly in India — through best practices, modern technology and timeless values."
        accent="brand"
        breadcrumb={[{ label: "About" }]}
      />

      {/* Intro split */}
      <Section>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <AnimateOnScroll animation="slide-right">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent-600">Our story</p>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">Welcome to Shehjaar Homes</h2>
            <p className="mt-6 text-lg leading-relaxed text-stone-600">{about.description}</p>
          </AnimateOnScroll>
          <AnimateOnScroll animation="slide-left">
            <div className="relative overflow-hidden rounded-4xl shadow-lift">
              <div className="relative aspect-[4/3]">
                <Image src="/images/center-1.png" alt="Shehjaar Homes senior centre" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </Section>

      {/* Mission & Vision — glass cards */}
      <Section tone="gradient">
        <div className="grid gap-6 md:grid-cols-2">
          <AnimateOnScroll animation="fade-up">
            <Card variant="glass" accent="brand" className="h-full">
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Target className="h-6 w-6" aria-hidden />
              </div>
              <h3 className="font-display text-xl font-bold">Our Mission</h3>
              <p className="mt-3 leading-relaxed text-stone-600">{about.mission}</p>
            </Card>
          </AnimateOnScroll>
          <AnimateOnScroll animation="fade-up" delay={100}>
            <Card variant="glass" accent="accent" className="h-full">
              <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-accent-50 text-accent-600">
                <Eye className="h-6 w-6" aria-hidden />
              </div>
              <h3 className="font-display text-xl font-bold">Our Vision</h3>
              <p className="mt-3 leading-relaxed text-stone-600">{about.vision}</p>
            </Card>
          </AnimateOnScroll>
        </div>
      </Section>

      {/* Timeline */}
      <Section>
        <SectionHeader eyebrow="Our journey" title="From 2005 to today" />
        <div className="relative mx-auto max-w-3xl">
          <div className="absolute left-[19px] top-2 bottom-2 w-0.5 bg-stone-200 sm:left-1/2 sm:-translate-x-1/2" aria-hidden />
          <ol className="space-y-8">
            {timeline.map((t, i) => (
              <AnimateOnScroll as="li" key={t.year} animation="fade-up" delay={i * 60} className="relative pl-14 sm:pl-0">
                <div className={`sm:flex sm:items-center sm:gap-8 ${i % 2 ? "sm:flex-row-reverse" : ""}`}>
                  <div className="sm:w-1/2 sm:text-right" />
                  <span className="absolute left-2 top-1 grid h-9 w-9 place-items-center rounded-full bg-brand-600 text-xs font-bold text-white shadow-soft sm:left-1/2 sm:-translate-x-1/2">
                    <Sprout className="h-4 w-4" aria-hidden />
                  </span>
                  <div className={`sm:w-1/2 ${i % 2 ? "sm:pr-12 sm:text-right" : "sm:pl-12"}`}>
                    <p className="font-display text-2xl font-bold text-brand-700">{t.year}</p>
                    <p className="mt-1 text-stone-600">{t.text}</p>
                  </div>
                </div>
              </AnimateOnScroll>
            ))}
          </ol>
        </div>
      </Section>

      {/* Values */}
      <Section tone="warm">
        <SectionHeader eyebrow="What guides us" title="Our Values" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {about.values.map((v, i) => (
            <AnimateOnScroll key={v.title} animation="scale-in" delay={i * 80}>
              <Card className="h-full">
                <div className="mb-4 grid h-12 w-12 place-items-center rounded-xl bg-accent-100 text-accent-700">
                  <HeartHandshake className="h-6 w-6" aria-hidden />
                </div>
                <h3 className="text-lg font-semibold">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{v.body}</p>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      </Section>

      {/* Leadership */}
      <Section>
        <SectionHeader eyebrow="Our people" title="Leadership" subtitle="A professional board guiding our work with dignity and care." />
        <div className="grid gap-6 md:grid-cols-2">
          <Card variant="elevated" accent="wine">
            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-wine-600">
              <Crown className="h-5 w-5" aria-hidden /> Patron
            </h3>
            <p className="mt-3 text-lg text-stone-700">{leadership.patron}</p>
          </Card>
          <Card variant="elevated" accent="brand">
            <h3 className="flex items-center gap-2 font-display text-lg font-bold text-brand-600">
              <Users className="h-5 w-5" aria-hidden /> Board of Directors
            </h3>
            <ul className="mt-3 grid gap-2 text-stone-700 sm:grid-cols-2">
              {leadership.directors.map((d) => (
                <li key={d} className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-400" aria-hidden /> {d}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      {/* Why Shehjaar */}
      <Section tone="muted">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <AnimateOnScroll animation="slide-right">
            <h2 className="font-display text-3xl font-bold">Why Shehjaar Homes?</h2>
            <div className="mt-4 h-1 w-20 rounded-full bg-accent-500" />
            <div className="mt-6 space-y-4 text-stone-600">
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
          </AnimateOnScroll>
          <AnimateOnScroll animation="slide-left">
            <div className="relative overflow-hidden rounded-4xl shadow-lift">
              <div className="relative aspect-[4/3]">
                <Image src="/images/center-2.png" alt="A Shehjaar Homes community gathering" fill sizes="(max-width:1024px) 100vw, 50vw" className="object-cover" />
              </div>
            </div>
          </AnimateOnScroll>
        </div>
      </Section>
    </>
  );
}
