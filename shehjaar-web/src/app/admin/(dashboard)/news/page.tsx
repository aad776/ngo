import Link from "next/link";
import { format } from "date-fns";
import { adminListNews } from "@/lib/admin-data";
import { deleteNews } from "@/app/admin/actions";
import { AdminHeader, Panel, StatusBadge } from "@/components/admin/ui";

export default async function AdminNewsPage() {
  const news = await adminListNews();

  return (
    <>
      <AdminHeader
        title="News & Announcements"
        description="Write, publish and manage articles."
        action={{ href: "/admin/news/new", label: "New article" }}
      />
      <Panel className="p-0">
        <table className="w-full text-sm">
          <thead className="border-b border-brand-100 text-left text-xs uppercase tracking-wide text-stone-500">
            <tr>
              <th className="px-5 py-3">Title</th>
              <th className="px-5 py-3">Published</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {news.map((n) => (
              <tr key={n.id} className="border-b border-brand-50 last:border-0">
                <td className="px-5 py-3 font-medium">{n.title}</td>
                <td className="px-5 py-3 text-stone-500">{n.published_at ? format(new Date(n.published_at), "d MMM yyyy") : "—"}</td>
                <td className="px-5 py-3"><StatusBadge status={n.status} /></td>
                <td className="px-5 py-3">
                  <div className="flex justify-end gap-3">
                    <Link href={`/admin/news/${n.id}`} className="font-medium text-brand-600">Edit</Link>
                    <form action={deleteNews}>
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
