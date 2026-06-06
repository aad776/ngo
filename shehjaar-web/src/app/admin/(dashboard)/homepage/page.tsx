import { getSettings } from "@/lib/data";
import { AdminHeader, Panel } from "@/components/admin/ui";
import { ModuleScaffold } from "@/components/admin/ModuleScaffold";

export default async function AdminHomepagePage() {
  const { hero, mission } = await getSettings();
  return (
    <>
      <AdminHeader title="Homepage" description="Edit the hero, mission statement and homepage imagery." />
      <Panel className="mb-6">
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-stone-500">Current hero</h2>
        <p className="font-display text-xl">{hero.title}</p>
        <p className="mt-1 text-sm text-stone-600">{hero.subtitle}</p>
        <p className="mt-3 text-sm font-semibold uppercase tracking-wide text-stone-500">Mission</p>
        <p className="text-sm text-stone-600">{mission.statement}</p>
      </Panel>
      <ModuleScaffold
        title="Homepage editor"
        rows={[
          { id: "hero", label: "Hero (badge, title, subtitle, CTAs, images)" },
          { id: "mission", label: "Mission statement & help section" },
        ]}
      />
    </>
  );
}
