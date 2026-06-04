"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Home, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/Button";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/impact", label: "Impact" },
  { href: "/gallery", label: "Gallery" },
  { href: "/events", label: "Events" },
  { href: "/news", label: "News" },
  { href: "/newsletter", label: "Newsletter" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-brand-100/60 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/75">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-6 lg:px-8" aria-label="Main">
        <Link href="/" className="flex items-center gap-2 text-brand-600">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-500 text-white">
            <Home className="h-5 w-5" aria-hidden />
          </span>
          <span className="font-display text-xl font-semibold">Shehjaar Homes</span>
        </Link>

        {/* Desktop */}
        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "rounded-full px-3 py-2 text-sm font-medium text-ink-700 transition-colors hover:text-brand-600",
                isActive(l.href) && "text-brand-600",
              )}
            >
              {l.label}
            </Link>
          ))}
          <ButtonLink href="/donate" className="ml-2">
            Donate
          </ButtonLink>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-lg text-brand-600 lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div id="mobile-menu" className="border-t border-brand-100 bg-white lg:hidden">
          <div className="mx-auto max-w-6xl px-5 py-3">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "block rounded-lg px-3 py-3 text-base font-medium text-ink-700 hover:bg-brand-50",
                  isActive(l.href) && "text-brand-600",
                )}
              >
                {l.label}
              </Link>
            ))}
            <ButtonLink href="/donate" className="mt-2 w-full">
              Donate
            </ButtonLink>
          </div>
        </div>
      )}
    </header>
  );
}
