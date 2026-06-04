import { requireStaff } from "@/lib/auth";
import { Sidebar } from "@/components/admin/Sidebar";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  // Server-side guard: redirects to /admin/login or /admin/denied as needed.
  const profile = await requireStaff();

  return (
    <div className="flex min-h-screen">
      <Sidebar name={profile.full_name ?? "Staff"} role={profile.role} />
      <div className="flex-1 overflow-x-hidden">
        <div className="mx-auto max-w-5xl px-6 py-8">{children}</div>
      </div>
    </div>
  );
}
