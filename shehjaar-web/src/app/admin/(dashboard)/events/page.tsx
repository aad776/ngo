import Link from "next/link";
import { format } from "date-fns";
import { adminListEvents } from "@/lib/admin-data";
import { deleteEvent } from "@/app/admin/actions";
import { AdminHeader, Panel, StatusBadge, EventTypeBadge } from "@/components/admin/ui";
import type { EventType } from "@/lib/types";

const TABS: { label: string; value: EventType | "all" }[] = [
  { label: "All", value: "all" },
  { label: "★ Featured", value: "featured" },
  { label: "↻ Regular", value: "regular" },
];

export default async function AdminEventsPage({
  searchParams,
}: {
  searchParams: Promise<{ type?: string }>;
}) {
  const { type } = await searchParams;
  const activeFilter = (type === "featured" || type === "regular") ? type : "all";
  const events = await adminListEvents(activeFilter === "all" ? undefined : activeFilter as EventType);

  return (
    <>
      <AdminHeader
        title="Events"
        description="Create and publish events, conferences and activities."
        action={{ href: "/admin/events/new", label: "New event" }}
      />

      {/* Filter tabs */}
      <div className="mb-4 flex gap-2">
        {TABS.map((tab) => (
          <Link
            key={tab.value}
            href={tab.value === "all" ? "/admin/events" : `/admin/events?type=${tab.value}`}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
              activeFilter === tab.value
                ? "bg-brand-500 text-white shadow-soft"
                : "bg-brand-50 text-stone-600 hover:bg-brand-100"
            }`}
          >
            {tab.label}
          </Link>
        ))}
      </div>

      <Panel className="p-0">
        <table className="w-full text-sm">
          <thead className="border-b border-brand-100 text-left text-xs uppercase tracking-wide text-stone-500">
            <tr>
              <th className="px-5 py-3">Title</th>
              <th className="px-5 py-3">Type</th>
              <th className="px-5 py-3">Date</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-5 py-8 text-center text-stone-500">
                  No events found.
                </td>
              </tr>
            ) : (
              events.map((e) => (
                <tr key={e.id} className="border-b border-brand-50 last:border-0">
                  <td className="px-5 py-3 font-medium">{e.title}</td>
                  <td className="px-5 py-3"><EventTypeBadge type={e.event_type} /></td>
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
              ))
            )}
          </tbody>
        </table>
      </Panel>
    </>
  );
}
