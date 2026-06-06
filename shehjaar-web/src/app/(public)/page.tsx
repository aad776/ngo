import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown, Quote, Heart, MapPin, Sparkles } from "lucide-react";
import { getSettings, getPrograms, getNews, getImages } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ImageCarousel } from "@/components/ImageCarousel";
import { HeroBackground } from "@/components/home/HeroBackground";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";
import { CountUp } from "@/components/ui/CountUp";
import { format } from "date-fns";
import { cn } from "@/lib/utils";

const programAccents = ["brand", "accent", "warm", "wine"] as const;

const stats = [
  { value: 2005, label: "Caring since", suffix: "" },
  { value: 80, label: "Members at our Haridwar centre", suffix: "+" },
  { value: 4, label: "Senior centres", suffix: "" },
  { value: 4, label: "Cities across India", suffix: "" },
];

export default async function HomePage() {
  const [settings, programs, news, images] = await Promise.all([
    getSettings(),
    getPrograms(),
    getNews(),
    getImages(),
  ]);
  const { hero, mission, about } = settings;
  const [featured, ...restNews] = news;
  const galleryImages = images.slice(0, 5);

  return (
    <>
      {/* 1 — Cinematic hero */}
      <section className="relative flex min-h-screen items-center">
        <HeroBackground images={hero.images} />
        <Container className="relative py-32">
          <div className="max-w-3xl">
            <span className="mb-6 inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur">
              <Heart className="h-4 w-4 text-accent-300" aria-hidden /> {hero.badge}
            </span>
            <h1 className="animate-blur-in font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl">
              {hero.title}
            </h1>
            <p className="animate-fade-up-delay-2 mt-6 max-w-xl text-lg leading-relaxed text-stone-200 sm:text-xl">
              {hero.subtitle}
            </p>
            <div className="animate-fade-up-delay-3 mt-9 flex flex-wrap gap-4">
              <ButtonLink href={hero.primary_cta_href} variant="accent" size="lg">
                {hero.primary_cta_label} <ArrowRight className="h-5 w-5" aria-hidden />
              </ButtonLink>
              <ButtonLink href={hero.secondary_cta_href} variant="outline-light" size="lg">
                {hero.secondary_cta_label}
              </ButtonLink>
            </div>
          </div>
        </Container>
        <a
          href="#mission"
          aria-label="Scroll to content"
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70 transition-colors hover:text-white"
        >
          <ChevronDown className="h-8 w-8 animate-bounce" aria-hidden />
        </a>
      </section>

      {/* 2 — Mission storytelling band */}
      <Section id="mission" tone="warm">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <AnimateOnScroll animation="slide-right">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-accent-600">Our mission</p>
            <h2 className="font-display text-3xl font-bold leading-tight sm:text-4xl">{mission.help_heading}</h2>
            <p className="mt-6 text-lg leading-relaxed text-stone-600">{mission.help_body}</p>
            <blockquote className="mt-8 border-l-4 border-accent-400 pl-6">
              <Quote className="mb-2 h-7 w-7 text-accent-400" aria-hidden />
              <p className="font-display text-xl italic leading-relaxed text-stone-700">{mission.statement}</p>
            </blockquote>
            <div className="mt-8">
              <ButtonLink href="/about" variant="ghost">
                Read our story <ArrowRight className="h-4 w-4" aria-hidden />
              </ButtonLink>
            </div>
          </AnimateOnScroll>
          <AnimateOnScroll animation="slide-left">
            <ImageCarousel images={hero.images} caption="Our centres across India" />
          </AnimateOnScroll>
        </div>
      </Section>

      {/* 3 — Impact statistics, dark band */}
      <Section tone="dark">
        <div
          className="blob-shape pointer-events-none absolute -left-20 top-1/4 h-72 w-72 bg-brand-500/10 blur-3xl"
          aria-hidden
        />
        <SectionHeader
          eyebrow="Our reach"
          title="Caring across India since 2005"
          subtitle="Senior centres in Haridwar, Pune, Bhubaneshwar and Faridabad — and growing."
          invert
        />
        <div className="grid gap-8 text-center sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <AnimateOnScroll key={s.label} animation="fade-up" delay={i * 100} className="relative">
              <div className="font-display text-5xl font-bold text-white sm:text-6xl">
                <CountUp end={s.value} suffix={s.suffix} />
              </div>
              <div className="mx-auto mt-3 h-0.5 w-10 rounded-full bg-accent-500" />
              <div className="mt-3 text-stone-400">{s.label}</div>
            </AnimateOnScroll>
          ))}
        </div>
      </Section>

      {/* 4 — Programs, staggered cards with accent strips */}
      <Section>
        <SectionHeader
          eyebrow="What we do"
          title="Our Programs"
          subtitle="Initiatives that create lasting change for the elderly we serve."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((p, i) => {
            const accent = programAccents[i % programAccents.length];
            return (
              <AnimateOnScroll key={p.id} animation="fade-up" delay={i * 80}>
                <Card variant="elevated" accent={accent} className="h-full">
                  <div
                    className={cn(
                      "mb-5 grid h-14 w-14 place-items-center rounded-2xl",
                      accent === "brand" && "bg-brand-50 text-brand-600",
                      accent === "accent" && "bg-accent-50 text-accent-600",
                      accent === "warm" && "bg-warm-50 text-warm-600",
                      accent === "wine" && "bg-wine-500/10 text-wine-600",
                    )}
                  >
                    <Icon name={p.icon} className="h-7 w-7" />
                  </div>
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600">{p.summary}</p>
                </Card>
              </AnimateOnScroll>
            );
          })}
        </div>
        <div className="mt-12 text-center">
          <ButtonLink href="/programs" variant="secondary">
            See all programs <ArrowRight className="h-4 w-4" aria-hidden />
          </ButtonLink>
        </div>
      </Section>

      {/* 5 — Values / voices */}
      <Section tone="gradient">
        <SectionHeader eyebrow="What guides us" title="The values we live by" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {about.values.map((v, i) => (
            <AnimateOnScroll key={v.title} animation="scale-in" delay={i * 80}>
              <Card variant="glass" className="h-full">
                <Quote className="mb-3 h-6 w-6 text-accent-400" aria-hidden />
                <h3 className="font-display text-lg font-bold text-stone-900">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-600">{v.body}</p>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      </Section>

      {/* 6 — Latest news, magazine layout */}
      {news.length > 0 && (
        <Section tone="muted">
          <SectionHeader eyebrow="Updates" title="Latest News" align="left" />
          <div className="grid gap-8 lg:grid-cols-2">
            <AnimateOnScroll animation="slide-right">
              <Link href={`/news/${featured.slug}`} className="group block">
                <Card variant="elevated" className="h-full overflow-hidden p-0">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      src={featured.cover_url ?? "/images/center-1.png"}
                      alt={featured.title}
                      fill
                      sizes="(max-width:1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-7">
                    {featured.published_at && (
                      <span className="inline-block rounded-full bg-accent-100 px-3 py-1 text-xs font-semibold text-accent-700">
                        {format(new Date(featured.published_at), "d MMM yyyy")}
                      </span>
                    )}
                    <h3 className="mt-3 font-display text-2xl font-bold leading-snug text-stone-900">{featured.title}</h3>
                    <p className="mt-3 text-stone-600">{featured.excerpt}</p>
                    <span className="mt-4 inline-flex items-center gap-1 font-semibold text-brand-600">
                      Read more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                    </span>
                  </div>
                </Card>
              </Link>
            </AnimateOnScroll>

            <div className="flex flex-col gap-5">
              {restNews.slice(0, 3).map((n, i) => (
                <AnimateOnScroll key={n.id} animation="slide-left" delay={i * 80}>
                  <Link href={`/news/${n.slug}`} className="group block">
                    <Card className="flex gap-4">
                      <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl">
                        <Image
                          src={n.cover_url ?? "/images/center-2.png"}
                          alt={n.title}
                          fill
                          sizes="96px"
                          className="object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      </div>
                      <div>
                        {n.published_at && (
                          <p className="text-xs font-semibold uppercase tracking-wide text-accent-600">
                            {format(new Date(n.published_at), "d MMM yyyy")}
                          </p>
                        )}
                        <h3 className="mt-1 line-clamp-2 font-semibold leading-snug text-stone-900">{n.title}</h3>
                      </div>
                    </Card>
                  </Link>
                </AnimateOnScroll>
              ))}
              <ButtonLink href="/news" variant="ghost" className="self-start">
                All news <ArrowRight className="h-4 w-4" aria-hidden />
              </ButtonLink>
            </div>
          </div>
        </Section>
      )}

      {/* 7 — Gallery preview strip */}
      {galleryImages.length > 0 && (
        <section className="relative bg-stone-950 py-20 sm:py-24">
          <Container size="wide">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent-400">Moments</p>
                <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">See our community in action</h2>
              </div>
              <ButtonLink href="/gallery" variant="outline-light">
                View gallery <ArrowRight className="h-4 w-4" aria-hidden />
              </ButtonLink>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
              {galleryImages.map((img, i) => (
                <Link
                  key={img.id}
                  href="/gallery"
                  className={cn(
                    "group relative aspect-square overflow-hidden rounded-2xl",
                    i === 0 && "col-span-2 row-span-2 sm:aspect-auto",
                  )}
                >
                  <Image
                    src={img.image_url}
                    alt={img.alt_text ?? img.caption ?? "Gallery photo"}
                    fill
                    sizes="(max-width:768px) 50vw, 20vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute inset-0 bg-stone-950/0 transition-colors duration-300 group-hover:bg-stone-950/30" />
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* 8 — Donate CTA, emotional closing */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-800 to-wine-700 py-20 sm:py-28">
        <div className="dot-pattern absolute inset-0 opacity-20" aria-hidden />
        <div
          className="blob-shape pointer-events-none absolute -right-24 -top-20 h-96 w-96 bg-accent-500/20 blur-3xl"
          aria-hidden
        />
        <Container className="relative">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <AnimateOnScroll animation="slide-right">
              <Sparkles className="mb-5 h-9 w-9 text-accent-300" aria-hidden />
              <h2 className="font-display text-4xl font-bold leading-tight text-white sm:text-5xl">
                Every act of kindness matters
              </h2>
              <p className="mt-5 max-w-lg text-lg text-stone-200">
                Your generosity funds healthcare, nutritious meals, recreation and companionship for senior citizens
                across our centres. Donations are eligible for tax exemption under Section 80G.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <ButtonLink href="/donate" variant="accent" size="lg" className="animate-pulse-soft">
                  <Heart className="h-5 w-5" aria-hidden /> Donate Now
                </ButtonLink>
                <ButtonLink href="/volunteer" variant="outline-light" size="lg">Volunteer</ButtonLink>
                <Link href="/contact" className="font-semibold text-white underline-offset-4 hover:underline">
                  Contact us
                </Link>
              </div>
            </AnimateOnScroll>
            <AnimateOnScroll animation="scale-in" className="relative">
              <div className="overflow-hidden rounded-4xl shadow-lift">
                <div className="relative aspect-[4/3]">
                  <Image
                    src={hero.images[1] ?? hero.images[0] ?? "/images/center-2.png"}
                    alt="A Shehjaar Homes community gathering"
                    fill
                    sizes="(max-width:1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="absolute -bottom-5 -left-5 flex items-center gap-3 rounded-2xl bg-white/95 px-5 py-4 shadow-card backdrop-blur">
                <MapPin className="h-6 w-6 text-brand-600" aria-hidden />
                <div>
                  <p className="font-display text-lg font-bold leading-none text-stone-900">4 Centres</p>
                  <p className="text-xs text-stone-500">across India</p>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </Container>
      </section>
    </>
  );
}
