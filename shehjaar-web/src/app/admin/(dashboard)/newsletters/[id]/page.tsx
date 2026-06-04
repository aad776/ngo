import { notFound } from "next/navigation";
import { adminGetNewsletter } from "@/lib/admin-data";
import { AdminHeader } from "@/components/admin/ui";
import { NewsletterForm } from "@/components/admin/NewsletterForm";

export default async function EditNewsletterPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const newsletter = await adminGetNewsletter(id);
  if (!newsletter) notFound();

  return (
    <>
      <AdminHeader title={`Edit: ${newsletter.title}`} />
      <NewsletterForm newsletter={newsletter} />
    </>
  );
}
