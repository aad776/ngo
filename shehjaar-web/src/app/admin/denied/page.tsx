import { ButtonLink } from "@/components/ui/Button";
import { signOut } from "@/app/admin/actions";

export default function DeniedPage() {
  return (
    <div className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <h1 className="text-2xl font-semibold">Access denied</h1>
        <p className="mt-2 text-stone-600">Your account doesn’t have admin or editor permissions.</p>
        <div className="mt-6 flex justify-center gap-3">
          <ButtonLink href="/">Back to site</ButtonLink>
          <form action={signOut}>
            <button className="rounded-full border-2 border-brand-500 px-6 py-3 text-sm font-semibold text-brand-600">
              Sign out
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
