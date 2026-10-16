import { useState, useEffect, useRef, useCallback } from 'react';

/**
 * Modern & Minimal MP3 Çalar için özel Audio State Hook'u
 * - Tarayıcı autoplay engelini aşan yumuşak ses yükseltme (fade-in)
 * - İkinci bölüme geçildiğinde yeni şarkıya yumuşak geçiş (switchTrack)
 * - Şarkı bittiğinde otomatik döngü (loop)
 * - Play/Pause, +/- 10 sn sarma, hassas scrubber (seek) ve ses kontrolü
 */
export function useAudioPlayer({
  musicUrl,
  targetVolume = 0.75,
  fadeInSeconds = 2.8,
}) {
  const audioRef = useRef(null);
  const fadeIntervalRef = useRef(null);
  const previousVolumeRef = useRef(targetVolume);
  const fallbackUrlRef = useRef(musicUrl);

  // Fallback sentezleyici referansları (yalnızca hiçbir MP3 dosyası bulunamazsa devreye girer)
  const fallbackTimerRef = useRef(null);
  const audioCtxRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(targetVolume);
  const [isMuted, setIsMuted] = useState(false);
  const [isUsingFallback, setIsUsingFallback] = useState(false);

  const clearFadeTimer = useCallback(() => {
    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }
  }, []);

  // Yumuşak fade-in yardımcı fonksiyonu
  const runFadeIn = useCallback(
    (goalVolume = targetVolume, durationSec = fadeInSeconds) => {
      clearFadeTimer();
      const steps = 30;
      const stepDurationMs = (durationSec * 1000) / steps;
      let currentStep = 0;

      fadeIntervalRef.current = setInterval(() => {
        currentStep += 1;
        const progress = Math.min(1, currentStep / steps);
        const easedVolume = goalVolume * (1 - Math.pow(1 - progress, 2));
        if (audioRef.current && !audioRef.current.muted) {
          audioRef.current.volume = Math.min(1, Math.max(0, easedVolume));
        }
        setVolume(Number(easedVolume.toFixed(2)));

        if (currentStep >= steps) {
          clearFadeTimer();
        }
      }, stepDurationMs);
    },
    [clearFadeTimer, fadeInSeconds, targetVolume]
  );

  // HTML5 Audio nesnesini oluştur ve olay dinleyicilerini bağla
  useEffect(() => {
    const audio = new Audio();
    audio.src = musicUrl;
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = targetVolume;
    audioRef.current = audio;

    const handleLoadedMetadata = () => {
      if (audio.duration && Number.isFinite(audio.duration)) {
        setDuration(audio.duration);
        setIsUsingFallback(false);
      }
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    const handleEnded = () => {
      audio.currentTime = 0;
      audio.play().catch(() => {});
    };

    const handleError = () => {
      // Eğer yeni geçilen şarkı dosyası (örn. sarkimiz2.mp3) henüz klasöre eklenmemişse,
      // yedek MP3 dosyasına (sarkimiz.mp3) geri dön:
      const currentSrc = audio.getAttribute('src') || '';
      if (
        fallbackUrlRef.current &&
        currentSrc !== fallbackUrlRef.current
      ) {
        audio.src = fallbackUrlRef.current;
        audio.load();
        audio.play().catch(() => {
          setIsUsingFallback(true);
          setDuration(180);
        });
        return;
      }

      setIsUsingFallback(true);
      setDuration(180);
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('durationchange', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      clearFadeTimer();
      if (fallbackTimerRef.current) clearInterval(fallbackTimerRef.current);
      audio.pause();
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('durationchange', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
    };
  }, [musicUrl, targetVolume, clearFadeTimer]);

  // Yedek mod için yumuşak akustik nota üreteci
  const playFallbackChord = useCallback(
    (vol) => {
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!audioCtxRef.current) {
          audioCtxRef.current = new AudioCtx();
        }
        const ctx = audioCtxRef.current;
        if (ctx.state === 'suspended') ctx.resume();

        const chords = [
          [261.63, 329.63, 392.0, 493.88],
          [220.0, 261.63, 329.63, 392.0],
          [174.61, 220.0, 261.63, 349.23],
          [196.0, 246.94, 293.66, 392.0],
        ];
        const chord = chords[Math.floor(Date.now() / 3200) % chords.length];
        const now = ctx.currentTime;

        chord.forEach((freq, idx) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          osc.frequency.setValueAtTime(freq, now + idx * 0.12);

          const effectiveVol = Math.max(0.001, (isMuted ? 0 : vol) * 0.045);
          gain.gain.setValueAtTime(0.0001, now + idx * 0.12);
          gain.gain.exponentialRampToValueAtTime(effectiveVol, now + idx * 0.12 + 0.4);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.12 + 2.9);

          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now + idx * 0.12);
          osc.stop(now + idx * 0.12 + 3.0);
        });
      } catch {
        // Sessiz devam et
      }
    },
    [isMuted]
  );

  useEffect(() => {
    if (!isUsingFallback) return;
    if (isPlaying) {
      playFallbackChord(volume);
      fallbackTimerRef.current = setInterval(() => {
        setCurrentTime((prev) => (prev + 1 >= 180 ? 0 : prev + 1));
      }, 1000);
    } else if (fallbackTimerRef.current) {
      clearInterval(fallbackTimerRef.current);
    }
    return () => {
      if (fallbackTimerRef.current) clearInterval(fallbackTimerRef.current);
    };
  }, [isUsingFallback, isPlaying, volume, playFallbackChord]);

  /**
   * Giriş ekranındaki butona tıklandığında müziği fade-in ile başlatır.
   */
  const startWithFadeIn = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    clearFadeTimer();

    if (!isUsingFallback) {
      try {
        audio.volume = 0.02;
        audio.muted = false;
        setIsMuted(false);
        await audio.play();
        setIsPlaying(true);
        runFadeIn(targetVolume, fadeInSeconds);
      } catch {
        setIsUsingFallback(true);
        setDuration(180);
        setIsPlaying(true);
      }
    } else {
      setIsPlaying(true);
    }
  }, [clearFadeTimer, fadeInSeconds, isUsingFallback, runFadeIn, targetVolume]);

  /**
   * "Biraz fazla mı klişe oldu diyosun?" tuşuna basıldığında
   * belirlenen yeni müziğe (örn. /audio/sarkimiz2.mp3) geçiş yapar ve çalmaya başlar.
   */
  const switchTrack = useCallback(
    async (newUrl, fallbackUrl = musicUrl, newTargetVolume = 0.8) => {
      const audio = audioRef.current;
      if (!audio || !newUrl) return;

      clearFadeTimer();
      fallbackUrlRef.current = fallbackUrl || musicUrl;

      try {
        audio.pause();
        audio.src = newUrl;
        audio.currentTime = 0;
        setCurrentTime(0);
        audio.volume = 0.04;
        audio.muted = false;
        setIsMuted(false);
        setIsUsingFallback(false);

        await audio.play();
        setIsPlaying(true);
        runFadeIn(newTargetVolume, 2.0);
      } catch {
        // Eğer sarkimiz2.mp3 henüz eklenmemişse ana şarkıyı (sarkimiz.mp3) çalmaya devam et
        if (fallbackUrl && newUrl !== fallbackUrl) {
          try {
            audio.src = fallbackUrl;
            audio.currentTime = 0;
            audio.volume = newTargetVolume;
            await audio.play();
            setIsPlaying(true);
          } catch {
            setIsUsingFallback(true);
            setIsPlaying(true);
          }
        }
      }
    },
    [clearFadeTimer, musicUrl, runFadeIn]
  );

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isUsingFallback) {
      setIsPlaying((prev) => !prev);
      return;
    }

    if (audio.paused) {
      audio.play().catch(() => {
        setIsUsingFallback(true);
        setIsPlaying(true);
      });
    } else {
      clearFadeTimer();
      audio.pause();
    }
  }, [isUsingFallback, clearFadeTimer]);

  const skip = useCallback(
    (deltaSeconds) => {
      const audio = audioRef.current;
      const maxDur = duration || 180;

      if (isUsingFallback || !audio) {
        setCurrentTime((prev) => Math.min(maxDur, Math.max(0, prev + deltaSeconds)));
        return;
      }

      const nextTime = Math.min(
        audio.duration || maxDur,
        Math.max(0, audio.currentTime + deltaSeconds)
      );
      audio.currentTime = nextTime;
      setCurrentTime(nextTime);
    },
    [duration, isUsingFallback]
  );

  const seek = useCallback(
    (newTime) => {
      const numericTime = Number(newTime);
      if (!Number.isFinite(numericTime)) return;

      const audio = audioRef.current;
      if (isUsingFallback || !audio) {
        setCurrentTime(numericTime);
        return;
      }

      audio.currentTime = numericTime;
      setCurrentTime(numericTime);
    },
    [isUsingFallback]
  );

  const changeVolume = useCallback(
    (newVolume) => {
      const clamped = Math.min(1, Math.max(0, Number(newVolume)));
      clearFadeTimer();
      setVolume(clamped);

      if (clamped > 0) {
        previousVolumeRef.current = clamped;
        setIsMuted(false);
      } else {
        setIsMuted(true);
      }

      if (audioRef.current) {
        audioRef.current.muted = clamped === 0;
        audioRef.current.volume = clamped;
      }
    },
    [clearFadeTimer]
  );

  const toggleMute = useCallback(() => {
    clearFadeTimer();
    const audio = audioRef.current;

    if (isMuted) {
      const restored = previousVolumeRef.current > 0.05 ? previousVolumeRef.current : 0.65;
      setIsMuted(false);
      setVolume(restored);
      if (audio) {
        audio.muted = false;
        audio.volume = restored;
      }
    } else {
      if (volume > 0) previousVolumeRef.current = volume;
      setIsMuted(true);
      setVolume(0);
      if (audio) {
        audio.muted = true;
      }
    }
  }, [clearFadeTimer, isMuted, volume]);

  return {
    isPlaying,
    currentTime,
    duration,
    volume: isMuted ? 0 : volume,
    isMuted,
    startWithFadeIn,
    switchTrack,
    togglePlay,
    skip,
    seek,
    changeVolume,
    toggleMute,
  };
}
