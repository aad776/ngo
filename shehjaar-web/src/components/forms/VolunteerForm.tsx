"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { submitVolunteer, type FormState } from "@/app/actions/public";
import { Button } from "@/components/ui/Button";
import type { VolunteerOpportunity } from "@/lib/types";

const initial: FormState = { ok: false, message: "" };
const field =
  "w-full rounded-xl border-2 border-brand-100 bg-white px-4 py-3 text-ink-800 placeholder:text-ink-500 focus:border-brand-500 focus:outline-none";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? "Submitting…" : "Apply to Volunteer"}
    </Button>
  );
}

export function VolunteerForm({ opportunities }: { opportunities: VolunteerOpportunity[] }) {
  const [state, action] = useActionState(submitVolunteer, initial);
  const dbBacked = opportunities.some((o) => /^[0-9a-f-]{36}$/.test(o.id));

  return (
    <form action={action} className="space-y-4 rounded-2xl bg-white p-6 shadow-soft sm:p-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="full_name" className="mb-1 block text-sm font-medium text-ink-700">Name</label>
          <input id="full_name" name="full_name" required className={field} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium text-ink-700">Email</label>
          <input id="email" name="email" type="email" required className={field} placeholder="you@example.com" />
        </div>
      </div>
      <div>
        <label htmlFor="phone" className="mb-1 block text-sm font-medium text-ink-700">Phone (optional)</label>
        <input id="phone" name="phone" className={field} placeholder="+91 …" />
      </div>
      {dbBacked && (
        <div>
          <label htmlFor="opportunity_id" className="mb-1 block text-sm font-medium text-ink-700">I&apos;m interested in</label>
          <select id="opportunity_id" name="opportunity_id" className={field} defaultValue="">
            <option value="">Any opportunity</option>
            {opportunities.map((o) => (
              <option key={o.id} value={o.id}>{o.title}</option>
            ))}
          </select>
        </div>
      )}
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-ink-700">Message (optional)</label>
        <textarea id="message" name="message" rows={4} className={field} placeholder="Tell us how you'd like to help" />
      </div>
      {state.message && (
        <p role="status" className={`text-sm ${state.ok ? "text-brand-600" : "text-red-600"}`}>{state.message}</p>
      )}
      <Submit />
    </form>
  );
}
