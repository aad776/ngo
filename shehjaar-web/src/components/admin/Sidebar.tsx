"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Home,
  Info,
  HeartPulse,
  Images,
  CalendarDays,
  Newspaper,
  Mail,
  HandHeart,
  Settings,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { signOut } from "@/app/admin/actions";

const nav = [
  { href: "/admin", label: "Dashboard", Icon: LayoutDashboard },
  { href: "/admin/homepage", label: "Homepage", Icon: Home },
  { href: "/admin/about", label: "About", Icon: Info },
  { href: "/admin/programs", label: "Programs", Icon: HeartPulse },
  { href: "/admin/gallery", label: "Gallery", Icon: Images },
  { href: "/admin/events", label: "Events", Icon: CalendarDays },
  { href: "/admin/news", label: "News", Icon: Newspaper },
  { href: "/admin/newsletters", label: "Newsletters", Icon: Mail },
  { href: "/admin/volunteers", label: "Volunteers", Icon: HandHeart },
  { href: "/admin/settings", label: "Contact & Settings", Icon: Settings },
];

export function Sidebar({ name, role }: { name: string; role: string }) {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/admin" ? pathname === "/admin" : pathname.startsWith(href));

  return (
    <aside className="flex w-64 shrink-0 flex-col border-r border-brand-100 bg-white">
      <div className="border-b border-brand-100 px-5 py-4">
        <Link href="/admin" className="font-display text-lg font-semibold text-brand-600">Shehjaar Admin</Link>
        <p className="mt-1 truncate text-xs text-stone-500">{name} · {role}</p>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto p-3">
        {nav.map(({ href, label, Icon }) => (
          <Link
            key={href}
            href={href}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-stone-700 hover:bg-brand-50",
              isActive(href) && "bg-brand-50 text-brand-700",
            )}
          >
            <Icon className="h-4 w-4" aria-hidden />
            {label}
          </Link>
        ))}
      </nav>

      <div className="space-y-2 border-t border-brand-100 p-3">
        <a href="/" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-xl px-3 py-2 text-sm text-stone-600 hover:bg-brand-50">
          <ExternalLink className="h-4 w-4" aria-hidden /> View site
        </a>
        <form action={signOut}>
          <button className="w-full rounded-xl px-3 py-2 text-left text-sm font-medium text-red-600 hover:bg-red-50">
            Sign out
          </button>
        </form>
      </div>
    </aside>
  );
}
