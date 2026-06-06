"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { saveNews, type ActionState } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";
import { fieldClass, labelClass } from "@/components/admin/ui";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import type { NewsArticle } from "@/lib/types";

const initial: ActionState = { ok: false, message: "" };

function Submit() {
  const { pending } = useFormStatus();
  return <Button type="submit" disabled={pending}>{pending ? "Saving…" : "Save article"}</Button>;
}

export function NewsForm({ article }: { article?: NewsArticle }) {
  const [state, action] = useActionState(saveNews, initial);

  return (
    <form action={action} className="space-y-5 rounded-2xl border border-brand-100 bg-white p-6 shadow-soft">
      {article && <input type="hidden" name="id" value={article.id} />}

      <div>
        <label className={labelClass} htmlFor="title">Title</label>
        <input id="title" name="title" required defaultValue={article?.title} className={fieldClass} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="slug">Slug (optional)</label>
          <input id="slug" name="slug" defaultValue={article?.slug} placeholder="auto from title" className={fieldClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="status">Status</label>
          <select id="status" name="status" defaultValue={article?.status ?? "draft"} className={fieldClass}>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="cover_url">Cover image URL (optional)</label>
        <input id="cover_url" name="cover_url" defaultValue={article?.cover_url ?? ""} placeholder="Upload in Gallery, paste public URL" className={fieldClass} />
      </div>

      <div>
        <label className={labelClass} htmlFor="excerpt">Excerpt</label>
        <input id="excerpt" name="excerpt" defaultValue={article?.excerpt ?? ""} className={fieldClass} />
      </div>

      <div>
        <label className={labelClass}>Body</label>
        <RichTextEditor name="body" defaultValue={article?.body ?? ""} />
      </div>

      {state.message && <p role="status" className={`text-sm ${state.ok ? "text-brand-600" : "text-red-600"}`}>{state.message}</p>}

      <div className="flex gap-3">
        <Submit />
        <Link href="/admin/news" className="rounded-full border-2 border-brand-100 px-6 py-3 text-sm font-semibold text-stone-600">Cancel</Link>
      </div>
    </form>
  );
}
