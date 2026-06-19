import type { Database } from "./supabase/database.types";
import type { EventType as _EventType } from "./supabase/database.types";

type Tables = Database["public"]["Tables"];

export type Program = Tables["programs"]["Row"];
export type GalleryAlbum = Tables["gallery_albums"]["Row"];
export type GalleryImage = Tables["gallery_images"]["Row"];
export type EventItem = Tables["events"]["Row"];
export type EventType = _EventType;
export type NewsArticle = Tables["news_articles"]["Row"];
export type Newsletter = Tables["newsletters"]["Row"];
export type VolunteerOpportunity = Tables["volunteer_opportunities"]["Row"];
export type ContactMessage = Tables["contact_messages"]["Row"];
export type Profile = Tables["profiles"]["Row"];

/** Strongly-typed shapes for the JSON in site_settings.value, keyed by `key`. */
export interface HeroSettings {
  badge: string;
  title: string;
  subtitle: string;
  primary_cta_label: string;
  primary_cta_href: string;
  secondary_cta_label: string;
  secondary_cta_href: string;
  images: string[];
}
export interface MissionSettings {
  statement: string;
  help_heading: string;
  help_body: string;
}
export interface AboutSettings {
  description: string;
  vision: string;
  mission: string;
  values: { title: string; body: string }[];
}
export interface ContactSettings {
  org_name: string;
  address: string;
  email: string;
  email_secondary: string;
  phone: string;
  phone_secondary: string;
}
export interface SocialSettings {
  facebook: string;
  twitter: string;
  instagram: string;
  linkedin: string;
  youtube: string;
}
export interface LeadershipSettings {
  patron: string;
  directors: string[];
}

export interface SiteSettings {
  hero: HeroSettings;
  mission: MissionSettings;
  about: AboutSettings;
  contact: ContactSettings;
  social: SocialSettings;
  leadership: LeadershipSettings;
}
