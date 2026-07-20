import Image from 'next/image';
import { galleryImages } from '@/data/site-content';

export default function Gallery() {
  return (
    <section
      id="galeria"
      className="scroll-mt-20 px-5 py-20 lg:px-8"
      aria-labelledby="gallery-heading"
    >
      <div className="mx-auto max-w-7xl">
        {/* Section heading */}
        <div className="text-center">
          <h2
            id="gallery-heading"
            className="font-heading text-3xl font-semibold text-ink-900 sm:text-4xl"
          >
            Nuestro Espacio
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-base text-neutral-500">
            Un lugar pensado para disfrutar, trabajar y compartir.
          </p>
        </div>

        {/* Gallery grid */}
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryImages.map((img, index) => (
            <div
              key={img.src}
              className={`group relative overflow-hidden rounded-lg bg-bone-200 ${
                index === 0 ? 'sm:col-span-2 sm:row-span-2' : ''
              }`}
            >
              <div className={`relative ${index === 0 ? 'aspect-square' : 'aspect-[4/3]'}`}>
                {/* TODO: reemplazar con fotos reales del cliente */}
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    unoptimized
                    sizes={
                      index === 0
                        ? '(max-width: 640px) 100vw, 66vw'
                        : '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw'
                    }
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
              </div>
              {/* Caption bar (always visible for readability) */}
              <div className="absolute left-0 right-0 bottom-0 p-3 bg-bone-100/85 text-ink-900">
                <p className="text-sm truncate">{img.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
