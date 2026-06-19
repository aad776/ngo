"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { saveEvent, type ActionState } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";
import { fieldClass, labelClass } from "@/components/admin/ui";
import { RichTextEditor } from "@/components/admin/RichTextEditor";
import type { EventItem } from "@/lib/types";

const initial: ActionState = { ok: false, message: "" };

/** ISO timestamp → value for <input type="datetime-local"> (yyyy-MM-ddTHH:mm). */
function toLocalInput(iso: string | null | undefined): string {
  return iso ? iso.slice(0, 16) : "";
}

function Submit() {
  const { pending } = useFormStatus();
  return <Button type="submit" disabled={pending}>{pending ? "Saving…" : "Save event"}</Button>;
}

export function EventForm({ event }: { event?: EventItem }) {
  const [state, action] = useActionState(saveEvent, initial);

  return (
    <form action={action} className="space-y-5 rounded-2xl border border-brand-100 bg-white p-6 shadow-soft">
      {event && <input type="hidden" name="id" value={event.id} />}

      <div>
        <label className={labelClass} htmlFor="title">Title</label>
        <input id="title" name="title" required defaultValue={event?.title} className={fieldClass} />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className={labelClass} htmlFor="slug">Slug (optional)</label>
          <input id="slug" name="slug" defaultValue={event?.slug} placeholder="auto from title" className={fieldClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="event_type">Event Type</label>
          <select id="event_type" name="event_type" defaultValue={event?.event_type ?? "regular"} className={fieldClass}>
            <option value="regular">Regular Activity</option>
            <option value="featured">Featured Event</option>
          </select>
        </div>
        <div>
          <label className={labelClass} htmlFor="status">Status</label>
          <select id="status" name="status" defaultValue={event?.status ?? "draft"} className={fieldClass}>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="starts_at">Starts at</label>
          <input id="starts_at" name="starts_at" type="datetime-local" defaultValue={toLocalInput(event?.starts_at)} className={fieldClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="ends_at">Ends at</label>
          <input id="ends_at" name="ends_at" type="datetime-local" defaultValue={toLocalInput(event?.ends_at)} className={fieldClass} />
        </div>
      </div>

      <div>
        <label className={labelClass} htmlFor="location">Location</label>
        <input id="location" name="location" defaultValue={event?.location ?? ""} className={fieldClass} />
      </div>

      <div>
        <label className={labelClass} htmlFor="cover_url">Cover image URL (optional)</label>
        <input id="cover_url" name="cover_url" defaultValue={event?.cover_url ?? ""} placeholder="e.g. /images/center-2.png" className={fieldClass} />
      </div>

      <div>
        <label className={labelClass} htmlFor="summary">Summary</label>
        <input id="summary" name="summary" defaultValue={event?.summary ?? ""} className={fieldClass} />
      </div>

      <div>
        <label className={labelClass}>Body</label>
        <RichTextEditor name="body" defaultValue={event?.body ?? ""} />
      </div>

      {state.message && <p role="status" className={`text-sm ${state.ok ? "text-brand-600" : "text-red-600"}`}>{state.message}</p>}

      <div className="flex gap-3">
        <Submit />
        <Link href="/admin/events" className="rounded-full border-2 border-brand-100 px-6 py-3 text-sm font-semibold text-stone-600">Cancel</Link>
      </div>
    </form>
  );
}
