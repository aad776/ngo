/**
 * Renders trusted HTML produced by the admin rich-text editor (TipTap) or the
 * seeded content. Content originates only from authenticated staff, but we
 * still scope it under .prose-shehjaar and keep it server-rendered.
 */
export function RichText({ html, className = "" }: { html: string | null | undefined; className?: string }) {
  if (!html) return null;
  return <div className={`prose-shehjaar ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}
