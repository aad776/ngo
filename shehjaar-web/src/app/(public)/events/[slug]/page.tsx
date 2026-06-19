import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, MapPin, ArrowLeft, ArrowRight, Facebook, Twitter, Star, RefreshCw } from "lucide-react";
import { format } from "date-fns";
import { getEventBySlug, getEvents } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { RichText } from "@/components/RichText";
import { env } from "@/lib/env";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) return { title: "Event not found" };
  return { title: event.title, description: event.summary ?? undefined };
}

function EventTypeBadge({ type }: { type: "featured" | "regular" }) {
  if (type === "featured") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-purple-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-purple-700">
        <Star className="h-3 w-3" aria-hidden /> Featured Event
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-teal-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-teal-700">
      <RefreshCw className="h-3 w-3" aria-hidden /> Regular Activity
    </span>
  );
}

export default async function EventDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const event = await getEventBySlug(slug);
  if (!event) notFound();

  const allEvents = await getEvents();
  // Prefer related events from the same category; fall back to mixed if not enough
  const sameType = allEvents.filter((e) => e.slug !== slug && e.event_type === event.event_type);
  const related = sameType.length >= 3
    ? sameType.slice(0, 3)
    : [...sameType, ...allEvents.filter((e) => e.slug !== slug && e.event_type !== event.event_type)].slice(0, 3);

  const shareUrl = `${env.siteUrl}/events/${slug}`;
  const isFeatured = event.event_type === "featured";

  return (
    <article>
      {/* Cover with title overlay */}
      <header className="relative">
        <div className="relative h-[52vh] min-h-[360px] w-full">
          <Image
            src={event.cover_url ?? "/images/center-2.png"}
            alt={event.title}
            fill
            sizes="100vw"
            priority
            className="object-cover"
          />
          <div
            className={`absolute inset-0 ${
              isFeatured
                ? "bg-gradient-to-t from-purple-950/85 via-purple-950/40 to-purple-950/30"
                : "bg-gradient-to-t from-teal-950/85 via-teal-950/40 to-teal-950/30"
            }`}
          />
        </div>
        <Container className="absolute inset-x-0 bottom-0 pb-10">
          <Link href="/events" className="inline-flex items-center gap-1 text-sm font-semibold text-white/80 transition-colors hover:text-white">
            <ArrowLeft className="h-4 w-4" /> All events
          </Link>
          <div className="mt-3">
            <EventTypeBadge type={event.event_type} />
          </div>
          <h1 className="mt-3 max-w-3xl font-display text-3xl font-bold leading-tight text-white sm:text-5xl">{event.title}</h1>
        </Container>
      </header>

      {/* Info bar */}
      <div className="border-b border-stone-200 bg-stone-50">
        <Container className="flex flex-wrap items-center gap-x-8 gap-y-3 py-5 text-sm text-stone-600">
          {event.starts_at && (
            <span className="flex items-center gap-2">
              <CalendarDays className={`h-4 w-4 ${isFeatured ? "text-purple-600" : "text-teal-600"}`} />
              {format(new Date(event.starts_at), "EEEE, d MMMM yyyy")}
            </span>
          )}
          {event.location && (
            <span className="flex items-center gap-2">
              <MapPin className={`h-4 w-4 ${isFeatured ? "text-purple-600" : "text-teal-600"}`} />
              {event.location}
            </span>
          )}
          <span className="ml-auto flex items-center gap-3">
            <span className="text-xs font-medium uppercase tracking-wide text-stone-400">Share</span>
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noreferrer" aria-label="Share on Facebook" className={`grid h-8 w-8 place-items-center rounded-full bg-white shadow-soft transition-colors ${isFeatured ? "text-purple-600 hover:bg-purple-50" : "text-teal-600 hover:bg-teal-50"}`}>
              <Facebook className="h-4 w-4" aria-hidden />
            </a>
            <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(event.title)}`} target="_blank" rel="noreferrer" aria-label="Share on Twitter" className={`grid h-8 w-8 place-items-center rounded-full bg-white shadow-soft transition-colors ${isFeatured ? "text-purple-600 hover:bg-purple-50" : "text-teal-600 hover:bg-teal-50"}`}>
              <Twitter className="h-4 w-4" aria-hidden />
            </a>
          </span>
        </Container>
      </div>

      <Container className="max-w-3xl py-14">
        <RichText html={event.body} />
      </Container>

      {related.length > 0 && (
        <section className="border-t border-stone-200 bg-stone-50 py-16">
          <Container>
            <h2 className="mb-8 font-display text-2xl font-bold">
              More {isFeatured ? "featured events" : "activities"}
            </h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((e) => (
                <Link key={e.id} href={`/events/${e.slug}`} className="group block">
                  <Card className="flex h-full flex-col overflow-hidden p-0">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image src={e.cover_url ?? "/images/center-2.png"} alt={e.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <EventTypeBadge type={e.event_type} />
                      {e.starts_at && <p className={`mt-2 text-xs font-semibold uppercase tracking-wide ${e.event_type === "featured" ? "text-purple-600" : "text-teal-600"}`}>{format(new Date(e.starts_at), "d MMM yyyy")}</p>}
                      <h3 className="mt-1 line-clamp-2 font-semibold leading-snug">{e.title}</h3>
                      <span className={`mt-3 inline-flex items-center gap-1 text-sm font-semibold ${e.event_type === "featured" ? "text-purple-600" : "text-teal-600"}`}>
                        Details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                      </span>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}
    </article>
  );
}
