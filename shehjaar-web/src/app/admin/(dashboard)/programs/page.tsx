import Link from "next/link";
import { adminListPrograms } from "@/lib/admin-data";
import { deleteProgram } from "@/app/admin/actions";
import { AdminHeader, Panel, StatusBadge } from "@/components/admin/ui";

export default async function AdminProgramsPage() {
  const programs = await adminListPrograms();

  return (
    <>
      <AdminHeader
        title="Programs"
        description="Add, edit and reorder the programs shown across the site."
        action={{ href: "/admin/programs/new", label: "New program" }}
      />
      <Panel className="p-0">
        <table className="w-full text-sm">
          <thead className="border-b border-brand-100 text-left text-xs uppercase tracking-wide text-stone-500">
            <tr>
              <th className="px-5 py-3">Title</th>
              <th className="px-5 py-3">Order</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {programs.map((p) => (
              <tr key={p.id} className="border-b border-brand-50 last:border-0">
                <td className="px-5 py-3 font-medium">{p.title}</td>
                <td className="px-5 py-3 text-stone-500">{p.sort_order}</td>
                <td className="px-5 py-3"><StatusBadge status={p.status} /></td>
                <td className="px-5 py-3">
                  <div className="flex justify-end gap-3">
                    <Link href={`/admin/programs/${p.id}`} className="font-medium text-brand-600">Edit</Link>
                    <form action={deleteProgram}>
                      <input type="hidden" name="id" value={p.id} />
                      <button className="font-medium text-red-600">Delete</button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Panel>
    </>
  );
}
