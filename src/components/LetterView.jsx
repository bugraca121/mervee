import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  MapPin,
  Calendar,
  Sparkles,
  Music2,
  ChevronDown,
  Film,
  Camera,
} from 'lucide-react';
import { PhotoCard } from './PhotoCard';
import { VideoCard } from './VideoCard';

export function LetterView({
  data,
  isSecondPartOpen,
  onActivateSecondPart,
}) {
  const [heartClicks, setHeartClicks] = useState(0);
  const [floatingHearts, setFloatingHearts] = useState([]);
  const secondSectionRef = useRef(null);

  const paragraphs = data?.paragraphs || [];
  const photos = data?.photos || [];
  const closing = data?.closing || {};
  const secondPart = data?.secondPart || {};
  const secondVideos = secondPart?.videos || [];
  const secondPhotos = secondPart?.photos || [];
  const ataturkCorner = secondPart?.ataturkCorner || {
    badge: 'SONSUZ MİNNET VE SAYGIYLA',
    name: 'Mustafa Kemal Atatürk',
    imageUrl: '/photos/ataturk.jpg',
    quote: 'geleceğimi, yani seni bana veren adam',
    years: '1881 — 193∞',
  };

  // Kalp ikonuna tıklandığında zarif uçuşan kalp partikülleri üretir
  const handleHeartClick = () => {
    setHeartClicks((prev) => prev + 1);
    const id = Date.now() + Math.random();
    const offsetX = Math.floor(Math.random() * 60) - 30;
    setFloatingHearts((prev) => [...prev.slice(-6), { id, offsetX }]);
    setTimeout(() => {
      setFloatingHearts((prev) => prev.filter((item) => item.id !== id));
    }, 1600);
  };

  // "biraz fazla mı klişe oldu diyosun?" altındaki tuşa tıklandığında:
  // 1) İkinci bölüm müziğini başlatır ve ikinci bölümü açar
  // 2) Sayfayı yumuşakça yeni açılan 2 video + 5 fotoğraf + Atatürk köşesine kaydırır
  const handleSecondPartButtonClick = () => {
    if (onActivateSecondPart) {
      onActivateSecondPart();
    }
    setTimeout(() => {
      secondSectionRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 180);
  };

  const extraPhotos = photos.slice(paragraphs.length);

  return (
    <motion.main
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      className="relative min-h-screen w-full bg-[#0B0A09] text-[#EAE3DA] editorial-grain pb-32 sm:pb-44 pt-7 sm:pt-16 px-3.5 sm:px-8"
    >
      {/* Koyu Tema Arka Plan Yumuşak Sıcak Ambiyans Işıkları */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      >
        <div className="absolute -top-28 left-1/2 -translate-x-1/2 h-[22rem] sm:h-[28rem] w-[24rem] sm:w-[42rem] rounded-full bg-[#D48472]/10 blur-3xl" />
        <div className="absolute bottom-20 left-4 sm:left-10 h-56 sm:h-72 w-56 sm:w-72 rounded-full bg-[#8B5A4E]/10 blur-3xl" />
      </div>

      {/* Ana Editoryal Dergi Konteyneri */}
      <article className="relative z-10 mx-auto max-w-3xl">
        {/* 1. ÜST DERGİ / EDİTORYAL BAŞLIK ALANI (MASTHEAD) */}
        <header className="text-center mb-8 sm:mb-16 px-1 sm:px-0">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.7 }}
            className="flex flex-wrap items-center justify-center gap-x-2.5 sm:gap-x-4 gap-y-1.5 sm:gap-y-2 border-y border-[#26211D] py-2.5 sm:py-3 px-2 text-[9.5px] sm:text-xs font-sans uppercase tracking-[0.14em] sm:tracking-[0.22em] text-[#9E9488]"
          >
            <span>{data?.edition || 'ÖZEL SAYI'}</span>
            <span className="text-[#4A413A]">•</span>
            <span className="inline-flex items-center gap-1 sm:gap-1.5">
              <Calendar className="h-3 w-3 shrink-0 text-[#D48472]" />
              {data?.date}
            </span>
            {data?.location && (
              <>
                <span className="text-[#4A413A]">•</span>
                <span className="inline-flex items-center gap-1 sm:gap-1.5">
                  <MapPin className="h-3 w-3 shrink-0 text-[#D48472]" />
                  {data.location}
                </span>
              </>
            )}
          </motion.div>

          {/* Ana Serif Başlık */}
          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="mt-7 sm:mt-12 font-serif text-[2.15rem] sm:text-6xl font-normal leading-[1.15] sm:leading-[1.12] tracking-tight text-[#F5EFE8] break-words"
          >
            {data?.title}
          </motion.h1>

          {/* Alt Başlık */}
          {data?.subtitle && (
            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.85 }}
              className="mx-auto mt-3.5 sm:mt-5 max-w-xl font-serif text-base sm:text-xl italic leading-relaxed text-[#B5ABA0] px-1 sm:px-0"
            >
              {data.subtitle}
            </motion.p>
          )}

          {/* Zarif Süsleme Ayracı */}
          <motion.div
            initial={{ opacity: 0, scaleX: 0.6 }}
            animate={{ opacity: 1, scaleX: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="mt-6 sm:mt-9 flex items-center justify-center gap-3 text-[#D48472]"
          >
            <span className="h-[1px] w-12 sm:w-14 bg-[#2E2823]" />
            <Sparkles className="h-3.5 w-3.5" />
            <span className="h-[1px] w-12 sm:w-14 bg-[#2E2823]" />
          </motion.div>
        </header>

        {/* 2. MEKTUP GÖVDESİ VE FOTOĞRAF AKIŞI */}
        <section className="rounded-2xl sm:rounded-3xl border border-[#28221E] bg-[#141210]/90 px-4 py-7 sm:px-14 sm:py-16 shadow-2xl">
          {/* Hitap */}
          {data?.greeting && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mb-5 sm:mb-7 font-handwriting text-2xl sm:text-4xl text-[#D48472]"
            >
              {data.greeting}
            </motion.p>
          )}

          {/* Paragraflar ve Aralarına Serpiştirilmiş Fotoğraflar */}
          <div className="space-y-6 sm:space-y-8">
            {paragraphs.map((paragraph, index) => {
              const photoAfterParagraph = photos[index];
              const showPullQuote = index === 1 && data?.pullQuote?.text;

              return (
                <React.Fragment key={index}>
                  <motion.p
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.75, ease: 'easeOut' }}
                    className={`font-body text-[0.98rem] sm:text-[1.15rem] leading-[1.85] sm:leading-[1.95] text-[#DFD7CC] tracking-[0.005em] break-words ${
                      index === 0 ? 'editorial-dropcap' : ''
                    }`}
                  >
                    {paragraph}
                  </motion.p>

                  {/* Editoryal Ara Alıntı */}
                  {showPullQuote && (
                    <motion.blockquote
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-40px' }}
                      transition={{ duration: 0.8 }}
                      className="my-7 sm:my-12 border-y border-[#2E2823] bg-[#1A1714] py-5 px-4 sm:py-7 sm:px-8 text-center rounded-xl"
                    >
                      <p className="font-serif text-lg sm:text-2xl italic leading-relaxed text-[#F5EFE8]">
                        {data.pullQuote.text}
                      </p>
                      {data.pullQuote.note && (
                        <footer className="mt-2.5 sm:mt-3 font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#9E9488]">
                          — {data.pullQuote.note}
                        </footer>
                      )}
                    </motion.blockquote>
                  )}

                  {/* Paragraf Arası Fotoğraf Kartı */}
                  {photoAfterParagraph && (
                    <PhotoCard photo={photoAfterParagraph} index={index} />
                  )}
                </React.Fragment>
              );
            })}

            {extraPhotos.map((photo, idx) => (
              <PhotoCard
                key={`extra-${idx}`}
                photo={photo}
                index={paragraphs.length + idx}
              />
            ))}
          </div>

          {/* 3. KAPANIŞ, İMZA & KALP ANİMASYONU */}
          <motion.footer
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.85 }}
            className="mt-10 sm:mt-16 border-t border-[#2C2622] pt-8 sm:pt-12"
          >
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 sm:gap-8 text-center sm:text-left">
              <div className="max-w-md mx-auto sm:mx-0">
                {closing.gratitudeTitle && (
                  <h2 className="font-serif text-xl sm:text-3xl font-medium text-[#F5EFE8]">
                    {closing.gratitudeTitle}
                  </h2>
                )}
                {closing.compliment && (
                  <p className="mt-1.5 sm:mt-2 font-body text-sm sm:text-base italic leading-relaxed text-[#B5ABA0]">
                    {closing.compliment}
                  </p>
                )}
              </div>

              <div className="sm:text-right">
                <p className="font-sans text-[11px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#9E9488]">
                  {closing.signOff || 'Sonsuz sevgimle,'}
                </p>
                <p className="mt-1 font-handwriting text-3xl sm:text-4xl text-[#D48472]">
                  {closing.signature || 'Sana çok aşığım..'}
                </p>
              </div>
            </div>

            {/* Ortak Tarih Rozeti ve Etkileşimli Kalp İkonu Animasyonu */}
            <div className="mt-9 sm:mt-12 flex flex-col items-center justify-center text-center">
              <div className="relative flex items-center justify-center">
                <AnimatePresence>
                  {floatingHearts.map((item) => (
                    <motion.span
                      key={item.id}
                      initial={{ opacity: 0.95, y: 0, x: 0, scale: 0.8 }}
                      animate={{
                        opacity: 0,
                        y: -65,
                        x: item.offsetX,
                        scale: 1.25,
                      }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.4, ease: 'easeOut' }}
                      className="pointer-events-none absolute text-[#D48472]"
                    >
                      <Heart className="h-4 w-4 fill-current" />
                    </motion.span>
                  ))}
                </AnimatePresence>

                <motion.button
                  type="button"
                  onClick={handleHeartClick}
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                  aria-label="Sevgi gönder"
                  className="group relative flex h-13 w-13 sm:h-14 sm:w-14 p-3.5 sm:p-0 items-center justify-center rounded-full border border-[#2E2823] bg-[#1C1815] text-[#D48472] shadow-lg transition-colors hover:border-[#D48472]/60 hover:bg-[#26201C]"
                >
                  <motion.div
                    animate={{ scale: [1, 1.14, 1] }}
                    transition={{
                      duration: 2.2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <Heart className="h-6 w-6 fill-[#D48472] text-[#D48472]" />
                  </motion.div>
                </motion.button>
              </div>

              {(closing.sharedDateLabel || closing.sharedDate) && (
                <div className="mt-4">
                  {closing.sharedDateLabel && (
                    <p className="font-sans text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#9E9488]">
                      {closing.sharedDateLabel}
                    </p>
                  )}
                  {closing.sharedDate && (
                    <p className="mt-1 font-serif text-base sm:text-xl font-medium text-[#F5EFE8]">
                      {closing.sharedDate}
                    </p>
                  )}
                </div>
              )}

              {heartClicks > 0 && (
                <motion.p
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-2 font-handwriting text-xl text-[#D48472]"
                >
                  İyi ki hayatımdasın ♥
                </motion.p>
              )}

              {closing.postScript && (
                <p className="mt-6 sm:mt-8 max-w-md border-t border-dashed border-[#2C2622] pt-4 sm:pt-5 font-serif text-xs sm:text-sm italic text-[#9E9488]">
                  {closing.postScript}
                </p>
              )}
            </div>
          </motion.footer>
        </section>

        {/* 4. SİTENİN EN ALTINDAKİ TUŞ: "biraz fazla mı klişe oldu diyosun?" */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mt-10 sm:mt-20 flex flex-col items-center justify-center text-center rounded-2xl sm:rounded-3xl border border-[#2C2622] bg-gradient-to-b from-[#161311] to-[#110E0C] px-4 py-9 sm:px-6 sm:py-14 shadow-2xl"
        >
          <p className="font-handwriting text-[1.75rem] sm:text-4xl leading-snug text-[#F5EFE8] mb-2.5 sm:mb-3">
            {secondPart.promptText || 'biraz fazla mı klişe oldu diyosun?'}
          </p>
          <p className="font-sans text-xs sm:text-sm text-[#9E9488] max-w-md mb-6 sm:mb-7 px-2">
            Asıl müziğimize, videolarımıza ve en özel köşemize geçmek için aşağıdaki tuşa dokun.
          </p>

          <motion.button
            type="button"
            onClick={handleSecondPartButtonClick}
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center justify-center gap-2.5 sm:gap-3 rounded-full border border-[#D48472] bg-[#D48472] px-6 py-3.5 sm:px-8 sm:py-4 text-xs sm:text-sm font-sans font-semibold uppercase tracking-[0.15em] sm:tracking-[0.18em] text-[#0B0A09] shadow-[0_10px_30px_-5px_rgba(212,132,114,0.4)] transition-all duration-300 hover:bg-[#E59885] hover:border-[#E59885]"
          >
            <Music2 className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:rotate-12" />
            <span>
              {isSecondPartOpen
                ? 'Müziği Yeniden Başlat & Aşağı İn'
                : secondPart.buttonText || 'O Zaman Buraya Tıkla'}
            </span>
            <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-y-0.5" />
          </motion.button>
        </motion.section>

        {/* 5. TUŞA TIKLANINCA AÇILAN BÖLÜM: 2 VİDEO + 5 FOTOĞRAF + EN ALTTA ATATÜRK KÖŞESİ */}
        <AnimatePresence>
          {isSecondPartOpen && (
            <motion.div
              ref={secondSectionRef}
              key="second-secret-section"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="mt-12 sm:mt-24 space-y-12 sm:space-y-24 scroll-mt-6 sm:scroll-mt-10"
            >
              {/* Bölüm Başlığı */}
              <div className="text-center px-1">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#2E2823] bg-[#161311] px-3.5 py-1.5 font-sans text-[10px] sm:text-xs uppercase tracking-[0.16em] sm:tracking-[0.22em] text-[#D48472]">
                  <Sparkles className="h-3 w-3 shrink-0" />
                  <span>{secondPart.sectionBadge || 'FİLTRESİZ & GERÇEK BİZ'}</span>
                </span>
                <h2 className="mt-4 sm:mt-5 font-serif text-2xl sm:text-5xl font-normal leading-tight text-[#F5EFE8]">
                  {secondPart.sectionTitle || 'Klişeleri Boşver, Asıl Biz Buradayız'}
                </h2>
                {secondPart.sectionSubtitle && (
                  <p className="mx-auto mt-2.5 sm:mt-3 max-w-xl font-serif text-sm sm:text-lg italic text-[#B5ABA0]">
                    {secondPart.sectionSubtitle}
                  </p>
                )}
              </div>

              {/* 2 ADET VİDEO ALANI */}
              <section aria-label="Videolarımız" className="space-y-5 sm:space-y-8">
                <div className="flex items-center gap-2.5 sm:gap-3 border-b border-[#26211D] pb-2.5 sm:pb-3">
                  <Film className="h-4 w-4 shrink-0 text-[#D48472]" />
                  <h3 className="font-sans text-[11px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.24em] text-[#CFC6BA]">
                    Videolarımız ({secondVideos.length || 2} Video)
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                  {secondVideos.slice(0, 2).map((video, idx) => (
                    <VideoCard key={idx} video={video} index={idx} />
                  ))}
                </div>
              </section>

              {/* 5 ADET FOTOĞRAF ALANI */}
              <section aria-label="Fotoğraflarımız" className="space-y-4 sm:space-y-6">
                <div className="flex items-center gap-2.5 sm:gap-3 border-b border-[#26211D] pb-2.5 sm:pb-3">
                  <Camera className="h-4 w-4 shrink-0 text-[#D48472]" />
                  <h3 className="font-sans text-[11px] sm:text-xs uppercase tracking-[0.18em] sm:tracking-[0.24em] text-[#CFC6BA]">
                    En Sevdiğim Karelerimiz ({secondPhotos.length || 5} Fotoğraf)
                  </h3>
                </div>

                <div className="space-y-8 sm:space-y-12">
                  {secondPhotos.slice(0, 5).map((photo, idx) => (
                    <PhotoCard key={`second-photo-${idx}`} photo={photo} index={idx} />
                  ))}
                </div>
              </section>

              {/* EN ALTTA ATATÜRK KÖŞESİ */}
              <motion.section
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                aria-label="Atatürk Köşesi"
                className="relative overflow-hidden rounded-2xl sm:rounded-3xl border border-[#3A2E25] bg-gradient-to-br from-[#181411] via-[#120F0D] to-[#0D0B09] p-5 sm:p-12 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.85)]"
              >
                {/* Arka Plan Hafif Altın / Kırmızı Işıltı */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#D48472]/10 blur-3xl"
                />

                <div className="relative z-10 flex flex-col md:flex-row items-center gap-6 sm:gap-12">
                  {/* Sol / Üst: Mustafa Kemal Atatürk Portresi */}
                  <div className="w-40 sm:w-64 shrink-0">
                    <div className="overflow-hidden rounded-2xl border border-[#3E332A] bg-[#0B0A09] p-2 sm:p-2.5 shadow-2xl">
                      <img
                        src={ataturkCorner.imageUrl || '/photos/ataturk.jpg'}
                        alt="Mustafa Kemal Atatürk"
                        className="aspect-[3/4] w-full rounded-xl object-cover grayscale contrast-110 transition-all duration-700 hover:grayscale-0"
                      />
                    </div>
                  </div>

                  {/* Sağ (Atatürk'ün Yanı): Özel Söz ve Saygı Köşesi */}
                  <div className="flex-1 text-center md:text-left">
                    <span className="inline-block max-w-full rounded-2xl sm:rounded-full border border-[#3A2E25] bg-[#1F1A16] px-3 py-1.5 sm:px-3.5 sm:py-1 font-sans text-[9.5px] sm:text-[10px] leading-relaxed uppercase tracking-[0.13em] sm:tracking-[0.25em] text-[#D48472] break-words">
                      {ataturkCorner.badge || 'ATATÜRK KÖŞESİ • SONSUZ MİNNETLE'}
                    </span>

                    <blockquote className="mt-4 sm:mt-6">
                      <p className="font-serif text-2xl sm:text-4xl md:text-[2.65rem] font-normal italic leading-[1.3] sm:leading-[1.25] text-[#F5EFE8]">
                        “{ataturkCorner.quote || 'geleceğimi, yani seni bana veren adam'}”
                      </p>
                    </blockquote>

                    <div className="mt-5 sm:mt-6 h-[1px] w-20 sm:w-24 bg-[#3A2E25] mx-auto md:mx-0" />

                    <div className="mt-4 sm:mt-5 flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4 justify-center md:justify-start">
                      <p className="font-serif text-lg sm:text-2xl font-semibold tracking-wide text-[#EAE3DA]">
                        {ataturkCorner.name || 'Mustafa Kemal Atatürk'}
                      </p>
                      <span className="hidden sm:inline text-[#5C4E43]">•</span>
                      <p className="font-sans text-[11px] sm:text-xs tracking-[0.22em] sm:tracking-[0.25em] text-[#B5ABA0]">
                        {ataturkCorner.years || '1881 — 193∞'}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.section>
            </motion.div>
          )}
        </AnimatePresence>
      </article>
    </motion.main>
  );
}
