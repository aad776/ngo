"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { CheckCircle2, AlertCircle, Send } from "lucide-react";
import { submitContact, type FormState } from "@/app/actions/public";

const initial: FormState = { ok: false, message: "" };

/** Floating-label text field with a warm focus ring. */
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
        <textarea id={id} name={name} required={required} rows={5} placeholder={label} className={shared} />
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
      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-8 py-4 font-semibold text-white shadow-soft transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-card disabled:opacity-60"
    >
      {pending ? "Sending…" : <>Send Message <Send className="h-4 w-4" aria-hidden /></>}
    </button>
  );
}

export function ContactForm() {
  const [state, action] = useActionState(submitContact, initial);

  if (state.ok) {
    return (
      <div className="glass rounded-3xl p-8 text-center sm:p-10">
        <div className="mx-auto mb-4 grid h-16 w-16 animate-scale-in place-items-center rounded-full bg-brand-50 text-brand-600">
          <CheckCircle2 className="h-9 w-9" aria-hidden />
        </div>
        <h3 className="font-display text-2xl font-bold text-stone-900">Thank you!</h3>
        <p className="mt-2 text-stone-600">{state.message}</p>
      </div>
    );
  }

  return (
    <form action={action} className="glass space-y-5 rounded-3xl p-6 shadow-card sm:p-8">
      <Field id="name" name="name" label="Your name" required />
      <Field id="email" name="email" type="email" label="Email address" required />
      <Field id="subject" name="subject" label="Subject" />
      <Field id="message" name="message" label="Your message" required textarea />
      {state.message && !state.ok && (
        <p role="status" className="flex items-center gap-2 text-sm text-warm-600">
          <AlertCircle className="h-4 w-4" aria-hidden /> {state.message}
        </p>
      )}
      <Submit />
    </form>
  );
}
