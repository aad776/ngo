"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { saveContactSettings, saveSocialSettings, type ActionState } from "@/app/admin/actions";
import { Button } from "@/components/ui/Button";
import { fieldClass, labelClass, Panel } from "@/components/admin/ui";
import type { ContactSettings, SocialSettings } from "@/lib/types";

const initial: ActionState = { ok: false, message: "" };

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return <Button type="submit" disabled={pending}>{pending ? "Saving…" : label}</Button>;
}

function Status({ state }: { state: ActionState }) {
  if (!state.message) return null;
  return <p role="status" className={`text-sm ${state.ok ? "text-brand-600" : "text-red-600"}`}>{state.message}</p>;
}

export function ContactSettingsForm({ value }: { value: ContactSettings }) {
  const [state, action] = useActionState(saveContactSettings, initial);
  return (
    <Panel>
      <h2 className="mb-4 text-lg font-semibold">Contact information</h2>
      <form action={action} className="space-y-4">
        <div>
          <label className={labelClass} htmlFor="org_name">Organisation name</label>
          <input id="org_name" name="org_name" defaultValue={value.org_name} className={fieldClass} />
        </div>
        <div>
          <label className={labelClass} htmlFor="address">Address</label>
          <input id="address" name="address" defaultValue={value.address} className={fieldClass} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelClass} htmlFor="email">Email</label>
            <input id="email" name="email" type="email" defaultValue={value.email} className={fieldClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="email_secondary">Secondary email</label>
            <input id="email_secondary" name="email_secondary" defaultValue={value.email_secondary} className={fieldClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="phone">Phone</label>
            <input id="phone" name="phone" defaultValue={value.phone} className={fieldClass} />
          </div>
          <div>
            <label className={labelClass} htmlFor="phone_secondary">Secondary phone</label>
            <input id="phone_secondary" name="phone_secondary" defaultValue={value.phone_secondary} className={fieldClass} />
          </div>
        </div>
        <Status state={state} />
        <Submit label="Save contact info" />
      </form>
    </Panel>
  );
}

export function SocialSettingsForm({ value }: { value: SocialSettings }) {
  const [state, action] = useActionState(saveSocialSettings, initial);
  const networks: (keyof SocialSettings)[] = ["facebook", "twitter", "instagram", "linkedin", "youtube"];
  return (
    <Panel>
      <h2 className="mb-4 text-lg font-semibold">Social media links</h2>
      <form action={action} className="space-y-4">
        {networks.map((net) => (
          <div key={net}>
            <label className={labelClass} htmlFor={net}>{net[0].toUpperCase() + net.slice(1)}</label>
            <input id={net} name={net} defaultValue={value[net]} placeholder="https://…" className={fieldClass} />
          </div>
        ))}
        <Status state={state} />
        <Submit label="Save social links" />
      </form>
    </Panel>
  );
}
