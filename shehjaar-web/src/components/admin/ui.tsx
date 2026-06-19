import Link from "next/link";
import { cn } from "@/lib/utils";

export function AdminHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold">{title}</h1>
        {description && <p className="mt-1 text-sm text-stone-600">{description}</p>}
      </div>
      {action && (
        <Link href={action.href} className="rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">
          {action.label}
        </Link>
      )}
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    published: "bg-brand-50 text-brand-700",
    draft: "bg-amber-50 text-amber-700",
    archived: "bg-stone-100 text-stone-600",
  };
  return (
    <span className={cn("rounded-full px-2.5 py-0.5 text-xs font-medium capitalize", styles[status] ?? "bg-stone-100 text-stone-600")}>
      {status}
    </span>
  );
}

export function EventTypeBadge({ type }: { type: string }) {
  const isFeatured = type === "featured";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
        isFeatured
          ? "bg-purple-50 text-purple-700"
          : "bg-teal-50 text-teal-700",
      )}
    >
      {isFeatured ? "★ Featured" : "↻ Regular"}
    </span>
  );
}

export function Panel({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("rounded-2xl border border-brand-100 bg-white p-5 shadow-soft", className)}>{children}</div>;
}

export const fieldClass =
  "w-full rounded-xl border-2 border-brand-100 bg-white px-4 py-2.5 text-sm focus:border-brand-500 focus:outline-none";
export const labelClass = "mb-1 block text-sm font-medium text-stone-700";
