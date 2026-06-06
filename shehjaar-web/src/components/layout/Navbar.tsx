"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Heart, TreePine } from "lucide-react";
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
  const [scrolled, setScrolled] = useState(false);
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const navBg = scrolled || !isHome || open
    ? "bg-white/90 backdrop-blur-xl shadow-soft border-b border-stone-200/50"
    : "bg-transparent";

  const textColor = scrolled || !isHome
    ? "text-stone-700"
    : "text-white";

  const logoColor = scrolled || !isHome
    ? "text-brand-600"
    : "text-white";

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500",
        navBg,
      )}
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8"
        aria-label="Main"
      >
        {/* Brand */}
        <Link
          href="/"
          className={cn(
            "flex items-center gap-2.5 transition-colors duration-300",
            logoColor,
          )}
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-600 text-white shadow-soft">
            <TreePine className="h-5 w-5" aria-hidden />
          </span>
          <span className="font-display text-xl font-bold tracking-tight">
            Shehjaar
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={cn(
                "relative rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-200",
                textColor,
                isActive(l.href)
                  ? scrolled || !isHome
                    ? "text-brand-600 bg-brand-50"
                    : "text-white bg-white/15"
                  : scrolled || !isHome
                    ? "hover:text-brand-600 hover:bg-stone-50"
                    : "hover:text-white hover:bg-white/10",
              )}
            >
              {l.label}
            </Link>
          ))}
          <div className="ml-3 flex items-center gap-2">
            <ButtonLink href="/volunteer" variant="ghost" size="sm">
              Volunteer
            </ButtonLink>
            <ButtonLink href="/donate" variant="accent" size="sm">
              <Heart className="h-4 w-4" aria-hidden /> Donate
            </ButtonLink>
          </div>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className={cn(
            "grid h-10 w-10 place-items-center rounded-xl transition-colors lg:hidden",
            textColor,
            open && "text-stone-800",
          )}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile menu — full-screen overlay */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-0 top-[72px] z-40 bg-white/95 backdrop-blur-2xl transition-all duration-500 lg:hidden",
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none",
        )}
      >
        <div className="flex h-full flex-col px-6 py-8">
          <div className="flex-1 space-y-1">
            {links.map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "block rounded-2xl px-4 py-3.5 text-lg font-medium transition-all duration-300",
                  isActive(l.href)
                    ? "text-brand-600 bg-brand-50"
                    : "text-stone-700 hover:bg-stone-50",
                )}
                style={{
                  transitionDelay: open ? `${i * 50}ms` : "0ms",
                  transform: open ? "translateX(0)" : "translateX(-20px)",
                  opacity: open ? 1 : 0,
                }}
              >
                {l.label}
              </Link>
            ))}
          </div>
          <div
            className="space-y-3 border-t border-stone-200 pt-6 transition-all duration-500"
            style={{
              transitionDelay: open ? "400ms" : "0ms",
              opacity: open ? 1 : 0,
              transform: open ? "translateY(0)" : "translateY(20px)",
            }}
          >
            <ButtonLink href="/volunteer" variant="secondary" size="lg" className="w-full">
              Volunteer
            </ButtonLink>
            <ButtonLink href="/donate" variant="accent" size="lg" className="w-full">
              <Heart className="h-5 w-5" aria-hidden /> Donate Now
            </ButtonLink>
          </div>
        </div>
      </div>
    </header>
  );
}
