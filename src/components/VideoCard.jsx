import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Film, Calendar, PlayCircle } from 'lucide-react';

export function VideoCard({ video, index = 0 }) {
  const [hasVideoError, setHasVideoError] = useState(false);

  if (!video) return null;

  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.75, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col rounded-2xl border border-[#2C2622] bg-[#161311] p-3 sm:p-5 shadow-2xl transition-all duration-500 hover:border-[#D48472]/45"
    >
      {/* Video Oynatıcı Çerçevesi: Telefonda hem dikey hem yatay videoları kırpmadan gösterir, PC'de aspect-video korur */}
      <div className="relative overflow-hidden rounded-xl bg-[#0B0A09] sm:aspect-video flex items-center justify-center border border-[#221D1A]">
        {!hasVideoError ? (
          <video
            src={video.url}
            poster={video.poster}
            controls
            playsInline
            preload="metadata"
            onError={() => setHasVideoError(true)}
            className="max-h-[68dvh] w-full object-contain sm:max-h-none sm:h-full sm:object-cover"
          >
            Tarayıcınız video etiketini desteklemiyor.
          </video>
        ) : (
          <div className="relative min-h-[13rem] h-full w-full flex flex-col items-center justify-center text-center p-5 sm:p-6 overflow-hidden">
            {video.poster && (
              <img
                src={video.poster}
                alt={video.caption || 'Video önizleme'}
                className="absolute inset-0 h-full w-full object-cover opacity-30 blur-[2px]"
              />
            )}
            <div className="relative z-10 flex flex-col items-center max-w-xs">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[#D48472]/50 bg-[#161311]/90 text-[#D48472] shadow-lg">
                <PlayCircle className="h-6 w-6" />
              </div>
              <p className="font-serif text-lg font-medium text-[#F5EFE8]">
                {video.date || `Video #${index + 1}`}
              </p>
              <p className="mt-1 font-sans text-[11px] leading-relaxed text-[#B5ABA0]">
                Videonu <code className="text-[#D48472]">{video.url}</code> yoluna eklediğinde burada oynatılacak.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Video Altı Tarih ve El Yazısı Açıklama */}
      <figcaption className="mt-3.5 sm:mt-4 flex flex-col gap-1 sm:gap-1.5 px-1">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] font-sans uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#9E9488]">
          <span className="inline-flex items-center gap-1.5">
            <Film className="h-3 w-3 shrink-0 text-[#D48472]" />
            <span>{video.date || `Video Anımız #${index + 1}`}</span>
          </span>
          <span className="inline-flex items-center gap-1 text-[#7A7267]">
            <Calendar className="h-3 w-3 shrink-0" />
            <span>Özel Kayıt</span>
          </span>
        </div>

        {video.caption && (
          <p className="font-handwriting text-[1.35rem] sm:text-[1.6rem] leading-snug text-[#EAE3DA] break-words">
            “{video.caption}”
          </p>
        )}
      </figcaption>
    </motion.figure>
  );
}
