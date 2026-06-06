import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CalendarDays, MapPin, ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { getEvents } from "@/lib/data";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export const metadata: Metadata = { title: "Events", description: "Upcoming and past events at Shehjaar Homes." };

function DateBadge({ date }: { date: string }) {
  const d = new Date(date);
  return (
    <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-brand-600 text-white shadow-soft">
      <span className="text-xs font-semibold uppercase tracking-wide">{format(d, "MMM")}</span>
      <span className="font-display text-2xl font-bold leading-none">{format(d, "d")}</span>
    </div>
  );
}

export default async function EventsPage() {
  const events = await getEvents();
  const [featured, ...rest] = events;

  return (
    <>
      <PageHeader
        eyebrow="Gatherings"
        title="Events & Conferences"
        subtitle="Celebrations, conferences and milestones across our centres."
        accent="brand"
        breadcrumb={[{ label: "Events" }]}
      />

      {events.length === 0 ? (
        <Section>
          <p className="text-center text-stone-600">No events yet — please check back soon.</p>
        </Section>
      ) : (
        <>
          {/* Featured */}
          <Section>
            <AnimateOnScroll animation="fade-up">
              <Link href={`/events/${featured.slug}`} className="group block">
                <Card variant="elevated" className="overflow-hidden p-0">
                  <div className="grid lg:grid-cols-2">
                    <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
                      <Image
                        src={featured.cover_url ?? "/images/center-2.png"}
                        alt={featured.title}
                        fill
                        sizes="(max-width:1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-col justify-center p-8 sm:p-10">
                      <span className="inline-block w-fit rounded-full bg-accent-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent-700">
                        Featured
                      </span>
                      {featured.starts_at && (
                        <p className="mt-4 flex items-center gap-2 text-sm font-medium text-brand-600">
                          <CalendarDays className="h-4 w-4" aria-hidden /> {format(new Date(featured.starts_at), "EEEE, d MMMM yyyy")}
                        </p>
                      )}
                      <h2 className="mt-2 font-display text-2xl font-bold leading-snug sm:text-3xl">{featured.title}</h2>
                      {featured.location && (
                        <p className="mt-2 flex items-center gap-2 text-sm text-stone-500">
                          <MapPin className="h-4 w-4" aria-hidden /> {featured.location}
                        </p>
                      )}
                      <p className="mt-4 text-stone-600">{featured.summary}</p>
                      <span className="mt-6 inline-flex items-center gap-1 font-semibold text-brand-600">
                        View details <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                      </span>
                    </div>
                  </div>
                </Card>
              </Link>
            </AnimateOnScroll>
          </Section>

          {/* Past / more events */}
          {rest.length > 0 && (
            <Section tone="muted">
              <Container>
                <h2 className="mb-8 font-display text-2xl font-bold sm:text-3xl">More events</h2>
                <div className="space-y-4">
                  {rest.map((e, i) => (
                    <AnimateOnScroll key={e.id} animation="fade-up" delay={i * 60}>
                      <Link href={`/events/${e.slug}`} className="group block">
                        <Card className="flex items-center gap-5">
                          {e.starts_at && <DateBadge date={e.starts_at} />}
                          <div className="min-w-0 flex-1">
                            <h3 className="font-semibold leading-snug text-stone-900">{e.title}</h3>
                            {e.location && (
                              <p className="mt-1 flex items-center gap-1.5 text-sm text-stone-500">
                                <MapPin className="h-3.5 w-3.5" aria-hidden /> {e.location}
                              </p>
                            )}
                            <p className="mt-1 line-clamp-1 text-sm text-stone-600">{e.summary}</p>
                          </div>
                          <ArrowRight className="hidden h-5 w-5 shrink-0 text-stone-400 transition-all group-hover:translate-x-1 group-hover:text-brand-600 sm:block" aria-hidden />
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
