import { adminListVolunteer } from "@/lib/admin-data";
import { AdminHeader } from "@/components/admin/ui";
import { ModuleScaffold } from "@/components/admin/ModuleScaffold";

export default async function AdminVolunteersPage() {
  const items = await adminListVolunteer();
  return (
    <>
      <AdminHeader title="Volunteers" description="Manage volunteer opportunities and review applications." />
      <ModuleScaffold
        title="Volunteer opportunities"
        rows={items.map((o) => ({ id: o.id, label: o.title, meta: o.is_open ? "open" : "closed" }))}
      />
    </>
  );
}
