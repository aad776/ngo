"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { requireStaff } from "@/lib/auth";
import { slugify } from "@/lib/utils";

export type ActionState = { ok: boolean; message: string };

// ---------------------------------------------------------------------------
// Auth
// ---------------------------------------------------------------------------
export async function signIn(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const supabase = await createClient();
  if (!supabase) return { ok: false, message: "Supabase is not configured. Add your keys to .env.local." };

  const email = String(formData.get("email") ?? "");
  const password = String(formData.get("password") ?? "");

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { ok: false, message: error.message };

  redirect("/admin");
}

export async function signOut() {
  const supabase = await createClient();
  if (supabase) await supabase.auth.signOut();
  redirect("/admin/login");
}

// ---------------------------------------------------------------------------
// Generic helpers
// ---------------------------------------------------------------------------
const statusEnum = z.enum(["draft", "published", "archived"]);

function nowIfPublished(status: string, existing?: string | null) {
  if (status === "published") return existing ?? new Date().toISOString();
  return existing ?? null;
}

// ---------------------------------------------------------------------------
// Programs CRUD
// ---------------------------------------------------------------------------
const programSchema = z.object({
  id: z.string().uuid().optional().or(z.literal("")),
  title: z.string().min(2),
  slug: z.string().optional(),
  summary: z.string().optional(),
  description: z.string().optional(),
  icon: z.string().optional(),
  sort_order: z.coerce.number().int().default(0),
  status: statusEnum.default("draft"),
});

export async function saveProgram(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireStaff();
  const supabase = await createClient();
  if (!supabase) return { ok: false, message: "Supabase not configured." };

  const parsed = programSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Invalid input." };

  const { id, slug, status, ...rest } = parsed.data;
  const payload = {
    ...rest,
    slug: slug?.trim() ? slugify(slug) : slugify(rest.title),
    status,
    published_at: nowIfPublished(status),
  };

  const { error } = id
    ? await supabase.from("programs").update(payload).eq("id", id)
    : await supabase.from("programs").insert(payload);

  if (error) return { ok: false, message: error.message };
  revalidatePath("/admin/programs");
  revalidatePath("/programs");
  revalidatePath("/");
  return { ok: true, message: "Program saved." };
}

export async function deleteProgram(formData: FormData): Promise<void> {
  await requireStaff();
  const supabase = await createClient();
  if (!supabase) return;
  await supabase.from("programs").delete().eq("id", String(formData.get("id")));
  revalidatePath("/admin/programs");
  revalidatePath("/programs");
}

// ---------------------------------------------------------------------------
// News CRUD
// ---------------------------------------------------------------------------
const newsSchema = z.object({
  id: z.string().uuid().optional().or(z.literal("")),
  title: z.string().min(2),
  slug: z.string().optional(),
  excerpt: z.string().optional(),
  body: z.string().optional(),
  cover_url: z.string().optional(),
  status: statusEnum.default("draft"),
});

export async function saveNews(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireStaff();
  const supabase = await createClient();
  if (!supabase) return { ok: false, message: "Supabase not configured." };

  const parsed = newsSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Invalid input." };

  const { id, slug, status, cover_url, ...rest } = parsed.data;
  const payload = {
    ...rest,
    cover_url: cover_url?.trim() || null,
    slug: slug?.trim() ? slugify(slug) : slugify(rest.title),
    status,
    published_at: nowIfPublished(status),
  };

  const { error } = id
    ? await supabase.from("news_articles").update(payload).eq("id", id)
    : await supabase.from("news_articles").insert(payload);

  if (error) return { ok: false, message: error.message };
  revalidatePath("/admin/news");
  revalidatePath("/news");
  return { ok: true, message: "Article saved." };
}

export async function deleteNews(formData: FormData): Promise<void> {
  await requireStaff();
  const supabase = await createClient();
  if (!supabase) return;
  await supabase.from("news_articles").delete().eq("id", String(formData.get("id")));
  revalidatePath("/admin/news");
  revalidatePath("/news");
}

// ---------------------------------------------------------------------------
// Events CRUD
// ---------------------------------------------------------------------------
/** datetime-local strings → ISO (or null when empty). */
function toIso(value: FormDataEntryValue | null): string | null {
  const s = String(value ?? "").trim();
  if (!s) return null;
  const d = new Date(s);
  return Number.isNaN(d.getTime()) ? null : d.toISOString();
}

const eventSchema = z.object({
  id: z.string().uuid().optional().or(z.literal("")),
  title: z.string().min(2),
  slug: z.string().optional(),
  summary: z.string().optional(),
  body: z.string().optional(),
  location: z.string().optional(),
  cover_url: z.string().optional(),
  event_type: z.enum(["regular", "featured"]).default("regular"),
  status: statusEnum.default("draft"),
});

export async function saveEvent(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireStaff();
  const supabase = await createClient();
  if (!supabase) return { ok: false, message: "Supabase not configured." };

  const parsed = eventSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Invalid input." };

  const { id, slug, status, cover_url, location, summary, body, event_type, ...rest } = parsed.data;
  const payload = {
    ...rest,
    summary: summary?.trim() || null,
    body: body?.trim() || null,
    location: location?.trim() || null,
    cover_url: cover_url?.trim() || null,
    starts_at: toIso(formData.get("starts_at")),
    ends_at: toIso(formData.get("ends_at")),
    slug: slug?.trim() ? slugify(slug) : slugify(rest.title),
    event_type,
    status,
    published_at: nowIfPublished(status),
  };

  const { error } = id
    ? await supabase.from("events").update(payload).eq("id", id)
    : await supabase.from("events").insert(payload);

  if (error) return { ok: false, message: error.message };
  revalidatePath("/admin/events");
  revalidatePath("/events");
  return { ok: true, message: "Event saved." };
}

export async function deleteEvent(formData: FormData): Promise<void> {
  await requireStaff();
  const supabase = await createClient();
  if (!supabase) return;
  await supabase.from("events").delete().eq("id", String(formData.get("id")));
  revalidatePath("/admin/events");
  revalidatePath("/events");
}

// ---------------------------------------------------------------------------
// Newsletters CRUD
// ---------------------------------------------------------------------------
const newsletterSchema = z.object({
  id: z.string().uuid().optional().or(z.literal("")),
  title: z.string().min(2),
  slug: z.string().optional(),
  issue_number: z.preprocess(
    (v) => (v === "" || v == null ? null : Number(v)),
    z.number().int().nullable(),
  ),
  summary: z.string().optional(),
  body: z.string().optional(),
  pdf_url: z.string().optional(),
  cover_url: z.string().optional(),
  status: statusEnum.default("draft"),
});

export async function saveNewsletter(_prev: ActionState, formData: FormData): Promise<ActionState> {
  await requireStaff();
  const supabase = await createClient();
  if (!supabase) return { ok: false, message: "Supabase not configured." };

  const parsed = newsletterSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) return { ok: false, message: parsed.error.issues[0]?.message ?? "Invalid input." };

  const { id, slug, status, pdf_url, cover_url, summary, body, issue_number, ...rest } = parsed.data;
  const payload = {
    ...rest,
    issue_number: issue_number ?? null,
    summary: summary?.trim() || null,
    body: body?.trim() || null,
    pdf_url: pdf_url?.trim() || null,
    cover_url: cover_url?.trim() || null,
    slug: slug?.trim() ? slugify(slug) : slugify(rest.title),
    status,
    published_at: nowIfPublished(status),
  };

  const { error } = id
    ? await supabase.from("newsletters").update(payload).eq("id", id)
    : await supabase.from("newsletters").insert(payload);

  if (error) return { ok: false, message: error.message };
  revalidatePath("/admin/newsletters");
  revalidatePath("/newsletter");
  return { ok: true, message: "Newsletter saved." };
}

export async function deleteNewsletter(formData: FormData): Promise<void> {
  await requireStaff();
  const supabase = await createClient();
  if (!supabase) return;
  await supabase.from("newsletters").delete().eq("id", String(formData.get("id")));
  revalidatePath("/admin/newsletters");
  revalidatePath("/newsletter");
}

// ---------------------------------------------------------------------------
// Site settings (contact info, etc.) — upsert a single JSON key
// ---------------------------------------------------------------------------
export async function saveSettingKey(key: string, value: Record<string, unknown>): Promise<ActionState> {
  await requireStaff();
  const supabase = await createClient();
  if (!supabase) return { ok: false, message: "Supabase not configured." };

  const { error } = await supabase.from("site_settings").upsert({ key, value }, { onConflict: "key" });
  if (error) return { ok: false, message: error.message };
  revalidatePath("/", "layout");
  return { ok: true, message: "Saved." };
}

export async function saveContactSettings(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const value = {
    org_name: String(formData.get("org_name") ?? ""),
    address: String(formData.get("address") ?? ""),
    email: String(formData.get("email") ?? ""),
    email_secondary: String(formData.get("email_secondary") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    phone_secondary: String(formData.get("phone_secondary") ?? ""),
  };
  return saveSettingKey("contact", value);
}

export async function saveSocialSettings(_prev: ActionState, formData: FormData): Promise<ActionState> {
  const value = {
    facebook: String(formData.get("facebook") ?? ""),
    twitter: String(formData.get("twitter") ?? ""),
    instagram: String(formData.get("instagram") ?? ""),
    linkedin: String(formData.get("linkedin") ?? ""),
    youtube: String(formData.get("youtube") ?? ""),
  };
  return saveSettingKey("social", value);
}
