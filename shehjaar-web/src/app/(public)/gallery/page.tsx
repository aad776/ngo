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
      <PageHeader
        eyebrow="Moments"
        title="Our Gallery"
        subtitle="Moments of joy, dignity and community from across our centres."
        accent="warm"
        breadcrumb={[{ label: "Gallery" }]}
      />
      <Section>
        {albums.map((album, i) => (
          <div key={album.id} className="mb-16 last:mb-0">
            <div className="mb-8 max-w-2xl">
              <h2 className="font-display text-2xl font-bold sm:text-3xl">{album.title}</h2>
              {album.description && <p className="mt-2 text-stone-600">{album.description}</p>}
            </div>
            <GalleryGrid images={albumImages[i]} />
          </div>
        ))}
      </Section>
    </>
  );
}
