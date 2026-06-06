"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { CheckCircle2, AlertCircle, HandHeart } from "lucide-react";
import { submitVolunteer, type FormState } from "@/app/actions/public";
import type { VolunteerOpportunity } from "@/lib/types";

const initial: FormState = { ok: false, message: "" };

function Field({
  id,
  name,
  label,
  type = "text",
  required,
  textarea,
}: {
  id: string;
  name: string;
  label: string;
  type?: string;
  required?: boolean;
  textarea?: boolean;
}) {
  const shared =
    "peer w-full rounded-2xl border-2 border-stone-200 bg-white px-5 pt-6 pb-2 text-stone-800 transition-all duration-200 placeholder-transparent hover:border-stone-300 focus:border-brand-500 focus:outline-none focus:shadow-[0_0_0_4px_rgba(42,125,107,0.1)]";
  return (
    <div className="relative">
      {textarea ? (
        <textarea id={id} name={name} required={required} rows={4} placeholder={label} className={shared} />
      ) : (
        <input id={id} name={name} type={type} required={required} placeholder={label} className={shared} />
      )}
      <label
        htmlFor={id}
        className="pointer-events-none absolute left-5 top-2 text-xs font-medium text-stone-500 transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-stone-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-brand-600"
      >
        {label}{required && <span className="text-warm-500"> *</span>}
      </label>
    </div>
  );
}

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-accent-500 to-accent-600 px-8 py-4 font-semibold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:shadow-glow disabled:opacity-60"
    >
      {pending ? "Submitting…" : <>Apply to Volunteer <HandHeart className="h-4 w-4" aria-hidden /></>}
    </button>
  );
}

export function VolunteerForm({ opportunities }: { opportunities: VolunteerOpportunity[] }) {
  const [state, action] = useActionState(submitVolunteer, initial);
  const dbBacked = opportunities.some((o) => /^[0-9a-f-]{36}$/.test(o.id));

  if (state.ok) {
    return (
      <div className="glass rounded-3xl p-8 text-center sm:p-10">
        <div className="mx-auto mb-4 grid h-16 w-16 animate-scale-in place-items-center rounded-full bg-accent-50 text-accent-600">
          <CheckCircle2 className="h-9 w-9" aria-hidden />
        </div>
        <h3 className="font-display text-2xl font-bold text-stone-900">You&apos;re in!</h3>
        <p className="mt-2 text-stone-600">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className="glass space-y-5 rounded-3xl p-6 shadow-card sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field id="full_name" name="full_name" label="Your name" required />
        <Field id="email" name="email" type="email" label="Email address" required />
      </div>
      <Field id="phone" name="phone" label="Phone (optional)" />
      {dbBacked && (
        <div className="relative">
          <select
            id="opportunity_id"
            name="opportunity_id"
            className="peer w-full appearance-none rounded-2xl border-2 border-stone-200 bg-white px-5 pt-6 pb-2 text-stone-800 transition-all duration-200 hover:border-stone-300 focus:border-brand-500 focus:outline-none focus:shadow-[0_0_0_4px_rgba(42,125,107,0.1)]"
            defaultValue=""
          >
            <option value="">Any opportunity</option>
            {opportunities.map((o) => (
              <option key={o.id} value={o.id}>{o.title}</option>
            ))}
          </select>
          <label htmlFor="opportunity_id" className="pointer-events-none absolute left-5 top-2 text-xs font-medium text-stone-500">
            I&apos;m interested in
          </label>
        </div>
      )}
      <Field id="message" name="message" label="How would you like to help? (optional)" textarea />
      {state.message && !state.ok && (
        <p role="status" className="flex items-center gap-2 text-sm text-warm-600">
          <AlertCircle className="h-4 w-4" aria-hidden /> {state.message}
        </p>
      )}
      <Submit />
    </form>
  );
}
