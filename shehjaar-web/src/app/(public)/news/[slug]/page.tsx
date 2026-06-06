import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Facebook, Twitter, CalendarDays } from "lucide-react";
import { format } from "date-fns";
import { getNewsBySlug, getNews } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { Card } from "@/components/ui/Card";
import { RichText } from "@/components/RichText";
import { env } from "@/lib/env";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  if (!article) return { title: "Article not found" };
  return { title: article.title, description: article.excerpt ?? undefined };
}

export default async function NewsDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getNewsBySlug(slug);
  if (!article) notFound();

  const related = (await getNews()).filter((n) => n.slug !== slug).slice(0, 3);
  const shareUrl = `${env.siteUrl}/news/${slug}`;

  return (
    <article>
      <header className="relative bg-stone-50 pt-28 pb-10 sm:pt-32">
        <div className="dot-pattern absolute inset-0 opacity-60" aria-hidden />
        <Container className="relative max-w-3xl">
          <Link href="/news" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700">
            <ArrowLeft className="h-4 w-4" /> All news
          </Link>
          {article.published_at && (
            <p className="mt-5 flex items-center gap-2 text-sm font-medium text-accent-600">
              <CalendarDays className="h-4 w-4" aria-hidden /> {format(new Date(article.published_at), "d MMMM yyyy")}
            </p>
          )}
          <h1 className="mt-2 font-display text-4xl font-bold leading-tight text-stone-900 sm:text-5xl">{article.title}</h1>
          {article.excerpt && <p className="mt-4 text-lg leading-relaxed text-stone-600">{article.excerpt}</p>}
        </Container>
      </header>

      {article.cover_url && (
        <Container className="max-w-4xl">
          <div className="relative -mt-2 aspect-[16/9] overflow-hidden rounded-4xl shadow-lift">
            <Image src={article.cover_url} alt={article.title} fill sizes="(max-width:1024px) 100vw, 896px" className="object-cover" priority />
          </div>
        </Container>
      )}

      <Container className="max-w-3xl py-12">
        <RichText html={article.body} />
        <div className="mt-10 flex items-center gap-3 border-t border-stone-200 pt-8">
          <span className="text-xs font-medium uppercase tracking-wide text-stone-400">Share</span>
          <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`} target="_blank" rel="noreferrer" aria-label="Share on Facebook" className="grid h-9 w-9 place-items-center rounded-full bg-stone-100 text-brand-600 transition-colors hover:bg-brand-50">
            <Facebook className="h-4 w-4" aria-hidden />
          </a>
          <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(article.title)}`} target="_blank" rel="noreferrer" aria-label="Share on Twitter" className="grid h-9 w-9 place-items-center rounded-full bg-stone-100 text-brand-600 transition-colors hover:bg-brand-50">
            <Twitter className="h-4 w-4" aria-hidden />
          </a>
        </div>
      </Container>

      {related.length > 0 && (
        <section className="border-t border-stone-200 bg-stone-50 py-16">
          <Container>
            <h2 className="mb-8 font-display text-2xl font-bold">More from our newsroom</h2>
            <div className="grid gap-6 md:grid-cols-3">
              {related.map((n) => (
                <Link key={n.id} href={`/news/${n.slug}`} className="group block">
                  <Card className="flex h-full flex-col overflow-hidden p-0">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image src={n.cover_url ?? "/images/center-2.png"} alt={n.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      {n.published_at && <p className="text-xs font-semibold uppercase tracking-wide text-accent-600">{format(new Date(n.published_at), "d MMM yyyy")}</p>}
                      <h3 className="mt-1 line-clamp-2 font-semibold leading-snug">{n.title}</h3>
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
