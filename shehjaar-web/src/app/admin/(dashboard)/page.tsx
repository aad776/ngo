import Link from "next/link";
import { HeartPulse, Newspaper, CalendarDays, Mail, Images, HandHeart } from "lucide-react";
import { isSupabaseConfigured } from "@/lib/env";
import {
  adminListPrograms,
  adminListNews,
  adminListEvents,
  adminListNewsletters,
  adminListVolunteer,
  adminListImages,
} from "@/lib/admin-data";
import { AdminHeader, Panel } from "@/components/admin/ui";

export default async function AdminDashboard() {
  const [programs, news, events, newsletters, volunteer, images] = await Promise.all([
    adminListPrograms(),
    adminListNews(),
    adminListEvents(),
    adminListNewsletters(),
    adminListVolunteer(),
    adminListImages(),
  ]);

  const cards = [
    { href: "/admin/programs", label: "Programs", count: programs.length, Icon: HeartPulse },
    { href: "/admin/news", label: "News articles", count: news.length, Icon: Newspaper },
    { href: "/admin/events", label: "Events", count: events.length, Icon: CalendarDays },
    { href: "/admin/newsletters", label: "Newsletters", count: newsletters.length, Icon: Mail },
    { href: "/admin/gallery", label: "Gallery images", count: images.length, Icon: Images },
    { href: "/admin/volunteers", label: "Volunteer roles", count: volunteer.length, Icon: HandHeart },
  ];

  return (
    <>
      <AdminHeader title="Dashboard" description="Manage all website content from one place." />

      {!isSupabaseConfigured && (
        <Panel className="mb-6 border-warm-400 bg-warm-400/10">
          <p className="text-sm text-warm-600">
            <strong>Demo mode.</strong> Supabase isn’t configured, so counts below reflect built-in sample content and
            edits won’t persist. Add your keys to <code>.env.local</code> and run the migrations to go live.
          </p>
        </Panel>
      )}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(({ href, label, count, Icon }) => (
          <Link key={href} href={href}>
            <Panel className="transition hover:-translate-y-0.5 hover:shadow-card">
              <div className="flex items-center justify-between">
                <Icon className="h-6 w-6 text-brand-500" aria-hidden />
                <span className="text-3xl font-semibold">{count}</span>
              </div>
              <p className="mt-3 text-sm font-medium text-stone-700">{label}</p>
            </Panel>
          </Link>
        ))}
      </div>
    </>
  );
}
