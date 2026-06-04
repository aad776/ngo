"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { subscribe, type FormState } from "@/app/actions/public";
import { Button } from "@/components/ui/Button";

const initial: FormState = { ok: false, message: "" };

function Submit() {
  const { pending } = useFormStatus();
  return <Button type="submit" disabled={pending}>{pending ? "…" : "Subscribe"}</Button>;
}

export function SubscribeForm() {
  const [state, action] = useActionState(subscribe, initial);
  return (
    <form action={action} className="mx-auto flex max-w-md flex-col gap-3 sm:flex-row">
      <label htmlFor="sub-email" className="sr-only">Email address</label>
      <input
        id="sub-email"
        name="email"
        type="email"
        required
        placeholder="your@email.com"
        className="flex-1 rounded-full border-2 border-brand-100 bg-white px-5 py-3 focus:border-brand-500 focus:outline-none"
      />
      <Submit />
      {state.message && (
        <p role="status" className={`text-sm ${state.ok ? "text-brand-600" : "text-red-600"} sm:sr-only`}>{state.message}</p>
      )}
    </form>
  );
}
