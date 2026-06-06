import { getSettings } from "@/lib/data";
import { AdminHeader, Panel } from "@/components/admin/ui";
import { ModuleScaffold } from "@/components/admin/ModuleScaffold";

export default async function AdminAboutPage() {
  const { about } = await getSettings();
  return (
    <>
      <AdminHeader title="About" description="Edit the organisation description, mission, vision and values." />
      <Panel className="mb-6 space-y-3 text-sm text-stone-600">
        <p><strong className="text-stone-800">Description:</strong> {about.description}</p>
        <p><strong className="text-stone-800">Mission:</strong> {about.mission}</p>
        <p><strong className="text-stone-800">Vision:</strong> {about.vision}</p>
        <p><strong className="text-stone-800">Values:</strong> {about.values.map((v) => v.title).join(", ")}</p>
      </Panel>
      <ModuleScaffold
        title="About editor"
        rows={[
          { id: "description", label: "Organisation description" },
          { id: "mission", label: "Mission" },
          { id: "vision", label: "Vision" },
          { id: "values", label: "Values list" },
        ]}
      />
    </>
  );
}
