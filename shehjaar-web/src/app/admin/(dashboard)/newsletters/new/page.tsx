import { AdminHeader } from "@/components/admin/ui";
import { NewsletterForm } from "@/components/admin/NewsletterForm";

export default function NewNewsletterPage() {
  return (
    <>
      <AdminHeader title="New newsletter" />
      <NewsletterForm />
    </>
  );
}
