"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { CheckCircle2, Send } from "lucide-react";
import { subscribe, type FormState } from "@/app/actions/public";
import { cn } from "@/lib/utils";

const initial: FormState = { ok: false, message: "" };

function Submit({ tone }: { tone: "light" | "dark" }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(
        "inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-7 py-3.5 font-semibold transition-all duration-300 disabled:opacity-60",
        "bg-gradient-to-r from-accent-500 to-accent-600 text-white shadow-soft hover:-translate-y-0.5 hover:shadow-glow",
        pending && "animate-pulse-soft",
        tone === "dark" && "",
      )}
    >
      {pending ? "Subscribing…" : <>Subscribe <Send className="h-4 w-4" aria-hidden /></>}
    </button>
  );
}

export function SubscribeForm({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [state, action] = useActionState(subscribe, initial);

  if (state.ok) {
    return (
      <p
        role="status"
        className={cn(
          "flex items-center justify-center gap-2 rounded-full px-6 py-3.5 font-medium",
          tone === "dark" ? "bg-white/10 text-white" : "bg-brand-50 text-brand-700",
        )}
      >
        <CheckCircle2 className="h-5 w-5 text-accent-400" aria-hidden /> {state.message}
      </p>
    );
  }

  return (
    <form action={action} className="flex w-full max-w-md flex-col gap-3 sm:flex-row">
      <label htmlFor="sub-email" className="sr-only">Email address</label>
      <input
        id="sub-email"
        name="email"
        type="email"
        required
        placeholder="your@email.com"
        className={cn(
          "flex-1 rounded-full px-5 py-3.5 transition-all duration-200 focus:outline-none",
          tone === "dark"
            ? "border-2 border-white/20 bg-white/10 text-white placeholder:text-stone-400 focus:border-accent-400 focus:bg-white/15"
            : "border-2 border-stone-200 bg-white text-stone-800 placeholder:text-stone-400 focus:border-brand-500 focus:shadow-[0_0_0_4px_rgba(42,125,107,0.1)]",
        )}
      />
      <Submit tone={tone} />
      {state.message && !state.ok && (
        <p role="status" className="text-sm text-warm-300 sm:sr-only">{state.message}</p>
      )}
    </form>
  );
}
