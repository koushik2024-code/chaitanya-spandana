import { galleryItems, siteData } from "@/lib/data";
import { GalleryClient } from "@/components/GalleryClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "Authentic field photographs, event posters, and press clippings from Chaitanya Spandana's official event reports.",
};

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-widest text-terracotta">
          Authentic Field Documentation
        </p>
        <h1 className="mt-3 font-serif text-5xl text-ink sm:text-6xl">
          Photo Gallery
        </h1>
        <p className="mt-5 text-base leading-relaxed text-ink-muted">
          {galleryItems.length} photographs, event posters, and press clippings
          extracted directly from Chaitanya Spandana’s official event reports.
        </p>
      </div>

      <GalleryClient items={galleryItems} domains={siteData.departments} />
    </div>
  );
}
