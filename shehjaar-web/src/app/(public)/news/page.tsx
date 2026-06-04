import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { getNews } from "@/lib/data";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "News & Announcements",
  description: "The latest news and announcements from Shehjaar Homes.",
};

export default async function NewsPage() {
  const news = await getNews();

  return (
    <>
      <PageHeader title="News & Announcements" subtitle="Stories and updates from across our centres." />
      <Section>
        {news.length === 0 ? (
          <p className="text-center text-ink-600">No articles yet — please check back soon.</p>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {news.map((n) => (
              <Card key={n.id} className="flex flex-col overflow-hidden p-0">
                {n.cover_url && (
                  <Image src={n.cover_url} alt={n.title} width={600} height={360} className="h-44 w-full object-cover" />
                )}
                <div className="flex flex-1 flex-col p-6">
                  {n.published_at && (
                    <p className="text-xs font-medium uppercase tracking-wide text-brand-500">
                      {format(new Date(n.published_at), "d MMM yyyy")}
                    </p>
                  )}
                  <h2 className="mt-2 text-lg font-semibold">{n.title}</h2>
                  <p className="mt-2 flex-1 text-sm text-ink-600">{n.excerpt}</p>
                  <Link href={`/news/${n.slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                    Read more <ArrowRight className="h-4 w-4" />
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
