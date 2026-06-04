import { notFound } from "next/navigation";
import { adminGetProgram } from "@/lib/admin-data";
import { AdminHeader } from "@/components/admin/ui";
import { ProgramForm } from "@/components/admin/ProgramForm";

export default async function EditProgramPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const program = await adminGetProgram(id);
  if (!program) notFound();

  return (
    <>
      <AdminHeader title={`Edit: ${program.title}`} />
      <ProgramForm program={program} />
    </>
  );
}
