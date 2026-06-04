import Link from "next/link";
import { Home, Mail, MapPin, Phone, Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";
import { getSettings } from "@/lib/data";
import { Container } from "@/components/ui/Container";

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
    <footer className="bg-ink-900 text-brand-50">
      <Container className="py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2 text-white">
              <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-500">
                <Home className="h-5 w-5" aria-hidden />
              </span>
              <span className="font-display text-xl font-semibold">Shehjaar Homes</span>
            </div>
            <p className="text-sm leading-relaxed text-brand-50/70">
              Making a difference in the lives of senior citizens with love, care and respect.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">Quick Links</h4>
            <ul className="space-y-2 text-sm text-brand-50/70">
              <li><Link href="/about" className="hover:text-white">About Us</Link></li>
              <li><Link href="/programs" className="hover:text-white">Programs</Link></li>
              <li><Link href="/impact" className="hover:text-white">Impact</Link></li>
              <li><Link href="/news" className="hover:text-white">News</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">Get Involved</h4>
            <ul className="space-y-2 text-sm text-brand-50/70">
              <li><Link href="/donate" className="hover:text-white">Donate</Link></li>
              <li><Link href="/volunteer" className="hover:text-white">Volunteer</Link></li>
              <li><Link href="/gallery" className="hover:text-white">Gallery</Link></li>
              <li><Link href="/newsletter" className="hover:text-white">Newsletter</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wide text-white">Contact</h4>
            <ul className="space-y-3 text-sm text-brand-50/70">
              <li className="flex gap-2"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden />{contact.address}</li>
              <li className="flex gap-2"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden /><a href={`mailto:${contact.email}`} className="hover:text-white">{contact.email}</a></li>
              <li className="flex gap-2"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-300" aria-hidden /><a href={`tel:${contact.phone}`} className="hover:text-white">{contact.phone}</a></li>
            </ul>
            {socials.length > 0 && (
              <div className="mt-4 flex gap-3">
                {socials.map(({ href, Icon, label }) => (
                  <a key={label} href={href} aria-label={label} className="grid h-9 w-9 place-items-center rounded-full bg-white/10 hover:bg-brand-500" target="_blank" rel="noreferrer">
                    <Icon className="h-4 w-4" aria-hidden />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-brand-50/60">
          &copy; {new Date().getFullYear()} Shehjaar Homes. All rights reserved. · A Section 8 not-for-profit (80G).
        </div>
      </Container>
    </footer>
  );
}
