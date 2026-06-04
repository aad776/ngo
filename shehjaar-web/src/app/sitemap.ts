import type { MetadataRoute } from "next";
import { env } from "@/lib/env";
import { getNews, getNewsletters, getEvents } from "@/lib/data";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = env.siteUrl.replace(/\/$/, "");
  const staticRoutes = ["", "/about", "/programs", "/impact", "/gallery", "/events", "/news", "/newsletter", "/volunteer", "/contact", "/donate"];

  const [news, newsletters, events] = await Promise.all([getNews(), getNewsletters(), getEvents()]);

  return [
    ...staticRoutes.map((r) => ({ url: `${base}${r}`, lastModified: new Date() })),
    ...news.map((n) => ({ url: `${base}/news/${n.slug}`, lastModified: new Date(n.updated_at) })),
    ...newsletters.map((n) => ({ url: `${base}/newsletter/${n.slug}`, lastModified: new Date(n.updated_at) })),
    ...events.map((e) => ({ url: `${base}/events/${e.slug}`, lastModified: new Date(e.updated_at) })),
  ];
}
