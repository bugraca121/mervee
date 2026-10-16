import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { letterData } from './data/letterData';
import { useAudioPlayer } from './hooks/useAudioPlayer';
import { SplashScreen } from './components/SplashScreen';
import { LetterView } from './components/LetterView';
import { FloatingAudioPlayer } from './components/FloatingAudioPlayer';

export default function App() {
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [isSecondPartOpen, setIsSecondPartOpen] = useState(false);

  const {
    isPlaying,
    currentTime,
    duration,
    volume,
    isMuted,
    startWithFadeIn,
    switchTrack,
    togglePlay,
    skip,
    seek,
    changeVolume,
    toggleMute,
  } = useAudioPlayer({
    musicUrl: letterData.musicUrl,
    targetVolume: letterData.music?.targetVolume ?? 0.75,
    fadeInSeconds: letterData.music?.fadeInSeconds ?? 2.8,
  });

  // Giriş ekranındaki butona tıklandığında:
  // 1) İlk şarkıyı yumuşak fade-in ile başlatır
  // 2) Ekranı mektup sayfasına açar
  const handleOpenLetter = () => {
    startWithFadeIn();
    setIsLetterOpen(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Mektubun en altındaki "biraz fazla mı klişe oldu diyosun?" tuşuna tıklandığında:
  // 1) İkinci bölümü (2 video, 5 fotoğraf ve Atatürk köşesi) açar
  // 2) Arka planda belirlenen ikinci müziği (secondPart.musicUrl) çalmaya başlatır
  const handleActivateSecondPart = () => {
    setIsSecondPartOpen(true);
    const secondUrl = letterData.secondPart?.musicUrl || letterData.musicUrl;
    const fallbackUrl =
      letterData.secondPart?.fallbackMusicUrl || letterData.musicUrl;
    const secondVol = letterData.secondPart?.music?.targetVolume ?? 0.8;
    switchTrack(secondUrl, fallbackUrl, secondVol);
  };

  const activeMusicMeta =
    isSecondPartOpen && letterData.secondPart?.music
      ? letterData.secondPart.music
      : letterData.music;

  return (
    <div className="min-h-screen bg-[#0B0A09] text-[#EAE3DA] selection:bg-[#D48472]/30 selection:text-[#F5EFE8]">
      <AnimatePresence mode="wait">
        {!isLetterOpen ? (
          <SplashScreen
            key="splash"
            intro={letterData.intro}
            date={letterData.date}
            onOpen={handleOpenLetter}
          />
        ) : (
          <div key="letter-experience" className="relative">
            {/* Ana Editoryal Mektup, Fotoğraf Akışı & İkinci Sürpriz Bölüm */}
            <LetterView
              data={letterData}
              isSecondPartOpen={isSecondPartOpen}
              onActivateSecondPart={handleActivateSecondPart}
            />

            {/* Sağ Alt / Alt Sabit (Floating) Koyu Glassmorphism MP3 Çalar */}
            <FloatingAudioPlayer
              music={activeMusicMeta}
              isPlaying={isPlaying}
              currentTime={currentTime}
              duration={duration}
              volume={volume}
              isMuted={isMuted}
              onTogglePlay={togglePlay}
              onSkip={skip}
              onSeek={seek}
              onChangeVolume={changeVolume}
              onToggleMute={toggleMute}
            />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
