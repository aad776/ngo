import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Download } from "lucide-react";
import { format } from "date-fns";
import { getNewsletterBySlug } from "@/lib/data";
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

  return (
    <article className="py-14">
      <Container className="max-w-3xl">
        <Link href="/newsletter" className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
          <ArrowLeft className="h-4 w-4" /> Archive
        </Link>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {n.issue_number != null && (
            <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-600">Issue {n.issue_number}</span>
          )}
          {n.published_at && <span className="text-sm text-ink-500">{format(new Date(n.published_at), "d MMMM yyyy")}</span>}
        </div>
        <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">{n.title}</h1>
        {n.summary && <p className="mt-3 text-lg text-ink-600">{n.summary}</p>}

        {n.pdf_url && (
          <div className="mt-6">
            <ButtonLink href={n.pdf_url} variant="secondary">
              <Download className="h-4 w-4" /> Download PDF
            </ButtonLink>
          </div>
        )}

        <div className="mt-8">
          <RichText html={n.body} />
        </div>
      </Container>
    </article>
  );
}
