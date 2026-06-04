import { adminListImages } from "@/lib/admin-data";
import { AdminHeader } from "@/components/admin/ui";
import { ModuleScaffold } from "@/components/admin/ModuleScaffold";

export default async function AdminGalleryPage() {
  const images = await adminListImages();
  return (
    <>
      <AdminHeader title="Gallery" description="Upload images to Supabase Storage, organise albums and captions." />
      <ModuleScaffold
        title="Gallery"
        rows={images.map((i) => ({ id: i.id, label: i.caption ?? i.image_url, meta: i.alt_text ?? "" }))}
      />
    </>
  );
}
