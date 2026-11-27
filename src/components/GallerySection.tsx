import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { WEDDING_DATA } from '../data/weddingData';
import { SafeImage } from './SafeImage';

export const GallerySection: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const photos = WEDDING_DATA.gallery;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') setActiveIndex((i) => (i === null ? null : (i + 1) % photos.length));
      if (e.key === 'ArrowLeft') setActiveIndex((i) => (i === null ? null : (i - 1 + photos.length) % photos.length));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeIndex, photos.length]);

  return (
    <section
      id="galeri"
      className="bg-gradient-to-b from-[#2E0E13] via-[#4A1A20] to-[#3B1318] px-4 sm:px-7 py-12 text-center"
    >
      <motion.h2
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="font-script text-4xl sm:text-5xl text-[#FAF5EC]"
      >
        Our Gallery
      </motion.h2>

      {/* 2-Column Masonry Grid matching 00:34 - 00:36 */}
      <div className="mt-7 columns-2 gap-2.5 max-w-md mx-auto space-y-2.5">
        {photos.map((photo, index) => (
          <motion.button
            key={photo.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            initial={{ opacity: 0, scale: 0.88, y: 20 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.65, delay: index * 0.09, ease: [0.16, 1, 0.3, 1] }}
            className="block w-full break-inside-avoid overflow-hidden rounded-sm bg-[#2E0E13] border border-[#C4A97E]/30 cursor-pointer group focus-visible:outline-2 focus-visible:outline-[#E6CE9A]"
            aria-label={`Perbesar foto ${photo.caption}`}
          >
            <div className={`${photo.tall ? 'aspect-[3/4]' : 'aspect-square'} w-full overflow-hidden`}>
              <SafeImage
                src={photo.src}
                alt={photo.alt}
                className="w-full h-full object-cover object-center group-hover:scale-[1.04] transition-transform duration-500"
              />
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#1D080B]/92 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Penampil Galeri"
            onClick={() => setActiveIndex(null)}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Tutup foto"
              className="absolute top-4 right-4 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#FAF5EC]/85 hover:text-[#FAF5EC] cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex - 1 + photos.length) % photos.length);
              }}
              aria-label="Foto sebelumnya"
              className="absolute left-2 sm:left-6 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#FAF5EC]/85 hover:text-[#FAF5EC] cursor-pointer"
            >
              <ChevronLeft className="w-7 h-7" />
            </button>

            <div className="max-w-lg w-full" onClick={(e) => e.stopPropagation()}>
              <div className="max-h-[75vh] overflow-hidden rounded-lg border border-[#C4A97E]/40">
                <SafeImage
                  src={photos[activeIndex].src}
                  alt={photos[activeIndex].alt}
                  className="max-h-[75vh] w-auto object-contain mx-auto"
                />
              </div>
              <p className="mt-3 font-serif italic text-base text-[#E6CE9A]">
                {photos[activeIndex].caption}
              </p>
            </div>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setActiveIndex((activeIndex + 1) % photos.length);
              }}
              aria-label="Foto berikutnya"
              className="absolute right-2 sm:right-6 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#FAF5EC]/85 hover:text-[#FAF5EC] cursor-pointer"
            >
              <ChevronRight className="w-7 h-7" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
