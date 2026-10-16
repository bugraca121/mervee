import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Maximize2, X } from 'lucide-react';

export function PhotoCard({ photo, index = 0 }) {
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [imgSrc, setImgSrc] = useState(photo?.url);

  if (!photo || !photo.url) return null;

  const subtleAlignClass =
    index % 2 === 0 ? 'sm:mr-auto sm:ml-0' : 'sm:ml-auto sm:mr-0';

  const handleImageError = () => {
    if (photo.fallbackUrl && imgSrc !== photo.fallbackUrl) {
      setImgSrc(photo.fallbackUrl);
    }
  };

  return (
    <>
      <motion.figure
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-40px' }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className={`my-8 sm:my-16 w-full max-w-[38rem] ${subtleAlignClass}`}
      >
        {/* Koyu Tema Modern Çerçeveli, Hafif Yuvarlatılmış Köşeli ve Gölgeli Fotoğraf Kartı */}
        <div
          onClick={() => setIsLightboxOpen(true)}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') setIsLightboxOpen(true);
          }}
          className="group cursor-pointer rounded-2xl border border-[#2C2622] bg-[#161311] p-3 sm:p-5 shadow-2xl transition-all duration-500 hover:border-[#D48472]/45 hover:shadow-[0_20px_60px_-15px_rgba(212,132,114,0.14)]"
        >
          {/* Görsel Konteyneri: Telefonda dikey/yatay fotoğrafları kırpmadan tam gösterir, PC'de 16/11 editoryal çerçeveyi korur */}
          <div className="photo-shimmer relative overflow-hidden rounded-xl bg-[#0F0D0B] sm:aspect-[16/11]">
            <img
              src={imgSrc}
              onError={handleImageError}
              alt={photo.alt || photo.caption || 'Anı fotoğrafımız'}
              loading="lazy"
              className="h-auto max-h-[68dvh] w-full object-contain sm:h-full sm:max-h-none sm:object-cover transition-all duration-700 ease-out group-hover:scale-[1.035] group-hover:brightness-[1.05]"
            />

            {/* Hover sırasında sağ üstte beliren minimal büyütme ikonu */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0A09]/50 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <div className="pointer-events-none absolute right-2.5 top-2.5 sm:right-3 sm:top-3 flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-full bg-[#161311]/85 text-[#F5EFE8] border border-[#2E2823] opacity-75 sm:opacity-0 backdrop-blur-md transition-all duration-300 group-hover:opacity-100">
              <Maximize2 className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
            </div>
          </div>

          {/* Fotoğraf Altı El Yazısı Notu ve Tarih Etiketi */}
          <figcaption className="mt-3.5 sm:mt-5 flex flex-col gap-1 sm:gap-1.5 px-1 sm:px-2">
            {photo.date && (
              <div className="flex items-center gap-1.5 font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#9E9488]">
                <Calendar className="h-3 w-3 shrink-0 text-[#D48472]" />
                <span className="break-words">{photo.date}</span>
              </div>
            )}

            {photo.caption && (
              <p className="font-handwriting text-[1.4rem] sm:text-[1.65rem] leading-snug text-[#EAE3DA] break-words">
                “{photo.caption}”
              </p>
            )}
          </figcaption>
        </div>
      </motion.figure>

      {/* Tam Ekran Minimal Fotoğraf İnceleme (Lightbox) */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsLightboxOpen(false)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#070605]/92 p-3 sm:p-8 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[92dvh] w-full max-w-3xl overflow-hidden rounded-2xl border border-[#2E2823] bg-[#161311] p-2.5 sm:p-5 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Kapat"
                className="absolute right-3.5 top-3.5 sm:right-5 sm:top-5 z-10 flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-[#161311]/90 border border-[#2E2823] text-[#F5EFE8] shadow-md transition-colors hover:bg-[#D48472] hover:text-[#0B0A09]"
              >
                <X className="h-4 w-4" />
              </button>

              <img
                src={imgSrc}
                onError={handleImageError}
                alt={photo.alt || photo.caption || 'Anı fotoğrafımız'}
                className="max-h-[70dvh] sm:max-h-[72vh] w-full rounded-xl object-contain bg-[#0B0A09]"
              />

              <div className="mt-3 sm:mt-4 text-center px-2">
                {photo.date && (
                  <p className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#9E9488]">
                    {photo.date}
                  </p>
                )}
                {photo.caption && (
                  <p className="mt-1 font-handwriting text-xl sm:text-3xl text-[#F5EFE8] break-words">
                    “{photo.caption}”
                  </p>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
