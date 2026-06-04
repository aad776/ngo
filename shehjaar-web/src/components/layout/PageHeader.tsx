import { Container } from "@/components/ui/Container";

/** Warm gradient banner used at the top of inner pages. */
export function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="bg-gradient-to-br from-brand-600 via-brand-700 to-accentblue-700 text-white">
      <Container className="py-16 text-center sm:py-20">
        <h1 className="text-3xl font-semibold sm:text-5xl text-white">{title}</h1>
        {subtitle && <p className="mx-auto mt-4 max-w-2xl text-lg text-brand-50/90">{subtitle}</p>}
      </Container>
    </div>
  );
}
