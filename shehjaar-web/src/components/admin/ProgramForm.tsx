"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { saveProgram, type ActionState } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";
import { fieldClass, labelClass } from "@/components/admin/ui";
import type { Program } from "@/lib/types";

const initial: ActionState = { ok: false, message: "" };

const ICONS = ["heart-pulse", "utensils", "gamepad-2", "users", "hand-heart", "handshake", "home", "sparkles", "shield-check"];

function Submit() {
  const { pending } = useFormStatus();
  return <Button type="submit" disabled={pending}>{pending ? "Saving…" : "Save program"}</Button>;
}

export function ProgramForm({ program }: { program?: Program }) {
  const [state, action] = useActionState(saveProgram, initial);

  return (
    <form action={action} className="space-y-5 rounded-2xl border border-brand-100 bg-white p-6 shadow-soft">
      {program && <input type="hidden" name="id" value={program.id} />}

      <div>
        <label className={labelClass} htmlFor="title">Title</label>
        <input id="title" name="title" required defaultValue={program?.title} className={fieldClass} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="slug">Slug (optional)</label>
          <input id="slug" name="slug" defaultValue={program?.slug} placeholder="auto from title" className={fieldClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="icon">Icon</label>
          <select id="icon" name="icon" defaultValue={program?.icon ?? "sparkles"} className={fieldClass}>
            {ICONS.map((i) => <option key={i} value={i}>{i}</option>)}
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="summary">Summary</label>
        <input id="summary" name="summary" defaultValue={program?.summary ?? ""} className={fieldClass} />
      </div>

      <div>
        <label className={labelClass} htmlFor="description">Description</label>
        <textarea id="description" name="description" rows={4} defaultValue={program?.description ?? ""} className={fieldClass} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="sort_order">Sort order</label>
          <input id="sort_order" name="sort_order" type="number" defaultValue={program?.sort_order ?? 0} className={fieldClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="status">Status</label>
          <select id="status" name="status" defaultValue={program?.status ?? "draft"} className={fieldClass}>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      {state.message && <p role="status" className={`text-sm ${state.ok ? "text-brand-600" : "text-red-600"}`}>{state.message}</p>}

      <div className="flex gap-3">
        <Submit />
        <Link href="/admin/programs" className="rounded-full border-2 border-brand-100 px-6 py-3 text-sm font-semibold text-stone-600">Cancel</Link>
      </div>
    </form>
  );
}
