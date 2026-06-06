"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { saveNewsletter, type ActionState } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";
import { fieldClass, labelClass } from "@/components/admin/ui";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import type { Newsletter } from "@/lib/types";

const initial: ActionState = { ok: false, message: "" };

function Submit() {
  const { pending } = useFormStatus();
  return <Button type="submit" disabled={pending}>{pending ? "Saving…" : "Save newsletter"}</Button>;
}

export function NewsletterForm({ newsletter }: { newsletter?: Newsletter }) {
  const [state, action] = useActionState(saveNewsletter, initial);

  return (
    <form action={action} className="space-y-5 rounded-2xl border border-brand-100 bg-white p-6 shadow-soft">
      {newsletter && <input type="hidden" name="id" value={newsletter.id} />}

      <div>
        <label className={labelClass} htmlFor="title">Title</label>
        <input id="title" name="title" required defaultValue={newsletter?.title} className={fieldClass} />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className={labelClass} htmlFor="issue_number">Issue #</label>
          <input id="issue_number" name="issue_number" type="number" min="0" defaultValue={newsletter?.issue_number ?? ""} className={fieldClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="slug">Slug (optional)</label>
          <input id="slug" name="slug" defaultValue={newsletter?.slug} placeholder="auto from title" className={fieldClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="status">Status</label>
          <select id="status" name="status" defaultValue={newsletter?.status ?? "draft"} className={fieldClass}>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="pdf_url">PDF URL (optional)</label>
        <input id="pdf_url" name="pdf_url" defaultValue={newsletter?.pdf_url ?? ""} placeholder="https://… link to the PDF" className={fieldClass} />
      </div>

      <div>
        <label className={labelClass} htmlFor="cover_url">Cover image URL (optional)</label>
        <input id="cover_url" name="cover_url" defaultValue={newsletter?.cover_url ?? ""} className={fieldClass} />
      </div>

      <div>
        <label className={labelClass} htmlFor="summary">Summary</label>
        <input id="summary" name="summary" defaultValue={newsletter?.summary ?? ""} className={fieldClass} />
      </div>

      <div>
        <label className={labelClass}>Body</label>
        <RichTextEditor name="body" defaultValue={newsletter?.body ?? ""} />
      </div>

      {state.message && <p role="status" className={`text-sm ${state.ok ? "text-brand-600" : "text-red-600"}`}>{state.message}</p>}

      <div className="flex gap-3">
        <Submit />
        <Link href="/admin/newsletters" className="rounded-full border-2 border-brand-100 px-6 py-3 text-sm font-semibold text-stone-600">Cancel</Link>
      </div>
    </form>
  );
}
