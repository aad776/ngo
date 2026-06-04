import type { Metadata } from "next";
import { getPrograms } from "@/lib/data";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";

export const metadata: Metadata = {
  title: "Programs",
  description: "Healthcare access, nutritious meals, recreational activities and companionship for senior citizens.",
};

export default async function ProgramsPage() {
  const programs = await getPrograms();

  return (
    <>
      <PageHeader title="Our Programs" subtitle="Initiatives that create lasting change for the elderly we serve." />
      <Section>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2">
          {programs.map((p) => (
            <Card key={p.id} className="flex gap-5 hover:translate-y-0">
              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                <Icon name={p.icon} className="h-8 w-8" />
              </div>
              <div>
                <h2 className="text-xl font-semibold">{p.title}</h2>
                <p className="mt-2 leading-relaxed text-ink-600">{p.description || p.summary}</p>
              </div>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
