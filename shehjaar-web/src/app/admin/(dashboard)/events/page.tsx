import Link from "next/link";
import { format } from "date-fns";
import { adminListEvents } from "@/lib/admin-data";
import { deleteEvent } from "@/app/admin/actions";
import { AdminHeader, Panel, StatusBadge } from "@/components/admin/ui";

export default async function AdminEventsPage() {
  const events = await adminListEvents();

  return (
    <>
      <AdminHeader
        title="Events"
        description="Create and publish events, conferences and updates."
        action={{ href: "/admin/events/new", label: "New event" }}
      />
      <Panel className="p-0">
        <table className="w-full text-sm">
          <thead className="border-b border-brand-100 text-left text-xs uppercase tracking-wide text-stone-500">
            <tr>
              <th className="px-5 py-3">Title</th>
              <th className="px-5 py-3">Date</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map((e) => (
              <tr key={e.id} className="border-b border-brand-50 last:border-0">
                <td className="px-5 py-3 font-medium">{e.title}</td>
                <td className="px-5 py-3 text-stone-500">{e.starts_at ? format(new Date(e.starts_at), "d MMM yyyy") : "—"}</td>
                <td className="px-5 py-3"><StatusBadge status={e.status} /></td>
                <td className="px-5 py-3">
                  <div className="flex justify-end gap-3">
                    <Link href={`/admin/events/${e.id}`} className="font-medium text-brand-600">Edit</Link>
                    <form action={deleteEvent}>
                      <input type="hidden" name="id" value={e.id} />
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
