import type { Metadata } from "next";
import { MapPin, Mail, Phone, Clock } from "lucide-react";
import { getSettings } from "@/lib/data";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Shehjaar Homes.",
};

export default async function ContactPage() {
  const { contact } = await getSettings();

  const items = [
    { Icon: MapPin, label: "Visit us", lines: [contact.address] },
    { Icon: Mail, label: "Email us", lines: [contact.email, contact.email_secondary].filter(Boolean) },
    { Icon: Phone, label: "Call us", lines: [contact.phone, contact.phone_secondary].filter(Boolean) },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Say hello"
        title="Contact Us"
        subtitle="We'd love to hear from you — reach out and we'll get back within a couple of days."
        accent="brand"
        breadcrumb={[{ label: "Contact" }]}
      />

      <Section tone="gradient">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-5">
            {items.map(({ Icon, label, lines }) => (
              <Card key={label} className="flex gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white shadow-soft">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <div>
                  <h3 className="font-semibold text-stone-900">{label}</h3>
                  {lines.map((l) => (
                    <p key={l} className="text-stone-600">{l}</p>
                  ))}
                </div>
              </Card>
            ))}
            <Card className="flex gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent-100 text-accent-700">
                <Clock className="h-5 w-5" aria-hidden />
              </div>
              <div>
                <h3 className="font-semibold text-stone-900">Response time</h3>
                <p className="text-stone-600">We typically reply within 1–2 working days.</p>
              </div>
            </Card>
          </div>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
