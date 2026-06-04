import { AdminHeader } from "@/components/admin/ui";
import { NewsForm } from "@/components/admin/NewsForm";

export default function NewNewsPage() {
  return (
    <>
      <AdminHeader title="New article" />
      <NewsForm />
    </>
  );
}
