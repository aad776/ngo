import Link from "next/link";
import { format } from "date-fns";
import { adminListNewsletters } from "@/lib/admin-data";
import { deleteNewsletter } from "@/app/admin/actions";
import { AdminHeader, Panel, StatusBadge } from "@/components/admin/ui";

export default async function AdminNewslettersPage() {
  const items = await adminListNewsletters();

  return (
    <>
      <AdminHeader
        title="Newsletters"
        description="Compose, attach a PDF, publish and archive issues."
        action={{ href: "/admin/newsletters/new", label: "New newsletter" }}
      />
      <Panel className="p-0">
        <table className="w-full text-sm">
          <thead className="border-b border-brand-100 text-left text-xs uppercase tracking-wide text-stone-500">
            <tr>
              <th className="px-5 py-3">Title</th>
              <th className="px-5 py-3">Issue</th>
              <th className="px-5 py-3">Published</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((n) => (
              <tr key={n.id} className="border-b border-brand-50 last:border-0">
                <td className="px-5 py-3 font-medium">{n.title}</td>
                <td className="px-5 py-3 text-stone-500">{n.issue_number ?? "—"}</td>
                <td className="px-5 py-3 text-stone-500">{n.published_at ? format(new Date(n.published_at), "d MMM yyyy") : "—"}</td>
                <td className="px-5 py-3"><StatusBadge status={n.status} /></td>
                <td className="px-5 py-3">
                  <div className="flex justify-end gap-3">
                    <Link href={`/admin/newsletters/${n.id}`} className="font-medium text-brand-600">Edit</Link>
                    <form action={deleteNewsletter}>
                      <input type="hidden" name="id" value={n.id} />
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
