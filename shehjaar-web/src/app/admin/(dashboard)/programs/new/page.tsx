import { AdminHeader } from "@/components/admin/ui";
import { ProgramForm } from "@/components/admin/ProgramForm";

export default function NewProgramPage() {
  return (
    <>
      <AdminHeader title="New program" />
      <ProgramForm />
    </>
  );
}
