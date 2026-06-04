import { notFound } from "next/navigation";
import { adminGetNews } from "@/lib/admin-data";
import { AdminHeader } from "@/components/admin/ui";
import { NewsForm } from "@/components/admin/NewsForm";

export default async function EditNewsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = await adminGetNews(id);
  if (!article) notFound();

  return (
    <>
      <AdminHeader title={`Edit: ${article.title}`} />
      <NewsForm article={article} />
    </>
  );
}
