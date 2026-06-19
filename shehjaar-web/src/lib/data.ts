import "server-only";
import { createClient } from "@/lib/supabase/server";
import {
  fallbackSettings,
  fallbackPrograms,
  fallbackAlbums,
  fallbackImages,
  fallbackEvents,
  fallbackNews,
  fallbackNewsletters,
  fallbackVolunteer,
} from "@/lib/content/fallback";
import type {
  SiteSettings,
  Program,
  GalleryAlbum,
  GalleryImage,
  EventItem,
  EventType,
  NewsArticle,
  Newsletter,
  VolunteerOpportunity,
} from "@/lib/types";

/**
 * Data access layer for public pages.
 *
 * Each function attempts to read PUBLISHED rows from Supabase. If Supabase is
 * not configured, errors, or returns nothing, it falls back to the static
 * content in src/lib/content/fallback.ts. This keeps the site resilient and
 * previewable before the database is connected.
 */

export async function getSettings(): Promise<SiteSettings> {
  const supabase = await createClient();
  if (!supabase) return fallbackSettings;

  const { data, error } = await supabase.from("site_settings").select("key, value");
  if (error || !data?.length) return fallbackSettings;

  // Merge DB values over fallbacks so missing keys never break the UI.
  const merged: Record<string, unknown> = { ...fallbackSettings };
  for (const row of data) merged[row.key] = { ...(merged[row.key] as object), ...row.value };
  return merged as unknown as SiteSettings;
}

export async function getPrograms(): Promise<Program[]> {
  const supabase = await createClient();
  if (!supabase) return fallbackPrograms;
  const { data } = await supabase
    .from("programs")
    .select("*")
    .eq("status", "published")
    .order("sort_order", { ascending: true });
  return data?.length ? data : fallbackPrograms;
}

export async function getAlbums(): Promise<GalleryAlbum[]> {
  const supabase = await createClient();
  if (!supabase) return fallbackAlbums;
  const { data } = await supabase
    .from("gallery_albums")
    .select("*")
    .eq("status", "published")
    .order("sort_order", { ascending: true });
  return data?.length ? data : fallbackAlbums;
}

export async function getImages(albumId?: string): Promise<GalleryImage[]> {
  const supabase = await createClient();
  if (!supabase) return albumId ? fallbackImages.filter((i) => i.album_id === albumId) : fallbackImages;
  let q = supabase.from("gallery_images").select("*").order("sort_order", { ascending: true });
  if (albumId) q = q.eq("album_id", albumId);
  const { data } = await q;
  return data?.length ? data : fallbackImages;
}

export async function getEvents(): Promise<EventItem[]> {
  const supabase = await createClient();
  if (!supabase) return fallbackEvents;
  const { data } = await supabase
    .from("events")
    .select("*")
    .eq("status", "published")
    .order("starts_at", { ascending: false });
  return data?.length ? data : fallbackEvents;
}

export async function getEventsByType(eventType: EventType): Promise<EventItem[]> {
  const supabase = await createClient();
  if (!supabase) return fallbackEvents.filter((e) => e.event_type === eventType);
  const { data } = await supabase
    .from("events")
    .select("*")
    .eq("status", "published")
    .eq("event_type", eventType)
    .order("starts_at", { ascending: false });
  return data?.length ? data : fallbackEvents.filter((e) => e.event_type === eventType);
}

export async function getEventBySlug(slug: string): Promise<EventItem | null> {
  const supabase = await createClient();
  if (!supabase) return fallbackEvents.find((e) => e.slug === slug) ?? null;
  const { data } = await supabase.from("events").select("*").eq("slug", slug).eq("status", "published").maybeSingle();
  return data ?? fallbackEvents.find((e) => e.slug === slug) ?? null;
}

export async function getNews(): Promise<NewsArticle[]> {
  const supabase = await createClient();
  if (!supabase) return fallbackNews;
  const { data } = await supabase
    .from("news_articles")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false });
  return data?.length ? data : fallbackNews;
}

export async function getNewsBySlug(slug: string): Promise<NewsArticle | null> {
  const supabase = await createClient();
  if (!supabase) return fallbackNews.find((n) => n.slug === slug) ?? null;
  const { data } = await supabase.from("news_articles").select("*").eq("slug", slug).eq("status", "published").maybeSingle();
  return data ?? fallbackNews.find((n) => n.slug === slug) ?? null;
}

export async function getNewsletters(search?: string): Promise<Newsletter[]> {
  const supabase = await createClient();
  if (!supabase) {
    return filterNewsletters(fallbackNewsletters, search);
  }
  let q = supabase
    .from("newsletters")
    .select("*")
    .eq("status", "published")
    .order("published_at", { ascending: false });
  if (search) q = q.textSearch("search_tsv", search, { type: "websearch" });
  const { data } = await q;
  return data?.length ? data : filterNewsletters(fallbackNewsletters, search);
}

export async function getNewsletterBySlug(slug: string): Promise<Newsletter | null> {
  const supabase = await createClient();
  if (!supabase) return fallbackNewsletters.find((n) => n.slug === slug) ?? null;
  const { data } = await supabase.from("newsletters").select("*").eq("slug", slug).eq("status", "published").maybeSingle();
  return data ?? fallbackNewsletters.find((n) => n.slug === slug) ?? null;
}

export async function getVolunteerOpportunities(): Promise<VolunteerOpportunity[]> {
  const supabase = await createClient();
  if (!supabase) return fallbackVolunteer;
  const { data } = await supabase
    .from("volunteer_opportunities")
    .select("*")
    .eq("status", "published")
    .order("sort_order", { ascending: true });
  return data?.length ? data : fallbackVolunteer;
}

function filterNewsletters(items: Newsletter[], search?: string) {
  if (!search) return items;
  const q = search.toLowerCase();
  return items.filter(
    (n) =>
      n.title.toLowerCase().includes(q) ||
      (n.summary ?? "").toLowerCase().includes(q) ||
      (n.body ?? "").toLowerCase().includes(q),
  );
}
