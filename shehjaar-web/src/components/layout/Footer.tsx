import Link from "next/link";
import { TreePine, Mail, MapPin, Phone, Facebook, Twitter, Instagram, Linkedin, Youtube, ShieldCheck } from "lucide-react";
import { getSettings } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { SubscribeForm } from "@/components/forms/SubscribeForm";

export async function Footer() {
  const { contact, social } = await getSettings();

  const socials = [
    { href: social.facebook, Icon: Facebook, label: "Facebook" },
    { href: social.twitter, Icon: Twitter, label: "Twitter" },
    { href: social.instagram, Icon: Instagram, label: "Instagram" },
    { href: social.linkedin, Icon: Linkedin, label: "LinkedIn" },
    { href: social.youtube, Icon: Youtube, label: "YouTube" },
  ].filter((s) => s.href);

  return (
    <footer className="relative mt-24 bg-stone-950 text-stone-300">
      {/* Organic wave divider */}
      <div className="absolute inset-x-0 -top-px -translate-y-full text-stone-950" aria-hidden>
        <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="h-12 w-full sm:h-16">
          <path
            fill="currentColor"
            d="M0,40 C240,90 480,0 720,30 C960,60 1200,10 1440,40 L1440,80 L0,80 Z"
          />
        </svg>
      </div>

      {/* Community CTA strip */}
      <div className="border-b border-white/10">
        <Container className="py-12">
          <div className="grid items-center gap-8 rounded-3xl bg-gradient-to-br from-brand-700 via-brand-800 to-stone-900 px-8 py-10 shadow-lift lg:grid-cols-2 lg:px-12">
            <div>
              <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Join our community</h2>
              <p className="mt-2 max-w-md text-stone-200/90">
                Stories, events and updates from our Senior Centres — delivered to your inbox.
              </p>
            </div>
            <div className="lg:justify-self-end">
              <SubscribeForm tone="dark" />
            </div>
          </div>
        </Container>
      </div>

      <Container className="py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2.5 text-white">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-600">
                <TreePine className="h-5 w-5" aria-hidden />
              </span>
              <span className="font-display text-xl font-bold">Shehjaar Homes</span>
            </div>
            <p className="text-sm leading-relaxed text-stone-400">
              Making a difference in the lives of senior citizens with love, care and respect — across India since 2005.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">Explore</h4>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li><Link href="/about" className="link-underline transition-colors hover:text-white">About Us</Link></li>
              <li><Link href="/programs" className="link-underline transition-colors hover:text-white">Programs</Link></li>
              <li><Link href="/impact" className="link-underline transition-colors hover:text-white">Impact</Link></li>
              <li><Link href="/news" className="link-underline transition-colors hover:text-white">News</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">Get Involved</h4>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li><Link href="/donate" className="link-underline transition-colors hover:text-white">Donate</Link></li>
              <li><Link href="/volunteer" className="link-underline transition-colors hover:text-white">Volunteer</Link></li>
              <li><Link href="/gallery" className="link-underline transition-colors hover:text-white">Gallery</Link></li>
              <li><Link href="/newsletter" className="link-underline transition-colors hover:text-white">Newsletter</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">Contact</h4>
            <ul className="space-y-3 text-sm text-stone-400">
              <li className="flex gap-2.5"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" aria-hidden />{contact.address}</li>
              <li className="flex gap-2.5"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" aria-hidden /><a href={`mailto:${contact.email}`} className="transition-colors hover:text-white">{contact.email}</a></li>
              <li className="flex gap-2.5"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-accent-400" aria-hidden /><a href={`tel:${contact.phone}`} className="transition-colors hover:text-white">{contact.phone}</a></li>
            </ul>
            {socials.length > 0 && (
              <div className="mt-5 flex gap-3">
                {socials.map(({ href, Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="grid h-10 w-10 place-items-center rounded-full bg-white/10 transition-all duration-300 hover:bg-accent-500 hover:shadow-glow"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Icon className="h-4 w-4" aria-hidden />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Trust badges */}
        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/10 pt-8 text-xs font-medium text-stone-400">
          <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-accent-400" aria-hidden /> Section 8 Not-for-Profit</span>
          <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-accent-400" aria-hidden /> 80G Tax Exemption</span>
          <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-accent-400" aria-hidden /> Registered since Jan 2005</span>
        </div>

        <div className="mt-8 text-center text-sm text-stone-500">
          &copy; {new Date().getFullYear()} Shehjaar Homes. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
