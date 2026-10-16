import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Play,
  Pause,
  RotateCcw,
  RotateCw,
  Volume2,
  Volume1,
  VolumeX,
  ChevronDown,
  ChevronUp,
  Music,
} from 'lucide-react';

function formatTime(seconds) {
  if (!seconds || !Number.isFinite(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export function FloatingAudioPlayer({
  music,
  isPlaying,
  currentTime,
  duration,
  volume,
  isMuted,
  onTogglePlay,
  onSkip,
  onSeek,
  onChangeVolume,
  onToggleMute,
}) {
  // PC'de açık başlar, telefonda (<640px) ekranı kapatmaması için zarif kompakt modda başlar
  const [isMinimized, setIsMinimized] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [music?.coverUrl]);

  const safeDuration = duration > 0 ? duration : 180;
  const progressPercent = Math.min(100, Math.max(0, (currentTime / safeDuration) * 100));

  const VolumeIcon = isMuted || volume === 0 ? VolumeX : volume < 0.5 ? Volume1 : Volume2;

  return (
    <motion.aside
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: 0.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      aria-label="Müzik Çalar"
      className="fixed bottom-3 left-3 right-3 sm:left-auto sm:right-6 sm:bottom-6 z-40 sm:w-[23.5rem]"
    >
      <div className="relative rounded-2xl border border-[#2C2622] bg-[#161311]/92 backdrop-blur-xl shadow-2xl transition-all duration-300 overflow-hidden">
        {/* Üst Satır: Albüm Kapağı, Şarkı Bilgisi, Minimal Dalga (Wave) Animasyonu & Küçültme */}
        <div className="flex items-center gap-3 sm:gap-3.5 p-2.5 sm:p-3.5">
          {/* Albüm Kapağı (Yuvarlatılmış Küçük Kare) */}
          <div className="relative h-10 w-10 sm:h-12 sm:w-12 shrink-0 overflow-hidden rounded-xl border border-[#2E2823] bg-[#1F1B18] shadow-sm">
            {!imageError && music?.coverUrl ? (
              <img
                src={music.coverUrl}
                alt={music?.title || 'Albüm Kapağı'}
                onError={() => setImageError(true)}
                className={`h-full w-full object-cover transition-transform duration-700 ${
                  isPlaying ? 'scale-105' : 'scale-100'
                }`}
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-[#D48472]">
                <Music className="h-4 w-4 sm:h-5 sm:w-5" />
              </div>
            )}
            {isPlaying && (
              <span className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-[#D48472]/40" />
            )}
          </div>

          {/* Şarkı Adı & Sanatçı Bilgisi */}
          <div
            onClick={() => setIsMinimized((prev) => !prev)}
            className="min-w-0 flex-1 cursor-pointer sm:cursor-default"
          >
            <div className="flex items-center gap-2">
              <p className="truncate font-serif text-sm sm:text-base font-semibold leading-tight text-[#F5EFE8]">
                {music?.title || 'Bizim Şarkımız'}
              </p>
            </div>
            <p className="mt-0.5 truncate font-sans text-[11px] sm:text-xs text-[#9E9488]">
              {music?.artist || 'Seninle Geçen Her An'}
            </p>
          </div>

          {/* Çalan Şarkının Ritmine Göre Dalgalanan Minimal Wave Animasyonu */}
          <div
            title={isPlaying ? 'Çalıyor' : 'Duraklatıldı'}
            className="flex h-7 items-end gap-[3px] px-1 sm:px-1.5 py-1"
          >
            {[0.45, 0.85, 0.6, 1.0, 0.55].map((peak, index) => (
              <motion.span
                key={index}
                animate={
                  isPlaying
                    ? {
                        height: [
                          '4px',
                          `${Math.round(peak * 16)}px`,
                          '6px',
                          `${Math.round(peak * 13)}px`,
                          '4px',
                        ],
                      }
                    : { height: '4px' }
                }
                transition={
                  isPlaying
                    ? {
                        duration: 1.1 + index * 0.14,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }
                    : { duration: 0.3 }
                }
                className="w-[2.5px] rounded-full bg-[#D48472]"
              />
            ))}
          </div>

          {/* Küçültülmüş Moddayken Hızlı Play/Pause Butonu (Özellikle Telefonda Tek Dokunuş İçin) */}
          {isMinimized && (
            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={isPlaying ? 'Duraklat' : 'Oynat'}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#D48472] text-[#0B0A09] shadow-sm transition-transform active:scale-95"
            >
              {isPlaying ? (
                <Pause className="h-3.5 w-3.5 fill-current" />
              ) : (
                <Play className="h-3.5 w-3.5 translate-x-[1px] fill-current" />
              )}
            </button>
          )}

          {/* Küçült / Genişlet Butonu */}
          <button
            type="button"
            onClick={() => setIsMinimized((prev) => !prev)}
            aria-label={isMinimized ? 'Oynatıcıyı genişlet' : 'Oynatıcıyı küçült'}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#9E9488] transition-colors hover:bg-[#241F1B] hover:text-[#F5EFE8]"
          >
            {isMinimized ? (
              <ChevronUp className="h-4 w-4" />
            ) : (
              <ChevronDown className="h-4 w-4" />
            )}
          </button>
        </div>

        {/* Küçültülmüş Modda Alt Kenarda İnce İlerleme Çizgisi */}
        {isMinimized && (
          <div className="h-[2px] w-full bg-[#241F1B]">
            <div
              className="h-full bg-[#D48472] transition-all duration-150"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        )}

        {/* Genişletilmiş Kontroller: Scrubber, Süre, -10s / Play / +10s ve Ses */}
        <AnimatePresence initial={false}>
          {!isMinimized && (
            <motion.div
              key="expanded-controls"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: 'easeInOut' }}
              className="px-3 sm:px-3.5 pb-3 sm:pb-3.5"
            >
              {/* İnce Scrubber (İlerleme Çubuğu) ve Süre Göstergesi */}
              <div className="mb-2.5">
                <div className="relative flex items-center">
                  <div className="pointer-events-none absolute inset-x-0 h-1 overflow-hidden rounded-full bg-[#2C2622]">
                    <div
                      className="h-full rounded-full bg-[#D48472] transition-all duration-150"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={safeDuration}
                    step={0.5}
                    value={Math.min(currentTime, safeDuration)}
                    onChange={(e) => onSeek(parseFloat(e.target.value))}
                    aria-label="Şarkı ilerleme çubuğu"
                    className="editorial-range relative z-10 w-full"
                  />
                </div>

                <div className="mt-1 flex items-center justify-between font-sans text-[10px] tracking-wider text-[#9E9488]">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(safeDuration)}</span>
                </div>
              </div>

              {/* Alt Kontrol Barı: -10sn | Play/Pause | +10sn & Minimal Volume */}
              <div className="flex items-center justify-between pt-0.5">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  {/* 10 Saniye Geri Sar */}
                  <button
                    type="button"
                    onClick={() => onSkip(-10)}
                    title="10 saniye geri sar"
                    aria-label="10 saniye geri sar"
                    className="group flex items-center gap-1 rounded-full px-2 py-1.5 text-xs font-sans text-[#CFC6BA] transition-colors hover:bg-[#241F1B] hover:text-[#F5EFE8]"
                  >
                    <RotateCcw className="h-3.5 w-3.5 transition-transform group-active:-rotate-45" />
                    <span className="text-[10px] font-medium">-10s</span>
                  </button>

                  {/* Play / Pause Ana Buton */}
                  <button
                    type="button"
                    onClick={onTogglePlay}
                    aria-label={isPlaying ? 'Duraklat' : 'Oynat'}
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-[#D48472] text-[#0B0A09] shadow-sm transition-all duration-200 hover:bg-[#E59885] active:scale-95"
                  >
                    {isPlaying ? (
                      <Pause className="h-4 w-4 fill-current" />
                    ) : (
                      <Play className="h-4 w-4 translate-x-[1px] fill-current" />
                    )}
                  </button>

                  {/* 10 Saniye İleri Sar */}
                  <button
                    type="button"
                    onClick={() => onSkip(10)}
                    title="10 saniye ileri sar"
                    aria-label="10 saniye ileri sar"
                    className="group flex items-center gap-1 rounded-full px-2 py-1.5 text-xs font-sans text-[#CFC6BA] transition-colors hover:bg-[#241F1B] hover:text-[#F5EFE8]"
                  >
                    <span className="text-[10px] font-medium">+10s</span>
                    <RotateCw className="h-3.5 w-3.5 transition-transform group-active:rotate-45" />
                  </button>
                </div>

                {/* Minimal Ses Seviyesi (Volume) Kontrolü */}
                <div className="flex items-center gap-1.5 sm:gap-2 pl-2">
                  <button
                    type="button"
                    onClick={onToggleMute}
                    aria-label={isMuted ? 'Sesi aç' : 'Sesi kapat'}
                    className="flex h-7 w-7 items-center justify-center rounded-full text-[#9E9488] transition-colors hover:bg-[#241F1B] hover:text-[#F5EFE8]"
                  >
                    <VolumeIcon className="h-3.5 w-3.5" />
                  </button>

                  <div className="relative flex w-16 sm:w-20 items-center">
                    <div className="pointer-events-none absolute inset-x-0 h-1 overflow-hidden rounded-full bg-[#2C2622]">
                      <div
                        className="h-full rounded-full bg-[#9E9488] transition-all duration-100"
                        style={{ width: `${Math.round(volume * 100)}%` }}
                      />
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={1}
                      step={0.02}
                      value={volume}
                      onChange={(e) => onChangeVolume(parseFloat(e.target.value))}
                      aria-label="Ses seviyesi"
                      className="editorial-range relative z-10 w-full"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.aside>
  );
}
