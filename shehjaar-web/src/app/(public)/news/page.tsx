import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { getNews } from "@/lib/data";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export const metadata: Metadata = {
  title: "News & Announcements",
  description: "The latest news and announcements from Shehjaar Homes.",
};

export default async function NewsPage() {
  const news = await getNews();
  const [featured, ...rest] = news;

  return (
    <>
      <PageHeader
        eyebrow="Updates"
        title="News & Announcements"
        subtitle="Stories and updates from across our centres."
        accent="accent"
        breadcrumb={[{ label: "News" }]}
      />

      <Section>
        {news.length === 0 ? (
          <p className="text-center text-stone-600">No articles yet — please check back soon.</p>
        ) : (
          <>
            {/* Featured */}
            <AnimateOnScroll animation="fade-up">
              <Link href={`/news/${featured.slug}`} className="group block">
                <Card variant="elevated" className="overflow-hidden p-0">
                  <div className="grid lg:grid-cols-2">
                    <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
                      <Image
                        src={featured.cover_url ?? "/images/center-1.png"}
                        alt={featured.title}
                        fill
                        sizes="(max-width:1024px) 100vw, 50vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex flex-col justify-center p-8 sm:p-10">
                      {featured.published_at && (
                        <span className="inline-block w-fit rounded-full bg-accent-100 px-3 py-1 text-xs font-semibold text-accent-700">
                          {format(new Date(featured.published_at), "d MMM yyyy")}
                        </span>
                      )}
                      <h2 className="mt-3 font-display text-2xl font-bold leading-snug sm:text-3xl">{featured.title}</h2>
                      <p className="mt-4 text-stone-600">{featured.excerpt}</p>
                      <span className="mt-6 inline-flex items-center gap-1 font-semibold text-brand-600">
                        Read more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                      </span>
                    </div>
                  </div>
                </Card>
              </Link>
            </AnimateOnScroll>

            {/* Magazine grid */}
            {rest.length > 0 && (
              <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((n, i) => (
                  <AnimateOnScroll key={n.id} animation="fade-up" delay={i * 70}>
                    <Link href={`/news/${n.slug}`} className="group block h-full">
                      <Card className="flex h-full flex-col overflow-hidden p-0">
                        <div className="relative aspect-[16/10] overflow-hidden">
                          <Image
                            src={n.cover_url ?? "/images/center-2.png"}
                            alt={n.title}
                            fill
                            sizes="(max-width:768px) 100vw, 33vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                          />
                        </div>
                        <div className="flex flex-1 flex-col p-6">
                          {n.published_at && (
                            <p className="text-xs font-semibold uppercase tracking-wide text-accent-600">
                              {format(new Date(n.published_at), "d MMM yyyy")}
                            </p>
                          )}
                          <h3 className="mt-2 font-semibold leading-snug">{n.title}</h3>
                          <p className="mt-2 flex-1 text-sm text-stone-600">{n.excerpt}</p>
                          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                            Read more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                          </span>
                        </div>
                      </Card>
                    </Link>
                  </AnimateOnScroll>
                ))}
              </div>
            )}
          </>
        )}
      </Section>
    </>
  );
}
