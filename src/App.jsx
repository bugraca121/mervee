import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pause, Play, Repeat, RotateCcw, Volume1, Volume2, VolumeX } from 'lucide-react';

const RAIN_COUNT = 82;
const DUST_COUNT = 26;
const HALO_POINTS = 72;

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function createRainDrop(width, height, initial = false) {
  const speed = 0.65 + Math.random() * 1.15;
  return {
    x: Math.random() * (width + 120) - 60,
    y: initial ? Math.random() * height : -80 - Math.random() * 160,
    length: 28 + Math.random() * 48,
    speed,
    drift: -0.14 - Math.random() * 0.16,
    width: Math.random() < 0.72 ? 0.6 : 0.95,
    alpha: 0.025 + Math.random() * 0.068,
  };
}

function createDustMote(width, height) {
  return {
    x: Math.random() * width,
    y: Math.random() * height,
    radius: 0.6 + Math.random() * 1.1,
    vx: (Math.random() - 0.5) * 0.14,
    vy: -0.04 - Math.random() * 0.12,
    phase: Math.random() * Math.PI * 2,
    alpha: 0.04 + Math.random() * 0.09,
  };
}

export default function App() {
  const audioRef = useRef(null);
  const canvasRef = useRef(null);
  const playButtonRef = useRef(null);
  const progressRailRef = useRef(null);
  const volumeRailRef = useRef(null);

  const audioCtxRef = useRef(null);
  const analyserRef = useRef(null);
  const freqDataRef = useRef(null);
  const webAudioFailedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoop, setIsLoop] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.85);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const isPlayingRef = useRef(false);
  const isSeekingRef = useRef(false);
  const isAdjustingVolumeRef = useRef(false);
  const lastNonZeroVolumeRef = useRef(0.85);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  const ensureAudioGraph = useCallback(async () => {
    const audioEl = audioRef.current;
    if (!audioEl || webAudioFailedRef.current) return;

    try {
      if (!audioCtxRef.current) {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) {
          webAudioFailedRef.current = true;
          return;
        }
        const ctx = new AudioContextClass();
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.88;

        const source = ctx.createMediaElementSource(audioEl);
        source.connect(analyser);
        analyser.connect(ctx.destination);

        audioCtxRef.current = ctx;
        analyserRef.current = analyser;
        freqDataRef.current = new Uint8Array(analyser.frequencyBinCount);
      }

      if (audioCtxRef.current.state === 'suspended') {
        await audioCtxRef.current.resume();
      }
    } catch {
      webAudioFailedRef.current = true;
    }
  }, []);

  useEffect(() => {
    const audioEl = audioRef.current;
    if (!audioEl) return;
    audioEl.volume = isMuted ? 0 : volume;
    audioEl.muted = isMuted;
  }, [volume, isMuted]);

  useEffect(() => {
    const audioEl = audioRef.current;
    if (!audioEl) return;

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    const handleEnded = () => {
      if (!audioEl.loop) {
        setIsPlaying(false);
      }
    };
    const handleLoadedMetadata = () => {
      if (Number.isFinite(audioEl.duration)) {
        setDuration(audioEl.duration);
      }
    };
    const handleTimeUpdate = () => {
      if (!isSeekingRef.current) {
        setCurrentTime(audioEl.currentTime || 0);
      }
      if (Number.isFinite(audioEl.duration) && audioEl.duration > 0) {
        setDuration(audioEl.duration);
      }
    };

    audioEl.addEventListener('play', handlePlay);
    audioEl.addEventListener('pause', handlePause);
    audioEl.addEventListener('ended', handleEnded);
    audioEl.addEventListener('loadedmetadata', handleLoadedMetadata);
    audioEl.addEventListener('durationchange', handleLoadedMetadata);
    audioEl.addEventListener('timeupdate', handleTimeUpdate);

    // Attempt quiet autoplay; stay gracefully paused if browser blocks unmuted autoplay.
    audioEl.play().catch(() => {
      setIsPlaying(false);
    });

    return () => {
      audioEl.removeEventListener('play', handlePlay);
      audioEl.removeEventListener('pause', handlePause);
      audioEl.removeEventListener('ended', handleEnded);
      audioEl.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audioEl.removeEventListener('durationchange', handleLoadedMetadata);
      audioEl.removeEventListener('timeupdate', handleTimeUpdate);
    };
  }, []);

  const togglePlay = useCallback(async () => {
    const audioEl = audioRef.current;
    if (!audioEl) return;

    await ensureAudioGraph();

    if (audioEl.paused) {
      try {
        await audioEl.play();
      } catch {
        setIsPlaying(false);
      }
    } else {
      audioEl.pause();
    }
  }, [ensureAudioGraph]);

  const handleRestart = useCallback(async () => {
    const audioEl = audioRef.current;
    if (!audioEl) return;
    await ensureAudioGraph();
    audioEl.currentTime = 0;
    setCurrentTime(0);
    if (audioEl.paused) {
      try {
        await audioEl.play();
      } catch {
        // Ignore blocked autoplay
      }
    }
  }, [ensureAudioGraph]);

  const toggleMute = useCallback(() => {
    setIsMuted((prev) => {
      if (prev && volume === 0) {
        const restored = lastNonZeroVolumeRef.current || 0.85;
        setVolume(restored);
      }
      return !prev;
    });
  }, [volume]);

  const toggleLoop = useCallback(() => {
    setIsLoop((prev) => !prev);
  }, []);

  const seekByClientX = useCallback((clientX) => {
    const rail = progressRailRef.current;
    const audioEl = audioRef.current;
    if (!rail || !audioEl) return;
    const total = Number.isFinite(audioEl.duration) && audioEl.duration > 0 ? audioEl.duration : duration;
    if (!total) return;

    const rect = rail.getBoundingClientRect();
    const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
    const nextTime = ratio * total;
    audioEl.currentTime = nextTime;
    setCurrentTime(nextTime);
  }, [duration]);

  const updateVolumeByClientX = useCallback((clientX) => {
    const rail = volumeRailRef.current;
    if (!rail) return;
    const rect = rail.getBoundingClientRect();
    const ratio = clamp((clientX - rect.left) / rect.width, 0, 1);
    if (ratio > 0.01) {
      lastNonZeroVolumeRef.current = ratio;
      setIsMuted(false);
    } else {
      setIsMuted(true);
    }
    setVolume(ratio);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      const audioEl = audioRef.current;
      if (!audioEl) return;

      if (e.code === 'Space') {
        e.preventDefault();
        togglePlay();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        const next = Math.max(0, (audioEl.currentTime || 0) - 5);
        audioEl.currentTime = next;
        setCurrentTime(next);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        const total = Number.isFinite(audioEl.duration) ? audioEl.duration : duration;
        const next = Math.min(total || 0, (audioEl.currentTime || 0) + 5);
        audioEl.currentTime = next;
        setCurrentTime(next);
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        toggleMute();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [duration, toggleMute, togglePlay]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const rain = Array.from({ length: RAIN_COUNT }, () => createRainDrop(width, height, true));
    const dust = Array.from({ length: DUST_COUNT }, () => createDustMote(width, height));
    const smoothedHalo = new Float32Array(HALO_POINTS);
    const ripples = [];

    let smoothedBass = 0;
    let smoothedMid = 0;
    let prevBass = 0;
    let lastRippleAt = 0;
    let animId = 0;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const getCenter = () => {
      const btn = playButtonRef.current;
      if (btn) {
        const rect = btn.getBoundingClientRect();
        if (rect.width > 0 && rect.height > 0) {
          return {
            cx: rect.left + rect.width / 2,
            cy: rect.top + rect.height / 2,
          };
        }
      }
      return { cx: width / 2, cy: height / 2 - 48 };
    };

    const draw = (now) => {
      const t = now * 0.001;
      const playing = isPlayingRef.current;

      // Sample audio energy or fall back to gentle breathing when paused / unavailable
      let targetBass = 0;
      let targetMid = 0;
      const analyser = analyserRef.current;
      const freqData = freqDataRef.current;

      if (playing && analyser && freqData && audioCtxRef.current?.state === 'running') {
        analyser.getByteFrequencyData(freqData);
        let bassSum = 0;
        for (let i = 0; i < 10; i++) bassSum += freqData[i];
        targetBass = bassSum / (10 * 255);

        let midSum = 0;
        for (let i = 10; i < 42; i++) midSum += freqData[i];
        targetMid = midSum / (32 * 255);
      } else if (playing) {
        targetBass = 0.22 + Math.sin(t * 1.35) * 0.09 + Math.sin(t * 2.1) * 0.05;
        targetMid = 0.16 + Math.cos(t * 1.1) * 0.07;
      }

      smoothedBass += (targetBass - smoothedBass) * 0.065;
      smoothedMid += (targetMid - smoothedMid) * 0.055;

      // Trigger subtle water-drop ripple on soft swells while playing
      if (
        playing &&
        smoothedBass - prevBass > 0.012 &&
        smoothedBass > 0.24 &&
        now - lastRippleAt > 1400
      ) {
        ripples.push({
          radius: 56,
          alpha: 0.14 + smoothedBass * 0.08,
          speed: 0.42 + smoothedBass * 0.25,
        });
        lastRippleAt = now;
      }
      prevBass = smoothedBass;

      // 1. Deep obsidian void + cold midnight vignette
      ctx.fillStyle = '#040406';
      ctx.fillRect(0, 0, width, height);

      const { cx, cy } = getCenter();
      const breath = 0.5 + 0.5 * Math.sin(t * 0.65);

      const outerVignette = ctx.createRadialGradient(
        cx,
        cy,
        24,
        cx,
        cy,
        Math.max(width, height) * 0.72
      );
      const mistOpacity = playing
        ? 0.065 + smoothedBass * 0.065 + breath * 0.015
        : 0.032 + breath * 0.016;
      outerVignette.addColorStop(0, `rgba(116, 134, 158, ${mistOpacity})`);
      outerVignette.addColorStop(0.38, `rgba(22, 28, 38, ${mistOpacity * 0.55})`);
      outerVignette.addColorStop(1, 'rgba(4, 4, 6, 0)');
      ctx.fillStyle = outerVignette;
      ctx.fillRect(0, 0, width, height);

      // 2. Ghostly falling rain streaks
      ctx.lineCap = 'round';
      for (let i = 0; i < rain.length; i++) {
        const drop = rain[i];
        const speedBoost = playing ? 1 + smoothedBass * 0.22 : 0.85;
        drop.x += drop.drift * speedBoost;
        drop.y += drop.speed * speedBoost;

        if (drop.y - drop.length > height + 40 || drop.x < -100) {
          rain[i] = createRainDrop(width, height, false);
          continue;
        }

        const grad = ctx.createLinearGradient(
          drop.x,
          drop.y,
          drop.x - drop.drift * drop.length * 0.5,
          drop.y - drop.length
        );
        grad.addColorStop(0, `rgba(190, 206, 228, ${drop.alpha})`);
        grad.addColorStop(1, 'rgba(190, 206, 228, 0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = drop.width;
        ctx.beginPath();
        ctx.moveTo(drop.x, drop.y);
        ctx.lineTo(drop.x - drop.drift * drop.length * 0.5, drop.y - drop.length);
        ctx.stroke();
      }

      // 3. Faint drifting ash / dust motes
      for (let i = 0; i < dust.length; i++) {
        const mote = dust[i];
        mote.x += mote.vx + Math.sin(t * 0.4 + mote.phase) * 0.06;
        mote.y += mote.vy;

        if (mote.y < -10) {
          mote.y = height + 10;
          mote.x = Math.random() * width;
        }
        if (mote.x < -10) mote.x = width + 10;
        if (mote.x > width + 10) mote.x = -10;

        const twinkle = 0.55 + 0.45 * Math.sin(t * 0.9 + mote.phase);
        ctx.fillStyle = `rgba(203, 213, 225, ${mote.alpha * twinkle})`;
        ctx.beginPath();
        ctx.arc(mote.x, mote.y, mote.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // 4. Expanding concentric water-drop ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const ripple = ripples[i];
        ripple.radius += ripple.speed;
        ripple.alpha *= 0.986;

        if (ripple.alpha < 0.004 || ripple.radius > Math.min(width, height) * 0.48) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.strokeStyle = `rgba(186, 202, 224, ${ripple.alpha})`;
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        ctx.arc(cx, cy, ripple.radius, 0, Math.PI * 2);
        ctx.stroke();
      }

      // 5. Quiet concentric hairline orbits around the core
      const baseRadius = 62 + breath * 2.5 + smoothedBass * 7;
      ctx.strokeStyle = `rgba(203, 213, 225, ${playing ? 0.09 + smoothedBass * 0.07 : 0.055 + breath * 0.025})`;
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius + 24, 0, Math.PI * 2);
      ctx.stroke();

      ctx.strokeStyle = `rgba(148, 163, 184, ${playing ? 0.05 + smoothedMid * 0.06 : 0.028})`;
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.arc(cx, cy, baseRadius + 52, 0, Math.PI * 2);
      ctx.stroke();

      // 6. Slow, fluid radial frequency halo behind the Play/Pause button
      ctx.beginPath();
      for (let i = 0; i < HALO_POINTS; i++) {
        const angle = (i / HALO_POINTS) * Math.PI * 2 - Math.PI / 2;
        let targetVal = 0;

        if (playing && analyser && freqData && audioCtxRef.current?.state === 'running') {
          const binIndex = Math.floor((i / HALO_POINTS) * 44);
          const mirrorBin = binIndex < 22 ? binIndex : 43 - binIndex;
          targetVal = (freqData[mirrorBin] / 255) * 24;
        } else if (playing) {
          targetVal =
            (Math.sin(angle * 3 + t * 1.4) * 0.5 +
              Math.cos(angle * 2 - t * 0.9) * 0.5 +
              1) *
            (5 + smoothedBass * 10);
        } else {
          targetVal = Math.sin(angle * 2 + t * 0.55) * 1.6 + breath * 1.8;
        }

        smoothedHalo[i] += (targetVal - smoothedHalo[i]) * 0.075;
        const r = baseRadius + smoothedHalo[i];
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;

        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.closePath();
      ctx.strokeStyle = `rgba(216, 226, 238, ${playing ? 0.19 + smoothedBass * 0.16 : 0.08 + breath * 0.03})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      animId = requestAnimationFrame(draw);
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  const progress = duration > 0 ? clamp(currentTime / duration, 0, 1) : 0;
  const effectiveVolume = isMuted ? 0 : volume;

  const VolumeIcon =
    effectiveVolume === 0 ? VolumeX : effectiveVolume < 0.5 ? Volume1 : Volume2;

  return (
    <main className="relative h-screen w-screen overflow-hidden bg-[#040406]">
      <canvas
        ref={canvasRef}
        className="pointer-events-none fixed inset-0 h-full w-full"
        aria-hidden="true"
      />

      <div className="film-grain" aria-hidden="true" />

      <div
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_center,transparent_45%,rgba(2,2,4,0.88)_100%)]"
        aria-hidden="true"
      />

      <audio
        ref={audioRef}
        src={`${import.meta.env.BASE_URL}audio/track.mp3`}
        preload="auto"
        loop={isLoop}
      />

      <div className="relative z-10 flex h-full w-full flex-col items-center justify-center px-6">
        <div className="relative flex flex-col items-center">
          {/* Centerpiece ambient soft glow */}
          <div
            className={`animate-slow-breath pointer-events-none absolute -top-10 h-44 w-44 rounded-full blur-3xl transition-opacity duration-1000 ${
              isPlaying ? 'bg-slate-400/[0.08] opacity-100' : 'bg-slate-500/[0.04] opacity-70'
            }`}
            aria-hidden="true"
          />

          {/* Main Play / Pause Circle */}
          <button
            ref={playButtonRef}
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? 'Duraklat' : 'Oynat'}
            aria-pressed={isPlaying}
            className="group relative flex h-[84px] w-[84px] items-center justify-center rounded-full border border-white/[0.11] bg-[#08090d]/75 text-slate-200 shadow-[0_0_50px_rgba(0,0,0,0.9)] backdrop-blur-md transition-all duration-500 hover:border-white/25 hover:bg-[#0d1017]/85 hover:shadow-[0_0_44px_rgba(185,202,226,0.14)] focus:outline-none focus-visible:ring-1 focus-visible:ring-slate-300/40 active:scale-[0.97]"
          >
            <span
              className="pointer-events-none absolute inset-[5px] rounded-full border border-white/[0.04] transition-colors duration-500 group-hover:border-white/[0.09]"
              aria-hidden="true"
            />
            {isPlaying ? (
              <Pause
                size={24}
                strokeWidth={1.5}
                className="text-slate-200/90 transition-transform duration-300 group-hover:scale-105"
              />
            ) : (
              <Play
                size={24}
                strokeWidth={1.5}
                className="translate-x-[2px] text-slate-200/90 transition-transform duration-300 group-hover:scale-105"
              />
            )}
          </button>

          {/* Minimal Hairline Progress Rail */}
          <div
            ref={progressRailRef}
            role="slider"
            tabIndex={0}
            aria-label="Şarkı konumu"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration || 100)}
            aria-valuenow={Math.round(currentTime)}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              isSeekingRef.current = true;
              seekByClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!isSeekingRef.current) return;
              seekByClientX(e.clientX);
            }}
            onPointerUp={(e) => {
              if (!isSeekingRef.current) return;
              isSeekingRef.current = false;
              if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                e.currentTarget.releasePointerCapture(e.pointerId);
              }
            }}
            onPointerCancel={() => {
              isSeekingRef.current = false;
            }}
            className="group mt-14 flex h-7 w-64 cursor-pointer touch-none items-center sm:w-80"
          >
            <div className="relative h-[2px] w-full rounded-full bg-white/[0.08] transition-colors duration-300 group-hover:bg-white/[0.14]">
              <div
                className="absolute inset-y-0 left-0 rounded-full bg-gradient-to-r from-slate-400/20 via-slate-300/50 to-slate-100/80"
                style={{ width: `${progress * 100}%` }}
              />
              <div
                className="absolute top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-200/85 opacity-80 shadow-[0_0_10px_rgba(226,232,240,0.6)] transition-transform duration-200 group-hover:scale-125 group-hover:opacity-100"
                style={{ left: `${progress * 100}%` }}
              />
            </div>
          </div>

          {/* Restrained Icon-Only Secondary Controls */}
          <div className="mt-6 flex items-center justify-center gap-6 opacity-35 transition-opacity duration-500 hover:opacity-85 focus-within:opacity-85">
            <button
              type="button"
              onClick={handleRestart}
              aria-label="Başa sar"
              className="flex h-7 w-7 items-center justify-center rounded-full text-slate-300 transition-colors duration-300 hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-slate-300/40"
            >
              <RotateCcw size={14} strokeWidth={1.4} />
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted || effectiveVolume === 0 ? 'Sesi aç' : 'Sesi kapat'}
                aria-pressed={isMuted || effectiveVolume === 0}
                className="flex h-7 w-7 items-center justify-center rounded-full text-slate-300 transition-colors duration-300 hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-slate-300/40"
              >
                <VolumeIcon size={15} strokeWidth={1.4} />
              </button>

              <div
                ref={volumeRailRef}
                role="slider"
                tabIndex={0}
                aria-label="Ses düzeyi"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(effectiveVolume * 100)}
                onPointerDown={(e) => {
                  e.currentTarget.setPointerCapture(e.pointerId);
                  isAdjustingVolumeRef.current = true;
                  updateVolumeByClientX(e.clientX);
                }}
                onPointerMove={(e) => {
                  if (!isAdjustingVolumeRef.current) return;
                  updateVolumeByClientX(e.clientX);
                }}
                onPointerUp={(e) => {
                  if (!isAdjustingVolumeRef.current) return;
                  isAdjustingVolumeRef.current = false;
                  if (e.currentTarget.hasPointerCapture(e.pointerId)) {
                    e.currentTarget.releasePointerCapture(e.pointerId);
                  }
                }}
                onPointerCancel={() => {
                  isAdjustingVolumeRef.current = false;
                }}
                className="group/vol flex h-7 w-20 cursor-pointer touch-none items-center"
              >
                <div className="relative h-[1.5px] w-full rounded-full bg-white/[0.12]">
                  <div
                    className="absolute inset-y-0 left-0 rounded-full bg-slate-200/65"
                    style={{ width: `${effectiveVolume * 100}%` }}
                  />
                  <div
                    className="absolute top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-slate-200/85 opacity-0 transition-opacity duration-200 group-hover/vol:opacity-100"
                    style={{ left: `${effectiveVolume * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={toggleLoop}
              aria-label="Tekrarla"
              aria-pressed={isLoop}
              className="relative flex h-7 w-7 items-center justify-center rounded-full text-slate-300 transition-colors duration-300 hover:text-white focus:outline-none focus-visible:ring-1 focus-visible:ring-slate-300/40"
            >
              <Repeat
                size={14}
                strokeWidth={1.4}
                className={isLoop ? 'text-slate-100' : 'text-slate-400/70'}
              />
              {isLoop && (
                <span
                  className="absolute -bottom-0.5 h-[3px] w-[3px] rounded-full bg-slate-200/80 shadow-[0_0_6px_rgba(226,232,240,0.75)]"
                  aria-hidden="true"
                />
              )}
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
