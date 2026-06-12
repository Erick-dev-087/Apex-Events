import Image from "next/image";
import { galleryItems } from "@/lib/site-data";

export function GalleryMasonry() {
  return (
    <section id="gallery" className="scroll-mt-24 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-layout px-4 md:px-8 lg:px-margin-desktop">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <p className="font-label text-label-bold uppercase tracking-[0.18em] text-primary">
            Gallery
          </p>
          <h2 className="mt-3 font-headline text-4xl font-extrabold tracking-[-0.02em] text-on-surface md:text-headline-lg">
            Some of our magical times and meals.
          </h2>
          <p className="mt-4 font-body text-body-lg text-on-surface-variant">
            Places where we really showed why we are Apex: generous Kenyan dishes,
            warm gatherings, polished service, and tables people remember.
          </p>
        </div>
        <div className="columns-1 gap-6 md:columns-2 lg:columns-3">
          {galleryItems.map((item) => (
            <figure
              key={item.title}
              className={`group relative mb-6 break-inside-avoid overflow-hidden rounded-2xl border border-outline-variant bg-white ${item.height}`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <figcaption className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-black/80 via-black/20 to-transparent p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <span className="mb-3 w-fit rounded-full bg-vibrant-orange px-3 py-1 font-label text-xs font-bold uppercase text-white">
                  {item.category}
                </span>
                <h3 className="font-headline text-2xl font-bold text-white">{item.title}</h3>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
