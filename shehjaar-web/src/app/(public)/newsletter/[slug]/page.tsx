import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Download, FileText } from "lucide-react";
import { format } from "date-fns";
import { getNewsletterBySlug, getNewsletters } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { RichText } from "@/components/RichText";
import { ButtonLink } from "@/components/ui/Button";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const n = await getNewsletterBySlug(slug);
  if (!n) return { title: "Newsletter not found" };
  return { title: n.title, description: n.summary ?? undefined };
}

export default async function NewsletterDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const n = await getNewsletterBySlug(slug);
  if (!n) notFound();

  const all = await getNewsletters();
  const idx = all.findIndex((x) => x.slug === slug);
  const newer = idx > 0 ? all[idx - 1] : null; // list is newest-first
  const older = idx >= 0 && idx < all.length - 1 ? all[idx + 1] : null;

  return (
    <article className="bg-stone-100">
      <div className="pt-28 sm:pt-32">
        <Container className="max-w-3xl pb-16">
          <Link href="/newsletter" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600 hover:text-brand-700">
            <ArrowLeft className="h-4 w-4" /> Archive
          </Link>

          <div className="mt-6 rounded-4xl bg-stone-50 p-8 shadow-card sm:p-12">
            <div className="flex flex-wrap items-center gap-3">
              {n.issue_number != null && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-600 px-3 py-1 text-xs font-bold text-white">
                  <FileText className="h-3.5 w-3.5" aria-hidden /> Issue {n.issue_number}
                </span>
              )}
              {n.published_at && <span className="text-sm text-stone-500">{format(new Date(n.published_at), "d MMMM yyyy")}</span>}
            </div>
            <h1 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">{n.title}</h1>
            {n.summary && <p className="mt-3 text-lg text-stone-600">{n.summary}</p>}

            {n.pdf_url && (
              <div className="mt-6">
                <ButtonLink href={n.pdf_url} variant="accent">
                  <Download className="h-4 w-4" aria-hidden /> Download PDF
                </ButtonLink>
              </div>
            )}

            <div className="mt-8 border-t border-stone-200 pt-8">
              <RichText html={n.body} />
            </div>
          </div>

          {/* Prev / next */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {older ? (
              <Link href={`/newsletter/${older.slug}`} className="group rounded-2xl bg-stone-50 p-5 shadow-soft transition-shadow hover:shadow-card">
                <span className="flex items-center gap-1 text-xs font-semibold uppercase tracking-wide text-stone-400">
                  <ArrowLeft className="h-3.5 w-3.5" /> Older issue
                </span>
                <p className="mt-1 font-semibold text-stone-800 group-hover:text-brand-600">{older.title}</p>
              </Link>
            ) : <span className="hidden sm:block" />}
            {newer && (
              <Link href={`/newsletter/${newer.slug}`} className="group rounded-2xl bg-stone-50 p-5 text-right shadow-soft transition-shadow hover:shadow-card">
                <span className="flex items-center justify-end gap-1 text-xs font-semibold uppercase tracking-wide text-stone-400">
                  Newer issue <ArrowRight className="h-3.5 w-3.5" />
                </span>
                <p className="mt-1 font-semibold text-stone-800 group-hover:text-brand-600">{newer.title}</p>
              </Link>
            )}
          </div>
        </Container>
      </div>
    </article>
  );
}
