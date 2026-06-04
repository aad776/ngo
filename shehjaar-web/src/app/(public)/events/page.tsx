import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CalendarDays, MapPin, ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { getEvents } from "@/lib/data";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = { title: "Events", description: "Upcoming and past events at Shehjaar Homes." };

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <>
      <PageHeader title="Events" subtitle="Gatherings, conferences and celebrations across our centres." />
      <Section>
        {events.length === 0 ? (
          <p className="text-center text-ink-600">No events yet — please check back soon.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {events.map((e) => (
              <Card key={e.id} className="flex flex-col overflow-hidden p-0">
                {e.cover_url && (
                  <Image src={e.cover_url} alt={e.title} width={600} height={360} className="h-44 w-full object-cover" />
                )}
                <div className="flex flex-1 flex-col p-6">
                  {e.starts_at && (
                    <p className="flex items-center gap-2 text-sm text-brand-600">
                      <CalendarDays className="h-4 w-4" aria-hidden /> {format(new Date(e.starts_at), "d MMM yyyy")}
                    </p>
                  )}
                  <h2 className="mt-2 text-lg font-semibold">{e.title}</h2>
                  {e.location && (
                    <p className="mt-1 flex items-center gap-2 text-sm text-ink-500">
                      <MapPin className="h-4 w-4" aria-hidden /> {e.location}
                    </p>
                  )}
                  <p className="mt-2 flex-1 text-sm text-ink-600">{e.summary}</p>
                  <Link href={`/events/${e.slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                    Details <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
