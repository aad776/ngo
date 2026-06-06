import Link from "next/link";
import { TreePine, ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-stone-50 px-6 text-center">
      <div className="dot-pattern absolute inset-0 opacity-60" aria-hidden />
      <div
        className="blob-shape pointer-events-none absolute -right-20 top-10 h-80 w-80 bg-gradient-to-br from-accent-200/50 to-brand-300/30 blur-3xl"
        aria-hidden
      />
      <div className="relative animate-fade-up">
        <div className="mx-auto mb-6 grid h-20 w-20 animate-float place-items-center rounded-3xl bg-brand-600 text-white shadow-glow">
          <TreePine className="h-10 w-10" aria-hidden />
        </div>
        <p className="text-gradient font-display text-7xl font-extrabold sm:text-8xl">404</p>
        <h1 className="mt-4 text-3xl font-bold text-stone-900">This page wandered off</h1>
        <p className="mx-auto mt-3 max-w-md text-lg text-stone-600">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Let&apos;s get you back home.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <ButtonLink href="/" size="lg">
            <ArrowLeft className="h-4 w-4" aria-hidden /> Back to home
          </ButtonLink>
          <ButtonLink href="/contact" variant="secondary" size="lg">Contact us</ButtonLink>
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-stone-500">
          <Link href="/about" className="link-underline hover:text-brand-600">About</Link>
          <Link href="/programs" className="link-underline hover:text-brand-600">Programs</Link>
          <Link href="/gallery" className="link-underline hover:text-brand-600">Gallery</Link>
          <Link href="/news" className="link-underline hover:text-brand-600">News</Link>
        </div>
      </div>
    </main>
  );
}
