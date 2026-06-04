import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main className="grid min-h-[70vh] place-items-center bg-cream px-6 text-center">
      <div>
        <p className="font-display text-6xl font-semibold text-brand-500">404</p>
        <h1 className="mt-4 text-2xl font-semibold">Page not found</h1>
        <p className="mt-2 text-ink-600">The page you’re looking for doesn’t exist or has moved.</p>
        <div className="mt-6">
          <ButtonLink href="/">Back to home</ButtonLink>
        </div>
        <Link href="/contact" className="mt-4 block text-sm text-brand-600">
          Need help? Contact us
        </Link>
      </div>
    </main>
  );
}
