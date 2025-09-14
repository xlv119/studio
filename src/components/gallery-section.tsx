import Image from "next/image";
import { galleryImages } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function GallerySection() {
  return (
    <section id="gallery" className="bg-secondary">
      <div className="container mx-auto text-center">
        <h2 className="text-3xl font-headline font-bold text-primary mb-4">Our Gallery</h2>
        <p className="max-w-2xl mx-auto text-muted-foreground mb-12">
          A glimpse into the moments and details that make Khalifa Cafe special.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => {
            const placeholder = PlaceHolderImages.find(p => p.id === image.id);
            if (!placeholder) return null;
            
            const colSpan = index === 0 || index === 3 ? "col-span-2" : "";
            const rowSpan = index === 1 || index === 4 ? "row-span-2" : "";

            return (
              <div key={image.id} className={`${colSpan} ${rowSpan} overflow-hidden rounded-lg shadow-lg group`}>
                <Image
                  src={placeholder.imageUrl}
                  alt={image.alt}
                  width={index === 0 || index === 3 ? 1000 : 500}
                  height={index === 1 || index === 4 ? 1400 : 700}
                  className="w-full h-full object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                  data-ai-hint={placeholder.imageHint}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
