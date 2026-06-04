import { notFound } from "next/navigation";
import { adminGetEvent } from "@/lib/admin-data";
import { AdminHeader } from "@/components/admin/ui";
import { EventForm } from "@/components/admin/EventForm";

export default async function EditEventPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const event = await adminGetEvent(id);
  if (!event) notFound();

  return (
    <>
      <AdminHeader title={`Edit: ${event.title}`} />
      <EventForm event={event} />
    </>
  );
}
