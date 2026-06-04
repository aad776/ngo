import type { Metadata } from "next";
import { MapPin, Mail, Phone } from "lucide-react";
import { getSettings } from "@/lib/data";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Shehjaar Homes.",
};

export default async function ContactPage() {
  const { contact } = await getSettings();

  const items = [
    { Icon: MapPin, label: "Address", lines: [contact.address] },
    { Icon: Mail, label: "Email", lines: [contact.email, contact.email_secondary].filter(Boolean) },
    { Icon: Phone, label: "Phone", lines: [contact.phone, contact.phone_secondary].filter(Boolean) },
  ];

  return (
    <>
      <PageHeader title="Contact Us" subtitle="We'd love to hear from you." />
      <Section tone="muted">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="space-y-6">
            {items.map(({ Icon, label, lines }) => (
              <div key={label} className="flex gap-4">
                <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-500 text-white">
                  <Icon className="h-5 w-5" aria-hidden />
                </div>
                <div>
                  <h3 className="font-semibold">{label}</h3>
                  {lines.map((l) => (
                    <p key={l} className="text-ink-600">{l}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
