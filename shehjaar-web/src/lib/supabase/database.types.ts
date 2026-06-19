/**
 * Database types.
 *
 * This file is normally GENERATED from your live schema:
 *   npm run db:types        (requires `supabase link` first)
 *
 * The hand-written version below matches supabase/migrations and is good enough
 * for type-checking until you generate the real one. Row types are declared
 * standalone (no self-referential lookups) so Supabase's generics infer cleanly.
 */
export type ContentStatus = "draft" | "published" | "archived";
export type UserRole = "admin" | "editor" | "viewer";
export type VolunteerAppStatus = "new" | "reviewing" | "accepted" | "declined";
export type MessageStatus = "new" | "read" | "responded" | "spam";
export type EventType = "regular" | "featured";

// ---- Row shapes ------------------------------------------------------------
// NOTE: these MUST be `type` aliases, not `interface`. supabase-js's GenericTable
// requires `Row extends Record<string, unknown>`, and interfaces (being open to
// declaration merging) are not assignable to that index signature — which would
// silently collapse every table to `never`. Type aliases are assignable.
type ProfileRow = { id: string; full_name: string | null; avatar_url: string | null; role: UserRole; created_at: string; updated_at: string };
type SiteSettingRow = { key: string; value: Record<string, unknown>; updated_at: string };
type ProgramRow = { id: string; title: string; slug: string; summary: string | null; description: string | null; icon: string | null; cover_url: string | null; sort_order: number; status: ContentStatus; published_at: string | null; created_at: string; updated_at: string };
type GalleryAlbumRow = { id: string; title: string; slug: string; description: string | null; cover_url: string | null; sort_order: number; status: ContentStatus; created_at: string; updated_at: string };
type GalleryImageRow = { id: string; album_id: string | null; image_url: string; storage_path: string | null; caption: string | null; alt_text: string | null; sort_order: number; created_at: string };
type EventRow = { id: string; title: string; slug: string; summary: string | null; body: string | null; location: string | null; starts_at: string | null; ends_at: string | null; cover_url: string | null; event_type: EventType; status: ContentStatus; published_at: string | null; created_at: string; updated_at: string };
type NewsRow = { id: string; title: string; slug: string; excerpt: string | null; body: string | null; cover_url: string | null; author_id: string | null; status: ContentStatus; published_at: string | null; created_at: string; updated_at: string };
type NewsletterRow = { id: string; title: string; slug: string; issue_number: number | null; summary: string | null; body: string | null; pdf_url: string | null; pdf_path: string | null; cover_url: string | null; status: ContentStatus; published_at: string | null; created_at: string; updated_at: string };
type VolunteerOppRow = { id: string; title: string; slug: string; description: string | null; location: string | null; commitment: string | null; is_open: boolean; sort_order: number; status: ContentStatus; created_at: string; updated_at: string };
type VolunteerAppRow = { id: string; opportunity_id: string | null; full_name: string; email: string; phone: string | null; message: string | null; status: VolunteerAppStatus; created_at: string };
type ContactMessageRow = { id: string; name: string; email: string; subject: string | null; message: string; status: MessageStatus; created_at: string };
type SubscriberRow = { id: string; email: string; is_confirmed: boolean; created_at: string };

// Helper: a table definition where Insert allows omitting auto/optional columns.
type Table<Row, Required extends keyof Row> = {
  Row: Row;
  Insert: Partial<Row> & Pick<Row, Required>;
  Update: Partial<Row>;
  Relationships: [];
};

export interface Database {
  public: {
    Tables: {
      profiles: Table<ProfileRow, "id">;
      site_settings: Table<SiteSettingRow, "key" | "value">;
      programs: Table<ProgramRow, "title" | "slug">;
      gallery_albums: Table<GalleryAlbumRow, "title" | "slug">;
      gallery_images: Table<GalleryImageRow, "image_url">;
      events: Table<EventRow, "title" | "slug">;
      news_articles: Table<NewsRow, "title" | "slug">;
      newsletters: Table<NewsletterRow, "title" | "slug">;
      volunteer_opportunities: Table<VolunteerOppRow, "title" | "slug">;
      volunteer_applications: Table<VolunteerAppRow, "full_name" | "email">;
      contact_messages: Table<ContactMessageRow, "name" | "email" | "message">;
      subscribers: Table<SubscriberRow, "email">;
    };
    Views: Record<string, never>;
    Functions: {
      is_staff: { Args: Record<string, never>; Returns: boolean };
      is_admin: { Args: Record<string, never>; Returns: boolean };
    };
    Enums: {
      content_status: ContentStatus;
      event_type: EventType;
      user_role: UserRole;
      volunteer_app_status: VolunteerAppStatus;
      message_status: MessageStatus;
    };
    CompositeTypes: Record<string, never>;
  };
}
