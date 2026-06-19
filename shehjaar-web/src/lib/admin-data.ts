import "server-only";
import { createClient } from "@/lib/supabase/server";
import {
  fallbackPrograms,
  fallbackNews,
  fallbackEvents,
  fallbackNewsletters,
  fallbackVolunteer,
  fallbackImages,
} from "@/lib/content/fallback";
import type { Program, NewsArticle, EventItem, EventType, Newsletter, GalleryImage, VolunteerOpportunity } from "@/lib/types";

/**
 * Admin data fetchers — return ALL rows (any status), unlike the public layer.
 * Fall back to static content in demo mode so the admin UI is explorable.
 */

export async function adminListPrograms(): Promise<Program[]> {
  const supabase = await createClient();
  if (!supabase) return fallbackPrograms;
  const { data } = await supabase.from("programs").select("*").order("sort_order");
  return data ?? fallbackPrograms;
}

export async function adminGetProgram(id: string): Promise<Program | null> {
  const supabase = await createClient();
  if (!supabase) return fallbackPrograms.find((p) => p.id === id) ?? null;
  const { data } = await supabase.from("programs").select("*").eq("id", id).maybeSingle();
  return data ?? null;
}

export async function adminListNews(): Promise<NewsArticle[]> {
  const supabase = await createClient();
  if (!supabase) return fallbackNews;
  const { data } = await supabase.from("news_articles").select("*").order("created_at", { ascending: false });
  return data ?? fallbackNews;
}

export async function adminGetNews(id: string): Promise<NewsArticle | null> {
  const supabase = await createClient();
  if (!supabase) return fallbackNews.find((n) => n.id === id) ?? null;
  const { data } = await supabase.from("news_articles").select("*").eq("id", id).maybeSingle();
  return data ?? null;
}

export async function adminListEvents(eventType?: EventType): Promise<EventItem[]> {
  const supabase = await createClient();
  if (!supabase) {
    return eventType ? fallbackEvents.filter((e) => e.event_type === eventType) : fallbackEvents;
  }
  let q = supabase.from("events").select("*").order("starts_at", { ascending: false });
  if (eventType) q = q.eq("event_type", eventType);
  const { data } = await q;
  if (!data) return eventType ? fallbackEvents.filter((e) => e.event_type === eventType) : fallbackEvents;
  return data;
}

export async function adminGetEvent(id: string): Promise<EventItem | null> {
  const supabase = await createClient();
  if (!supabase) return fallbackEvents.find((e) => e.id === id) ?? null;
  const { data } = await supabase.from("events").select("*").eq("id", id).maybeSingle();
  return data ?? null;
}

export async function adminListNewsletters(): Promise<Newsletter[]> {
  const supabase = await createClient();
  if (!supabase) return fallbackNewsletters;
  const { data } = await supabase.from("newsletters").select("*").order("created_at", { ascending: false });
  return data ?? fallbackNewsletters;
}

export async function adminGetNewsletter(id: string): Promise<Newsletter | null> {
  const supabase = await createClient();
  if (!supabase) return fallbackNewsletters.find((n) => n.id === id) ?? null;
  const { data } = await supabase.from("newsletters").select("*").eq("id", id).maybeSingle();
  return data ?? null;
}

export async function adminListVolunteer(): Promise<VolunteerOpportunity[]> {
  const supabase = await createClient();
  if (!supabase) return fallbackVolunteer;
  const { data } = await supabase.from("volunteer_opportunities").select("*").order("sort_order");
  return data ?? fallbackVolunteer;
}

export async function adminListImages(): Promise<GalleryImage[]> {
  const supabase = await createClient();
  if (!supabase) return fallbackImages;
  const { data } = await supabase.from("gallery_images").select("*").order("sort_order");
  return data ?? fallbackImages;
}
