import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, MapPin, ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import { getEventBySlug } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { RichText } from "@/components/RichText";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return { title: "Event not found" };
  return { title: event.title, description: event.summary ?? undefined };
}

export default async function EventDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  return (
    <article className="py-14">
      <Container className="max-w-3xl">
        <Link href="/events" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
          <ArrowLeft className="h-4 w-4" /> All events
        </Link>
        <h1 className="mt-4 text-3xl font-semibold sm:text-4xl">{event.title}</h1>
        <div className="mt-3 flex flex-wrap gap-4 text-sm text-ink-600">
          {event.starts_at && (
            <span className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-brand-600" /> {format(new Date(event.starts_at), "EEEE, d MMMM yyyy")}</span>
          )}
          {event.location && (
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4 text-brand-600" /> {event.location}</span>
          )}
        </div>
        {event.cover_url && (
          <Image src={event.cover_url} alt={event.title} width={900} height={500} className="mt-6 w-full rounded-3xl object-cover shadow-card" />
        )}
        <div className="mt-8">
          <RichText html={event.body} />
        </div>
      </Container>
    </article>
  );
}
