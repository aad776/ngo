import type { Metadata } from "next";
import { HeartHandshake, ShieldCheck, Receipt } from "lucide-react";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import { SubscribeForm } from "@/components/forms/SubscribeForm";

export const metadata: Metadata = {
  title: "Donate",
  description: "Support Shehjaar Homes. Donations are eligible for tax exemption under Section 80G.",
};

export default function DonatePage() {
  return (
    <>
      <PageHeader title="Your Donation Changes Lives" subtitle="Every contribution helps us care for senior citizens with dignity." />

      <Section>
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-lg leading-relaxed text-ink-600">
            Your support funds healthcare, nutritious meals, recreation and companionship at our centres in Haridwar,
            Pune, Bhubaneshwar and Faridabad. Donations to Shehjaar Homes are eligible for tax exemption under{" "}
            <strong>Section 80G</strong>.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            {/* Wire this to your payment provider (Razorpay/Stripe) — see DEPLOYMENT.md */}
            <ButtonLink href="mailto:info@shehjaarhomes.org?subject=I%20would%20like%20to%20donate" variant="warm" size="lg">
              Donate Now
            </ButtonLink>
            <ButtonLink href="/contact" variant="secondary" size="lg">Talk to us</ButtonLink>
          </div>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {[
            { Icon: ShieldCheck, t: "Trusted", d: "A Section 8 not-for-profit, run by a professional board since 2005." },
            { Icon: Receipt, t: "Tax benefit", d: "80G exemption certificates provided for your contribution." },
            { Icon: HeartHandshake, t: "Direct impact", d: "Funds go straight to elder-care programs at our centres." },
          ].map(({ Icon, t, d }) => (
            <Card key={t} className="text-center hover:translate-y-0">
              <div className="mx-auto mb-4 grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <Icon className="h-6 w-6" aria-hidden />
              </div>
              <h3 className="font-semibold">{t}</h3>
              <p className="mt-2 text-sm text-ink-600">{d}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="muted">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-2xl font-semibold">Stay in touch</h2>
          <p className="mt-2 text-ink-600">Subscribe to our newsletter for stories and updates.</p>
          <div className="mt-6">
            <SubscribeForm />
          </div>
        </div>
      </Section>
    </>
  );
}
