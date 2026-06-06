import type { Metadata } from "next";
import Link from "next/link";
import { FileText, Search, Download, ArrowRight } from "lucide-react";
import { format } from "date-fns";
import { getNewsletters } from "@/lib/data";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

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
      <PageHeader
        eyebrow="Quarterly"
        title="Newsletter Archive"
        subtitle="Highlights, stories and updates — issue by issue."
        accent="wine"
        breadcrumb={[{ label: "Newsletter" }]}
      />

      <Section>
        {/* Search — pill input */}
        <form className="mx-auto mb-12 flex max-w-xl items-center" role="search">
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-stone-400" aria-hidden />
            <input
              type="search"
              name="q"
              defaultValue={q}
              placeholder="Search newsletters…"
              aria-label="Search newsletters"
              className="w-full rounded-full border-2 border-stone-200 bg-white py-4 pl-14 pr-5 text-stone-800 transition-all duration-200 placeholder:text-stone-400 hover:border-stone-300 focus:border-brand-500 focus:outline-none focus:shadow-[0_0_0_4px_rgba(42,125,107,0.1)]"
            />
          </div>
        </form>

        {newsletters.length === 0 ? (
          <p className="text-center text-stone-600">
            {q ? `No newsletters match "${q}".` : "No newsletters published yet."}
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {newsletters.map((n, i) => (
              <AnimateOnScroll key={n.id} animation="fade-up" delay={(i % 3) * 70}>
                <Card variant="elevated" className="flex h-full flex-col">
                  {/* Cover */}
                  <Link href={`/newsletter/${n.slug}`} className="group block">
                    <div className="relative grid aspect-[3/4] place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 via-brand-700 to-wine-700">
                      <div className="dot-pattern absolute inset-0 opacity-20" aria-hidden />
                      <FileText className="h-16 w-16 text-white/90 transition-transform duration-500 group-hover:scale-110" aria-hidden />
                      {n.issue_number != null && (
                        <span className="absolute right-3 top-3 rounded-full bg-accent-500 px-2.5 py-1 text-xs font-bold text-white shadow-soft">
                          #{n.issue_number}
                        </span>
                      )}
                      {n.published_at && (
                        <span className="absolute bottom-3 left-3 font-display text-lg font-bold text-white">
                          {format(new Date(n.published_at), "MMM yyyy")}
                        </span>
                      )}
                    </div>
                  </Link>
                  <h2 className="mt-4 font-semibold leading-snug">{n.title}</h2>
                  {n.summary && <p className="mt-1 flex-1 text-sm text-stone-600">{n.summary}</p>}
                  <div className="mt-4 flex items-center gap-4">
                    <Link href={`/newsletter/${n.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                      Read <ArrowRight className="h-4 w-4" aria-hidden />
                    </Link>
                    {n.pdf_url && (
                      <a href={n.pdf_url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-accent-600 hover:text-accent-700">
                        <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" /> PDF
                      </a>
                    )}
                  </div>
                </Card>
              </AnimateOnScroll>
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
