"use server";

import { z } from "zod";
import { createClient } from "@/lib/supabase/server";

export type FormState = { ok: boolean; message: string };

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  subject: z.string().max(200).optional(),
  message: z.string().min(10, "Please write a little more."),
});

export async function submitContact(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = contactSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? "Please check the form." };
  }
  const supabase = await createClient();
  if (!supabase) {
    return { ok: true, message: "Thank you! (Demo mode — connect Supabase to store messages.)" };
  }
  const { error } = await supabase.from("contact_messages").insert({
    name: parsed.data.name,
    email: parsed.data.email,
    subject: parsed.data.subject || null,
    message: parsed.data.message,
  });
  if (error) return { ok: false, message: "Something went wrong. Please try again." };
  return { ok: true, message: "Thank you for reaching out — we'll be in touch soon." };
}

const volunteerSchema = z.object({
  full_name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  phone: z.string().max(30).optional(),
  opportunity_id: z.string().uuid().optional().or(z.literal("")),
  message: z.string().max(2000).optional(),
});

export async function submitVolunteer(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = volunteerSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return { ok: false, message: parsed.error.issues[0]?.message ?? "Please check the form." };
  }
  const supabase = await createClient();
  if (!supabase) {
    return { ok: true, message: "Thank you! (Demo mode — connect Supabase to store applications.)" };
  }
  const { error } = await supabase.from("volunteer_applications").insert({
    full_name: parsed.data.full_name,
    email: parsed.data.email,
    phone: parsed.data.phone || null,
    opportunity_id: parsed.data.opportunity_id || null,
    message: parsed.data.message || null,
  });
  if (error) return { ok: false, message: "Something went wrong. Please try again." };
  return { ok: true, message: "Thank you for volunteering — our team will contact you." };
}

export async function subscribe(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = z.string().email().safeParse(formData.get("email"));
  if (!email.success) return { ok: false, message: "Please enter a valid email." };
  const supabase = await createClient();
  if (!supabase) return { ok: true, message: "Subscribed! (Demo mode.)" };
  const { error } = await supabase.from("subscribers").insert({ email: email.data });
  if (error && !error.message.includes("duplicate")) {
    return { ok: false, message: "Something went wrong. Please try again." };
  }
  return { ok: true, message: "You're subscribed — thank you!" };
}
