import { AdminHeader } from "@/components/admin/ui";
import { EventForm } from "@/components/admin/EventForm";

export default function NewEventPage() {
  return (
    <>
      <AdminHeader title="New event" />
      <EventForm />
    </>
  );
}
