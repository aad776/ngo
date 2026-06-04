import type { Metadata } from "next";
import { getAlbums, getImages } from "@/lib/data";
import { PageHeader } from "@/components/layout/PageHeader";
import { Section } from "@/components/ui/Section";
import { GalleryGrid } from "@/components/GalleryGrid";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Moments from Shehjaar Homes senior centres across India.",
};

export default async function GalleryPage() {
  const albums = await getAlbums();
  // Fetch images per album so albums act as sections.
  const albumImages = await Promise.all(albums.map((a) => getImages(a.id)));

  return (
    <>
      <PageHeader title="Our Gallery" subtitle="Moments that inspire us." />
      <Section>
        {albums.map((album, i) => (
          <div key={album.id} className="mb-14 last:mb-0">
            <h2 className="mb-2 text-2xl font-semibold">{album.title}</h2>
            {album.description && <p className="mb-6 text-ink-600">{album.description}</p>}
            <GalleryGrid images={albumImages[i]} />
          </div>
        ))}
      </Section>
    </>
  );
}
