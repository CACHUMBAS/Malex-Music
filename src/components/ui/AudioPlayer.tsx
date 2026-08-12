"use client";

import {
  useState,
  useRef,
  useEffect,
  useCallback,
  useId,
} from "react";
import Image from "next/image";
import { Play, Pause, Volume2, VolumeX } from "lucide-react";
import { useMedia } from "@/components/media/MediaContext";

interface AudioPlayerProps {
  /** Path to the audio file */
  src: string;
  /** Path to artwork image */
  artwork: string;
  /** Alt text for the artwork */
  artworkAlt: string;
  /** Track title (provisional or from metadata) */
  title: string;
  /** Duration string to display */
  duration?: string;
  /** Additional className */
  className?: string;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function AudioPlayer({
  src,
  artwork,
  artworkAlt,
  title,
  duration,
  className = "",
}: AudioPlayerProps) {
  const instanceId = useId();
  const audioRef = useRef<HTMLAudioElement>(null);
  const { register, unregister, notifyPlay } = useMedia();

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [totalDuration, setTotalDuration] = useState(0);
  const [progress, setProgress] = useState(0);

  // Register with MediaContext
  useEffect(() => {
    const el = audioRef.current;
    if (el) register(instanceId, el);
    return () => unregister(instanceId);
  }, [instanceId, register, unregister]);

  // Sync state
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;

    const onPause = () => setIsPlaying(false);
    const onPlay = () => setIsPlaying(true);
    const onTimeUpdate = () => {
      setCurrentTime(el.currentTime);
      if (el.duration && isFinite(el.duration)) {
        setProgress((el.currentTime / el.duration) * 100);
      }
    };
    const onLoadedMetadata = () => {
      if (el.duration && isFinite(el.duration)) {
        setTotalDuration(el.duration);
      }
    };
    const onEnded = () => {
      setIsPlaying(false);
      setProgress(0);
      setCurrentTime(0);
    };

    el.addEventListener("pause", onPause);
    el.addEventListener("play", onPlay);
    el.addEventListener("timeupdate", onTimeUpdate);
    el.addEventListener("loadedmetadata", onLoadedMetadata);
    el.addEventListener("ended", onEnded);

    return () => {
      el.removeEventListener("pause", onPause);
      el.removeEventListener("play", onPlay);
      el.removeEventListener("timeupdate", onTimeUpdate);
      el.removeEventListener("loadedmetadata", onLoadedMetadata);
      el.removeEventListener("ended", onEnded);
    };
  }, []);

  const togglePlay = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    if (el.paused) {
      notifyPlay(instanceId);
      el.play().catch(() => {});
    } else {
      el.pause();
    }
  }, [instanceId, notifyPlay]);

  const toggleMute = useCallback(() => {
    const el = audioRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  }, []);

  const handleProgressClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = audioRef.current;
      if (!el || !el.duration || !isFinite(el.duration)) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const fraction = (e.clientX - rect.left) / rect.width;
      el.currentTime = fraction * el.duration;
    },
    [],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        togglePlay();
      }
    },
    [togglePlay],
  );

  const displayDuration =
    duration || (totalDuration > 0 ? formatTime(totalDuration) : "—");
  const displayTime = currentTime > 0 ? formatTime(currentTime) : "0:00";

  return (
    <div
      className={[
        "relative flex gap-4 items-center p-4 rounded-xl",
        "bg-surface border border-border",
        "hover:border-brand/40 transition-all duration-[var(--duration-slow)]",
        "group",
        className,
      ].join(" ")}
    >
      {/* Hidden audio element */}
      <audio ref={audioRef} src={src} preload="metadata" />

      {/* Artwork */}
      <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden shrink-0">
        <Image
          src={artwork}
          alt={artworkAlt}
          fill
          sizes="80px"
          className="object-cover"
        />
        {/* Music icon overlay */}
        <div className="absolute inset-0 bg-background/30 flex items-center justify-center">
          <svg
            viewBox="0 0 24 24"
            width="20"
            height="20"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-text/60"
            aria-hidden="true"
          >
            <path d="M9 18V5l12-2v13" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
        </div>
      </div>

      {/* Info + controls */}
      <div className="flex-1 min-w-0">
        {/* Title row */}
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="min-w-0">
            <p className="text-[length:var(--text-body)] font-semibold text-text truncate">
              {title}
            </p>
            <p className="text-[length:var(--text-caption)] text-text-subtle">
              {displayTime} / {displayDuration}
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* Mute button */}
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Activar sonido" : "Silenciar audio"}
              className={[
                "flex items-center justify-center w-9 h-9 rounded-full",
                "text-text-muted hover:text-text",
                "transition-colors duration-[var(--duration-fast)]",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
              ].join(" ")}
            >
              {isMuted ? (
                <VolumeX size={16} aria-hidden="true" />
              ) : (
                <Volume2 size={16} aria-hidden="true" />
              )}
            </button>

            {/* Play/Pause */}
            <button
              type="button"
              onClick={togglePlay}
              onKeyDown={handleKeyDown}
              aria-label={
                isPlaying
                  ? `Pausar: ${title}`
                  : `Reproducir: ${title}`
              }
              className={[
                "flex items-center justify-center w-11 h-11 rounded-full",
                isPlaying
                  ? "bg-brand text-[#0A0A0A]"
                  : "bg-brand/80 text-[#0A0A0A] hover:bg-brand",
                "transition-all duration-[var(--duration-normal)]",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus",
              ].join(" ")}
            >
              {isPlaying ? (
                <Pause size={16} aria-hidden="true" />
              ) : (
                <Play size={16} className="ml-0.5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Progress bar */}
        <div
          className="w-full h-1.5 bg-border/60 rounded-full cursor-pointer"
          onClick={handleProgressClick}
          role="slider"
          aria-label={`Progreso de ${title}`}
          aria-valuenow={Math.round(progress)}
          aria-valuemin={0}
          aria-valuemax={100}
          tabIndex={0}
        >
          <div
            className="h-full bg-brand rounded-full transition-[width] duration-100"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
