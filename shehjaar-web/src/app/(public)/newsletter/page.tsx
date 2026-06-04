import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Search, Download, ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { getNewsletters } from "@/lib/data";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Newsletter Archive",
  description: "Read and download past issues of the Shehjaar Homes newsletter.",
};

export default async function NewsletterArchive({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const { q } = await searchParams;
  const newsletters = await getNewsletters(q);

  return (
    <>
      <PageHeader title="Newsletter Archive" subtitle="Highlights, stories and updates — issue by issue." />
      <Section>
        {/* Search */}
        <form className="mx-auto mb-10 flex max-w-md items-center gap-2" role="search">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-500" aria-hidden />
            <input
              type="search"
              name="q"
              defaultValue={q}
              placeholder="Search newsletters…"
              aria-label="Search newsletters"
              className="w-full rounded-full border-2 border-brand-100 bg-white py-3 pl-11 pr-4 focus:border-brand-500 focus:outline-none"
            />
          </div>
        </form>

        {newsletters.length === 0 ? (
          <p className="text-center text-ink-600">
            {q ? `No newsletters match "${q}".` : "No newsletters published yet."}
          </p>
        ) : (
          <div className="mx-auto grid max-w-4xl gap-5">
            {newsletters.map((n) => (
              <Card key={n.id} className="flex flex-col gap-4 hover:translate-y-0 sm:flex-row sm:items-center">
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-brand-50 text-brand-600">
                  <FileText className="h-7 w-7" aria-hidden />
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    {n.issue_number != null && (
                      <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-600">
                        Issue {n.issue_number}
                      </span>
                    )}
                    {n.published_at && (
                      <span className="text-xs text-ink-500">{format(new Date(n.published_at), "d MMM yyyy")}</span>
                    )}
                  </div>
                  <h2 className="mt-1 text-lg font-semibold">{n.title}</h2>
                  {n.summary && <p className="mt-1 text-sm text-ink-600">{n.summary}</p>}
                </div>
                <div className="flex gap-3">
                  {n.pdf_url && (
                    <a href={n.pdf_url} className="inline-flex items-center gap-1 text-sm font-semibold text-accentblue-600" target="_blank" rel="noreferrer">
                      <Download className="h-4 w-4" /> PDF
                    </a>
                  )}
                  <Link href={`/newsletter/${n.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                    Read <ArrowRight className="h-4 w-4" />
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
