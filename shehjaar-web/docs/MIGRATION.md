# Migration strategy — from the old HTML/CSS/JS site

The legacy site (`index.html`, `about.html`, `programs.html`, `impact.html`, `gallery.html`, `contact.html`, `donate.html`, `styles.css`, `script.js`) was a set of static pages. Nothing is lost — every piece of content and the brand identity were carried over.

## What moved where

| Legacy | New home |
| --- | --- |
| `index.html` hero, leadership, "We are here to help" | `(public)/page.tsx` + `site_settings` (`hero`, `mission`, `leadership`) |
| `index.html` day centers / heroes copy | `site_settings` + About page narrative |
| `about.html` welcome / "Why Shehjaar" | `(public)/about/page.tsx` + `site_settings.about` |
| `programs.html` 4 cards | `programs` table (seeded) → `(public)/programs` |
| `impact.html` ageing stats + advocacy | `(public)/impact/page.tsx` + `ageingStats` in fallback |
| `gallery.html` grid + lightbox | `gallery_albums`/`gallery_images` → `(public)/gallery` with accessible lightbox |
| `contact.html` form + info | `(public)/contact` (Server Action stores to `contact_messages`) + `site_settings.contact` |
| `donate.html` | `(public)/donate` (ready for Razorpay/Stripe) |
| `styles.css` palette & components | `tailwind.config.ts` tokens + `globals.css` + UI primitives |
| `script.js` carousel/lightbox/mobile-menu | `ImageCarousel`, `GalleryGrid`, `Navbar` (accessible React versions) |
| Font Awesome icons | `lucide-react` |
| `ngo/Screenshot ….png` | `public/images/center-1.png`, `center-2.png` |

## Brand identity preserved

`tailwind.config.ts` encodes the exact legacy colours as token scales:
`--primary-green #2d8659` → `brand.500`, `--dark-green #1b5e20` → `brand.700`, `--secondary-blue #1e88e5` → `accentblue.500`, accent orange `#f5a623` → `warm.500`. Rounded cards, 50px pill buttons and soft shadows are retained, refined for accessibility and a warmer, more human feel (cream background, Fraunces display serif + Inter body).

## New capabilities (not in the old site)

Events, News & Announcements, a full Newsletter system (archive + detail + PDF + search), Volunteer applications, newsletter subscriptions, and a complete admin CMS so staff update everything without code.

## Recommended cut-over

1. Stand up Supabase, apply migrations, verify the site against the seed.
2. In `/admin`, replace seeded placeholders with real content; upload real photos to the `gallery` bucket; set real contact details and social links.
3. Deploy to Vercel (see DEPLOYMENT.md), point the domain at the new app.
4. Add 301 redirects from old `*.html` paths to the new routes:

   | Old | New |
   | --- | --- |
   | `/index.html` | `/` |
   | `/about.html` | `/about` |
   | `/programs.html` | `/programs` |
   | `/impact.html` | `/impact` |
   | `/gallery.html` | `/gallery` |
   | `/contact.html` | `/contact` |
   | `/donate.html` | `/donate` |

   Add these to `next.config.ts`:
   ```ts
   async redirects() {
     return [
       { source: "/index.html", destination: "/", permanent: true },
       { source: "/about.html", destination: "/about", permanent: true },
       { source: "/programs.html", destination: "/programs", permanent: true },
       { source: "/impact.html", destination: "/impact", permanent: true },
       { source: "/gallery.html", destination: "/gallery", permanent: true },
       { source: "/contact.html", destination: "/contact", permanent: true },
       { source: "/donate.html", destination: "/donate", permanent: true },
     ];
   }
   ```
5. Submit the new `sitemap.xml` in Google Search Console to preserve SEO.

The original files remain untouched in the parent `New folder/` directory; archive or delete them once you're satisfied with the new site.
