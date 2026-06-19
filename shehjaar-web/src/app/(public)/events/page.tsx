import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CalendarDays, MapPin, ArrowRight, Star, RefreshCw } from "lucide-react";
import { format } from "date-fns";
import { getEventsByType } from "@/lib/data";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export const metadata: Metadata = {
  title: "Events & Activities",
  description: "Featured events, conferences, and regular community activities at Shehjaar Homes.",
};

/* ---------- Shared sub-components ---------- */

function DateBadge({ date, accent = "brand" }: { date: string; accent?: "brand" | "purple" | "teal" }) {
  const d = new Date(date);
  const bg: Record<string, string> = {
    brand: "bg-brand-600",
    purple: "bg-purple-600",
    teal: "bg-teal-600",
  };
  return (
    <div className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl ${bg[accent]} text-white shadow-soft`}>
      <span className="text-xs font-semibold uppercase tracking-wide">{format(d, "MMM")}</span>
      <span className="font-display text-2xl font-bold leading-none">{format(d, "d")}</span>
    </div>
  );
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

/* ---------- Page ---------- */

export default async function EventsPage() {
  const [featured, regular] = await Promise.all([
    getEventsByType("featured"),
    getEventsByType("regular"),
  ]);

  const hasAny = featured.length > 0 || regular.length > 0;

  return (
    <>
      <PageHeader
        eyebrow="Gatherings"
        title="Events & Activities"
        subtitle="Conferences, celebrations, and community activities across our centres."
        accent="brand"
        breadcrumb={[{ label: "Events" }]}
      />

      {!hasAny ? (
        <Section>
          <p className="text-center text-stone-600">No events yet — please check back soon.</p>
        </Section>
      ) : (
        <>
          {/* ============================================================ */}
          {/* FEATURED EVENTS — visually prominent, official milestones     */}
          {/* ============================================================ */}
          {featured.length > 0 && (
            <Section>
              <Container>
                {/* Section heading */}
                <AnimateOnScroll animation="fade-up">
                  <div className="mb-10 flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-purple-100">
                      <Star className="h-5 w-5 text-purple-600" aria-hidden />
                    </div>
                    <div>
                      <h2 className="font-display text-2xl font-bold sm:text-3xl">Featured Events</h2>
                      <p className="text-sm text-stone-500">Official conferences, celebrations & milestones</p>
                    </div>
                  </div>
                </AnimateOnScroll>

                {/* Hero card for the latest featured event */}
                <AnimateOnScroll animation="fade-up">
                  <Link href={`/events/${featured[0].slug}`} className="group block">
                    <Card variant="elevated" className="overflow-hidden p-0">
                      <div className="grid lg:grid-cols-2">
                        <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
                          <Image
                            src={featured[0].cover_url ?? "/images/center-2.png"}
                            alt={featured[0].title}
                            fill
                            sizes="(max-width:1024px) 100vw, 50vw"
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                          />
                          {/* Purple gradient overlay */}
                          <div className="absolute inset-0 bg-gradient-to-t from-purple-950/20 to-transparent lg:bg-gradient-to-r" />
                        </div>
                        <div className="flex flex-col justify-center p-8 sm:p-10">
                          <EventTypeBadge type="featured" />
                          {featured[0].starts_at && (
                            <p className="mt-4 flex items-center gap-2 text-sm font-medium text-purple-600">
                              <CalendarDays className="h-4 w-4" aria-hidden /> {format(new Date(featured[0].starts_at), "EEEE, d MMMM yyyy")}
                            </p>
                          )}
                          <h3 className="mt-2 font-display text-2xl font-bold leading-snug sm:text-3xl">{featured[0].title}</h3>
                          {featured[0].location && (
                            <p className="mt-2 flex items-center gap-2 text-sm text-stone-500">
                              <MapPin className="h-4 w-4" aria-hidden /> {featured[0].location}
                            </p>
                          )}
                          <p className="mt-4 text-stone-600">{featured[0].summary}</p>
                          <span className="mt-6 inline-flex items-center gap-1 font-semibold text-purple-600">
                            View details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                          </span>
                        </div>
                      </div>
                    </Card>
                  </Link>
                </AnimateOnScroll>

                {/* More featured events as a grid */}
                {featured.length > 1 && (
                  <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {featured.slice(1).map((e, i) => (
                      <AnimateOnScroll key={e.id} animation="fade-up" delay={i * 80}>
                        <Link href={`/events/${e.slug}`} className="group block h-full">
                          <Card className="flex h-full flex-col overflow-hidden p-0">
                            <div className="relative aspect-[16/10] overflow-hidden">
                              <Image
                                src={e.cover_url ?? "/images/center-2.png"}
                                alt={e.title}
                                fill
                                sizes="(max-width:768px) 100vw, 33vw"
                                className="object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            </div>
                            <div className="flex flex-1 flex-col p-5">
                              <EventTypeBadge type="featured" />
                              {e.starts_at && (
                                <p className="mt-2 text-xs font-semibold uppercase tracking-wide text-purple-600">
                                  {format(new Date(e.starts_at), "d MMM yyyy")}
                                </p>
                              )}
                              <h3 className="mt-1 line-clamp-2 font-semibold leading-snug">{e.title}</h3>
                              {e.location && (
                                <p className="mt-1 flex items-center gap-1 text-xs text-stone-500">
                                  <MapPin className="h-3 w-3" aria-hidden /> {e.location}
                                </p>
                              )}
                              <span className="mt-auto inline-flex items-center gap-1 pt-3 text-sm font-semibold text-purple-600">
                                Details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                              </span>
                            </div>
                          </Card>
                        </Link>
                      </AnimateOnScroll>
                    ))}
                  </div>
                )}
              </Container>
            </Section>
          )}

          {/* ============================================================ */}
          {/* REGULAR ACTIVITIES — community-focused, warm tone             */}
          {/* ============================================================ */}
          {regular.length > 0 && (
            <Section tone="muted">
              <Container>
                {/* Section heading */}
                <AnimateOnScroll animation="fade-up">
                  <div className="mb-10 flex items-center gap-3">
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-teal-100">
                      <RefreshCw className="h-5 w-5 text-teal-600" aria-hidden />
                    </div>
                    <div>
                      <h2 className="font-display text-2xl font-bold sm:text-3xl">Regular Activities</h2>
                      <p className="text-sm text-stone-500">Recurring community sessions & wellness programmes</p>
                    </div>
                  </div>
                </AnimateOnScroll>

                <div className="space-y-4">
                  {regular.map((e, i) => (
                    <AnimateOnScroll key={e.id} animation="fade-up" delay={i * 60}>
                      <Link href={`/events/${e.slug}`} className="group block">
                        <Card className="flex items-center gap-5 transition-shadow hover:shadow-md">
                          {e.starts_at && <DateBadge date={e.starts_at} accent="teal" />}
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="font-semibold leading-snug text-stone-900">{e.title}</h3>
                              <EventTypeBadge type="regular" />
                            </div>
                            {e.location && (
                              <p className="mt-1 flex items-center gap-1.5 text-sm text-stone-500">
                                <MapPin className="h-3.5 w-3.5" aria-hidden /> {e.location}
                              </p>
                            )}
                            <p className="mt-1 line-clamp-1 text-sm text-stone-600">{e.summary}</p>
                          </div>
                          <ArrowRight className="hidden h-5 w-5 shrink-0 text-stone-400 transition-all group-hover:translate-x-1 group-hover:text-teal-600 sm:block" aria-hidden />
                        </Card>
                      </Link>
                    </AnimateOnScroll>
                  ))}
                </div>
              </Container>
            </Section>
          )}
        </>
      )}
    </>
  );
}
