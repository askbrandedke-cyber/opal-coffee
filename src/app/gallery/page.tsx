import type { Metadata } from "next";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Gallery: Food, Coffee & Moments",
  description: "Photos from Opal Coffee in Ngong Town: lattes, mojitos, breakfast, Kenyan classics, pizza and cakes, straight from the Opal kitchen. More photos of the restaurant, team and events coming soon.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Gallery"
        lines={["A closer look", <em key="o" className="opal-text">at Opal.</em>]}
        intro="Every image here is Opal's own: real plates from our kitchen. Tap any photo to see it full-screen, then swipe or use your arrow keys to browse."
      />
      <section aria-label="Photo gallery" className="bg-cream">
        <GalleryGrid />
      </section>
    </>
  );
}
