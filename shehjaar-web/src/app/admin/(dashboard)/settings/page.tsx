import { getSettings } from "@/lib/data";
import { AdminHeader } from "@/components/admin/ui";
import { ContactSettingsForm, SocialSettingsForm } from "@/components/admin/SettingsForms";

export default async function AdminSettingsPage() {
  const { contact, social } = await getSettings();

  return (
    <>
      <AdminHeader title="Contact & Settings" description="Update the contact details and social links shown in the footer and contact page." />
      <div className="grid gap-6 lg:grid-cols-2">
        <ContactSettingsForm value={contact} />
        <SocialSettingsForm value={social} />
      </div>
    </>
  );
}
