import { Construction } from "lucide-react";
import { Panel } from "@/components/admin/ui";

/**
 * Placeholder for admin modules that are scaffolded but not yet wired to forms.
 * They follow the EXACT same pattern as Programs/News:
 *   1. add a Zod schema + save/delete actions in src/app/admin/actions.ts
 *   2. add a <Form> client component in src/components/admin/
 *   3. add list / new / [id] pages here
 * See docs/ARCHITECTURE.md → "Adding a CRUD module".
 */
export function ModuleScaffold({
  title,
  rows,
}: {
  title: string;
  rows: { id: string; label: string; meta?: string }[];
}) {
  return (
    <Panel className="border-warm-400 bg-warm-400/5">
      <div className="mb-4 flex items-center gap-2 text-warm-600">
        <Construction className="h-5 w-5" aria-hidden />
        <p className="text-sm font-medium">
          {title} module is scaffolded. Wire it up by copying the Programs pattern (see docs/ARCHITECTURE.md).
        </p>
      </div>
      {rows.length > 0 && (
        <ul className="divide-y divide-brand-50 rounded-xl border border-brand-100 bg-white">
          {rows.map((r) => (
            <li key={r.id} className="flex items-center justify-between px-4 py-3 text-sm">
              <span className="font-medium text-stone-700">{r.label}</span>
              {r.meta && <span className="text-xs text-stone-500">{r.meta}</span>}
            </li>
          ))}
        </ul>
      )}
    </Panel>
  );
}
