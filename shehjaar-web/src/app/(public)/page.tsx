import Link from "next/link";
import { Crown, Users, ArrowRight, Heart } from "lucide-react";
import { getSettings, getPrograms, getNews } from "@/lib/data";
import { Container } from "@/components/ui/Container";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { ImageCarousel } from "@/components/ImageCarousel";
import { format } from "date-fns";

export default async function HomePage() {
  const [settings, programs, news] = await Promise.all([getSettings(), getPrograms(), getNews()]);
  const { hero, mission, leadership } = settings;

  return (
    <>
      {/* Hero */}
      <section className="bg-white">
        <Container className="grid items-center gap-12 py-14 lg:grid-cols-2 lg:py-20">
          <div className="animate-fade-up">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-brand-50 px-4 py-1.5 text-sm font-semibold text-brand-600">
              <Heart className="h-4 w-4" aria-hidden /> {hero.badge}
            </span>
            <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">{hero.title}</h1>
            <p className="mt-5 max-w-xl text-lg text-ink-600">{hero.subtitle}</p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Card className="hover:translate-y-0">
                <h3 className="flex items-center gap-2 text-base font-semibold text-brand-600">
                  <Crown className="h-5 w-5" aria-hidden /> Patron
                </h3>
                <p className="mt-2 text-ink-700">{leadership.patron}</p>
              </Card>
              <Card className="hover:translate-y-0">
                <h3 className="flex items-center gap-2 text-base font-semibold text-brand-600">
                  <Users className="h-5 w-5" aria-hidden /> Directors
                </h3>
                <ul className="mt-2 space-y-1 text-sm text-ink-700">
                  {leadership.directors.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </Card>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href={hero.primary_cta_href} size="lg">
                {hero.primary_cta_label}
              </ButtonLink>
              <ButtonLink href={hero.secondary_cta_href} variant="secondary" size="lg">
                {hero.secondary_cta_label}
              </ButtonLink>
            </div>
          </div>

          <div className="animate-fade-up">
            <ImageCarousel images={hero.images} caption="A home for senior citizens" />
          </div>
        </Container>
      </section>

      {/* Mission / help */}
      <Section tone="muted">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="text-3xl font-semibold sm:text-4xl">{mission.help_heading}</h2>
            <div className="mt-4 h-1 w-20 rounded-full bg-warm-500" />
            <p className="mt-6 text-lg leading-relaxed text-ink-600">{mission.help_body}</p>
            <p className="mt-4 text-lg leading-relaxed text-ink-600">{mission.statement}</p>
          </div>
          <ImageCarousel images={hero.images} caption="Our centres across India" />
        </div>
      </Section>

      {/* Programs */}
      <Section>
        <SectionHeader eyebrow="What we do" title="Our Programs" subtitle="Initiatives that create lasting change for the elderly." />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((p) => (
            <Card key={p.id}>
              <div className="mb-5 grid h-14 w-14 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Icon name={p.icon} className="h-7 w-7" />
              </div>
              <h3 className="text-lg font-semibold">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-600">{p.summary}</p>
            </Card>
          ))}
        </div>
        <div className="mt-10 text-center">
          <ButtonLink href="/programs" variant="ghost">
            See all programs <ArrowRight className="h-4 w-4" />
          </ButtonLink>
        </div>
      </Section>

      {/* Impact band */}
      <Section tone="brand">
        <SectionHeader
          eyebrow="Our reach"
          title="Caring across four cities"
          subtitle="Senior centres in Haridwar, Pune, Bhubaneshwar and Faridabad — and growing."
          invert
        />
        <div className="grid gap-8 text-center sm:grid-cols-3">
          {[
            { n: "2005", l: "Caring since" },
            { n: "80+", l: "Members at Haridwar centre" },
            { n: "4", l: "Senior centres" },
          ].map((s) => (
            <div key={s.l}>
              <div className="font-display text-5xl font-semibold">{s.n}</div>
              <div className="mt-2 text-brand-50/90">{s.l}</div>
            </div>
          ))}
        </div>
      </Section>

      {/* Latest news */}
      {news.length > 0 && (
        <Section tone="cream">
          <SectionHeader eyebrow="Updates" title="Latest News" />
          <div className="grid gap-6 md:grid-cols-3">
            {news.slice(0, 3).map((n) => (
              <Card key={n.id}>
                {n.published_at && (
                  <p className="text-xs font-medium uppercase tracking-wide text-brand-500">
                    {format(new Date(n.published_at), "d MMM yyyy")}
                  </p>
                )}
                <h3 className="mt-2 text-lg font-semibold">{n.title}</h3>
                <p className="mt-2 text-sm text-ink-600">{n.excerpt}</p>
                <Link href={`/news/${n.slug}`} className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-600">
                  Read more <ArrowRight className="h-4 w-4" />
                </Link>
              </Card>
            ))}
          </div>
        </Section>
      )}

      {/* Donate CTA */}
      <Section>
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-accentblue-600 to-brand-600 px-8 py-14 text-center text-white shadow-lift">
          <h2 className="text-3xl font-semibold text-white sm:text-4xl">Your support changes lives</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
            Every contribution helps us bring care, community and dignity to senior citizens.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <ButtonLink href="/donate" variant="warm" size="lg">Donate Now</ButtonLink>
            <ButtonLink href="/volunteer" variant="secondary" size="lg" className="border-white text-white hover:bg-white hover:text-brand-700">
              Volunteer
            </ButtonLink>
          </div>
        </div>
      </Section>
    </>
  );
}
