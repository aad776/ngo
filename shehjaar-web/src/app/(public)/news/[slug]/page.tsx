import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import { getNewsBySlug } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { RichText } from "@/components/RichText";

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

  return (
    <article className="py-14">
      <Container className="max-w-3xl">
        <Link href="/news" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
          <ArrowLeft className="h-4 w-4" /> All news
        </Link>
        {article.published_at && (
          <p className="mt-4 text-xs font-medium uppercase tracking-wide text-brand-500">
            {format(new Date(article.published_at), "d MMMM yyyy")}
          </p>
        )}
        <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">{article.title}</h1>
        {article.cover_url && (
          <Image src={article.cover_url} alt={article.title} width={900} height={500} className="mt-6 w-full rounded-3xl object-cover shadow-card" />
        )}
        <div className="mt-8">
          <RichText html={article.body} />
        </div>
      </Container>
    </article>
  );
}
