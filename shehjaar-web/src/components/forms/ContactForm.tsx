"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { submitContact, type FormState } from "@/app/actions/public";
import { Button } from "@/components/ui/Button";

const initial: FormState = { ok: false, message: "" };

const field =
  "w-full rounded-xl border-2 border-brand-100 bg-white px-4 py-3 text-ink-800 placeholder:text-ink-500 focus:border-brand-500 focus:outline-none";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? "Sending…" : "Send Message"}
    </Button>
  );
}

export function ContactForm() {
  const [state, action] = useActionState(submitContact, initial);
  return (
    <form action={action} className="space-y-4 rounded-2xl bg-white p-6 shadow-soft sm:p-8">
      <div>
        <label htmlFor="name" className="mb-1 block text-sm font-medium text-ink-700">Name</label>
        <input id="name" name="name" required className={field} placeholder="Your name" />
      </div>
      <div>
        <label htmlFor="email" className="mb-1 block text-sm font-medium text-ink-700">Email</label>
        <input id="email" name="email" type="email" required className={field} placeholder="you@example.com" />
      </div>
      <div>
        <label htmlFor="subject" className="mb-1 block text-sm font-medium text-ink-700">Subject</label>
        <input id="subject" name="subject" className={field} placeholder="How can we help?" />
      </div>
      <div>
        <label htmlFor="message" className="mb-1 block text-sm font-medium text-ink-700">Message</label>
        <textarea id="message" name="message" rows={5} required className={field} placeholder="Your message" />
      </div>
      {state.message && (
        <p role="status" className={`text-sm ${state.ok ? "text-brand-600" : "text-red-600"}`}>{state.message}</p>
      )}
      <Submit />
    </form>
  );
}
