import type { Metadata } from "next";
import { HeartHandshake, ShieldCheck, Receipt, Heart, Utensils, HeartPulse, Users } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section, SectionHeader } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { SubscribeForm } from "@/components/forms/SubscribeForm";
import { AnimateOnScroll } from "@/components/ui/AnimateOnScroll";

export const metadata: Metadata = {
  title: "Donate",
  description: "Support Shehjaar Homes. Donations are eligible for tax exemption under Section 80G.",
};

const DONATE_MAILTO = "mailto:info@shehjaarhomes.org?subject=I%20would%20like%20to%20donate";

const tiers = [
  { amount: "₹500", Icon: Utensils, text: "Provides nutritious meals for one elder for a week." },
  { amount: "₹1,500", Icon: HeartPulse, text: "Supports essential medicines and a health check-up." },
  { amount: "₹5,000", Icon: Users, text: "Funds recreation and companionship for a month at a centre." },
];

export default function DonatePage() {
  return (
    <>
      <PageHeader
        eyebrow="Support us"
        title="Your generosity brings light"
        subtitle="Every contribution helps us care for senior citizens with dignity, comfort and joy."
        accent="wine"
        breadcrumb={[{ label: "Donate" }]}
      />

      {/* Opener */}
      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-lg leading-relaxed text-stone-600">
            Your support funds healthcare, nutritious meals, recreation and companionship at our centres in Haridwar,
            Pune, Bhubaneshwar and Faridabad. Donations to Shehjaar Homes are eligible for tax exemption under{" "}
            <strong className="text-stone-900">Section 80G</strong>.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {/* Wire this to your payment provider (Razorpay/Stripe) — see DEPLOYMENT.md */}
            <ButtonLink href={DONATE_MAILTO} variant="accent" size="lg">
              <Heart className="h-5 w-5" aria-hidden /> Donate Now
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" size="lg">Talk to us</ButtonLink>
          </div>
        </div>
      </Section>

      {/* Giving tiers */}
      <Section tone="warm">
        <SectionHeader eyebrow="Your impact" title="Where your gift goes" subtitle="A sense of what your generosity makes possible." />
        <div className="grid gap-6 sm:grid-cols-3">
          {tiers.map(({ amount, Icon, text }, i) => (
            <AnimateOnScroll key={amount} animation="fade-up" delay={i * 90}>
              <Card variant="elevated" accent="accent" className="h-full text-center">
                <div className="mx-auto mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-accent-100 text-accent-700">
                  <Icon className="h-7 w-7" aria-hidden />
                </div>
                <p className="font-display text-3xl font-bold text-brand-700">{amount}</p>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">{text}</p>
                <div className="mt-5">
                  <ButtonLink href={DONATE_MAILTO} variant="ghost" size="sm">Give {amount}</ButtonLink>
                </div>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      </Section>

      {/* Trust badges */}
      <Section>
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { Icon: ShieldCheck, t: "Trusted", d: "A Section 8 not-for-profit, run by a professional board since 2005." },
            { Icon: Receipt, t: "Tax benefit", d: "80G exemption certificates provided for your contribution." },
            { Icon: HeartHandshake, t: "Direct impact", d: "Funds go straight to elder-care programs at our centres." },
          ].map(({ Icon, t, d }) => (
            <Card key={t} className="text-center">
              <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Icon className="h-6 w-6" aria-hidden />
              </div>
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-stone-600">{d}</p>
            </Card>
          ))}
        </div>
      </Section>

      {/* Subscribe */}
      <Section tone="dark">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">Stay in touch</h2>
          <p className="mt-2 text-stone-300">Subscribe to our newsletter for stories and updates.</p>
          <div className="mt-6 flex justify-center">
            <SubscribeForm tone="dark" />
          </div>
        </div>
      </Section>
    </>
  );
}
