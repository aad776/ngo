"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { Home } from "lucide-react";
import { signIn, type ActionState } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";
import { isSupabaseConfigured } from "@/lib/env";

const initial: ActionState = { ok: false, message: "" };
const field = "w-full rounded-xl border-2 border-brand-100 bg-white px-4 py-3 focus:border-brand-500 focus:outline-none";

function Submit() {
  const { pending } = useFormStatus();
  return <Button type="submit" disabled={pending} className="w-full">{pending ? "Signing in…" : "Sign in"}</Button>;
}

export default function LoginPage() {
  const [state, action] = useActionState(signIn, initial);

  return (
    <div className="grid min-h-screen place-items-center px-6">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex items-center justify-center gap-2 text-brand-600">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-500 text-white">
            <Home className="h-5 w-5" aria-hidden />
          </span>
          <span className="font-display text-xl font-semibold">Shehjaar Admin</span>
        </div>

        {!isSupabaseConfigured && (
          <p className="mb-4 rounded-xl bg-warm-400/20 px-4 py-3 text-sm text-warm-600">
            Supabase isn’t configured yet. Add your keys to <code>.env.local</code> and create an admin user to sign in.
          </p>
        )}

        <form action={action} className="space-y-4 rounded-2xl bg-white p-6 shadow-card">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-stone-700">Email</label>
            <input id="email" name="email" type="email" required className={field} />
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-stone-700">Password</label>
            <input id="password" name="password" type="password" required className={field} />
          </div>
          {state.message && <p role="alert" className="text-sm text-red-600">{state.message}</p>}
          <Submit />
        </form>
      </div>
    </div>
  );
}
