import { useEffect, useState } from 'react';
import { Expand, X } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingDetails';

interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  figureNumber: string;
  imageClass: string;
}

const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'portrait-1',
    src: WEDDING_DETAILS.photos.hero.src,
    alt: WEDDING_DETAILS.photos.hero.alt,
    caption: WEDDING_DETAILS.photos.hero.caption,
    figureNumber: 'Fig. 01',
    imageClass: 'object-cover object-[50%_20%] group-hover:scale-[1.03]',
  },
  {
    id: 'portrait-2',
    src: WEDDING_DETAILS.photos.secondary.src,
    alt: WEDDING_DETAILS.photos.secondary.alt,
    caption: WEDDING_DETAILS.photos.secondary.caption,
    figureNumber: 'Fig. 02',
    imageClass: 'object-cover object-[50%_26%] scale-[1.06] group-hover:scale-[1.09]',
  },
  {
    id: 'portrait-3',
    src: WEDDING_DETAILS.photos.third.src,
    alt: WEDDING_DETAILS.photos.third.alt,
    caption: WEDDING_DETAILS.photos.third.caption,
    figureNumber: 'Fig. 03',
    imageClass: 'object-cover object-[50%_26%] scale-[1.06] group-hover:scale-[1.09]',
  },
];

export function GallerySection() {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);
  const [failedIds, setFailedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedPhoto) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedPhoto(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedPhoto]);

  return (
    <section
      id="galeri"
      className="border-b border-[#E5DDD0] bg-[#F5F1E9]/65 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#7A5029]">
              Galeri Momen
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#1D1B18]">
              Potret Kebersamaan
            </h2>
          </div>
          <p className="text-sm text-[#575148]">
            Ketuk foto untuk memperbesar tampilan potret.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {GALLERY_ITEMS.map((photo) => {
            const hasFailed = Boolean(failedIds[photo.id]);

            return (
              <figure key={photo.id} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(photo)}
                  className="group relative aspect-[3/4] w-full overflow-hidden rounded-lg border border-[#DDD4C6] bg-[#EFE9DE] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E34]"
                  aria-label={`Perbesar ${photo.caption}`}
                >
                  {!hasFailed ? (
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedIds((prev) => ({ ...prev, [photo.id]: true }))
                      }
                      className={`h-full w-full transition-transform duration-300 ease-out ${photo.imageClass}`}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#F2EDE3] to-[#E6DEC8]">
                      <span className="font-serif text-3xl italic text-[#8B5E34]">
                        M &amp; T
                      </span>
                      <span className="mt-2 text-xs text-[#5E574E]">{photo.caption}</span>
                    </div>
                  )}

                  <span className="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#1B2430]/85 text-[#FAF8F4] opacity-90 transition-opacity group-hover:opacity-100">
                    <Expand className="h-4 w-4" aria-hidden="true" />
                  </span>
                </button>
                <figcaption className="mt-3 flex items-center justify-between text-xs text-[#6B655C]">
                  <span className="font-serif italic text-sm text-[#3F3A33]">
                    {photo.caption}
                  </span>
                  <span className="tabular-nums">{photo.figureNumber}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.caption}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141210]/85 p-4 sm:p-8"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="relative max-h-[90vh] max-w-2xl overflow-hidden rounded-lg border border-[#453F37] bg-[#1D1B18]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Tutup tampilan foto"
              className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#141210]/80 text-[#FAF8F4] hover:bg-[#141210] focus-visible:outline-2 focus-visible:outline-white"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <img
              src={selectedPhoto.src}
              alt={selectedPhoto.alt}
              referrerPolicy="no-referrer"
              className="max-h-[78vh] w-auto object-contain mx-auto"
            />
            <div className="flex items-center justify-between border-t border-[#322E29] px-5 py-3 text-xs text-[#D5CDC0]">
              <span className="font-serif italic text-sm">{selectedPhoto.caption}</span>
              <span className="tabular-nums">{selectedPhoto.figureNumber}</span>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
