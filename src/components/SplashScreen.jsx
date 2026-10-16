import React from 'react';
import { motion } from 'framer-motion';
import { MailOpen, Sparkles, Volume2 } from 'lucide-react';

export function SplashScreen({ intro, date, onOpen }) {
  return (
    <motion.div
      key="splash-screen"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.04,
        filter: 'blur(8px)',
        transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-50 flex h-[100dvh] flex-col items-center justify-between bg-[#0B0A09] editorial-grain px-5 py-7 sm:p-12 select-none overflow-hidden text-[#EAE3DA]"
    >
      {/* Yumuşak Koyu Tema Arka Plan Işık Dokusu */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <div className="h-[22rem] w-[22rem] sm:h-[38rem] sm:w-[38rem] rounded-full bg-gradient-to-tr from-[#D48472]/15 via-[#8B5A4E]/10 to-transparent blur-3xl" />
      </div>

      {/* İnce Editoryal Kenar Çerçevesi */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-3 sm:inset-7 border border-[#26211D] rounded-2xl"
      />

      {/* Üst Editoryal Bilgi Satırı */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="relative z-10 flex items-center justify-center text-center px-3 text-[10px] sm:text-xs font-sans tracking-[0.18em] sm:tracking-[0.25em] uppercase text-[#9E9488]"
      >
        <span>{intro?.editionTag || 'ÖZEL SAYI • SADECE SENİN İÇİN'}</span>
      </motion.div>

      {/* Merkez Karşılama Bloğu */}
      <div className="relative z-10 my-auto flex max-w-xl flex-col items-center text-center px-2">
        {/* Zarif Mühür İkonu */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.35, duration: 0.8, ease: 'easeOut' }}
          className="mb-6 sm:mb-8 flex h-12 w-12 sm:h-14 sm:w-14 items-center justify-center rounded-full border border-[#2E2823] bg-[#161311] shadow-2xl text-[#D48472]"
        >
          <Sparkles className="h-4 w-4 sm:h-5 sm:w-5 stroke-[1.5]" />
        </motion.div>

        {/* Ana Karşılama Cümlesi */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-[1.85rem] sm:text-5xl md:text-[3.25rem] font-normal italic leading-[1.26] sm:leading-[1.22] tracking-tight text-[#F5EFE8] break-words"
        >
          “{intro?.message || 'Sana küçük bir teşekkür ve bir not...'}”
        </motion.h1>

        {/* İnce Ayraç Çizgisi */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: 64, opacity: 1 }}
          transition={{ delay: 0.85, duration: 0.8 }}
          className="my-5 sm:my-7 h-[1px] bg-[#362F29]"
        />

        {/* Yardımcı Not */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.0, duration: 0.8 }}
          className="mb-8 sm:mb-10 flex items-center justify-center gap-2 font-sans text-xs sm:text-sm font-light tracking-wide text-[#9E9488]"
        >
          <Volume2 className="h-3.5 w-3.5 shrink-0 text-[#D48472]" />
          <span>{intro?.subtext || 'Müziğin eşlik etmesi için sesi açabilirsin.'}</span>
        </motion.p>

        {/* "Mektubu Aç" / "Başla" Minimal Buton */}
        <motion.button
          type="button"
          onClick={onOpen}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.15, duration: 0.8 }}
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.98 }}
          className="group relative inline-flex items-center justify-center gap-3 sm:gap-3.5 overflow-hidden rounded-full border border-[#D48472]/60 bg-[#D48472] px-7 py-3.5 sm:px-8 sm:py-4 text-xs sm:text-sm font-sans font-medium uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#0B0A09] shadow-xl transition-all duration-300 hover:bg-[#E59885] hover:border-[#E59885]"
        >
          <MailOpen className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:-rotate-6" />
          <span>{intro?.buttonText || 'Mektubu Aç'}</span>
        </motion.button>
      </div>

      {/* Alt Tarih & Not */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        className="relative z-10 font-handwriting text-lg sm:text-xl text-[#9E9488]"
      >
        {date || 'Kalpten kalbe bir hatıra'}
      </motion.div>
    </motion.div>
  );
}
