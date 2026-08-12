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

interface VideoPlayerProps {
  /** Path to the video file */
  src: string;
  /** Path to the poster/thumbnail image */
  poster: string;
  /** Alt text for the poster image */
  posterAlt: string;
  /** Label displayed over the video */
  label?: string;
  /** Duration string to display (e.g. "1:02") */
  duration?: string;
  /** Category badge text */
  category?: string;
  /** Aspect ratio CSS class override */
  className?: string;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export default function VideoPlayer({
  src,
  poster,
  posterAlt,
  label,
  duration,
  category,
  className = "",
}: VideoPlayerProps) {
  const instanceId = useId();
  const videoRef = useRef<HTMLVideoElement>(null);
  const { register, unregister, notifyPlay } = useMedia();

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [totalDuration, setTotalDuration] = useState(0);
  const [progress, setProgress] = useState(0);

  // Register with MediaContext
  useEffect(() => {
    const el = videoRef.current;
    if (el) {
      register(instanceId, el);
    }
    return () => unregister(instanceId);
  }, [instanceId, register, unregister]);

  // Sync state when video is paused externally (by MediaContext)
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);
    const handleTimeUpdate = () => {
      setCurrentTime(el.currentTime);
      if (el.duration && isFinite(el.duration)) {
        setProgress((el.currentTime / el.duration) * 100);
      }
    };
    const handleLoadedMetadata = () => {
      if (el.duration && isFinite(el.duration)) {
        setTotalDuration(el.duration);
      }
    };

    el.addEventListener("pause", handlePause);
    el.addEventListener("play", handlePlay);
    el.addEventListener("timeupdate", handleTimeUpdate);
    el.addEventListener("loadedmetadata", handleLoadedMetadata);

    return () => {
      el.removeEventListener("pause", handlePause);
      el.removeEventListener("play", handlePlay);
      el.removeEventListener("timeupdate", handleTimeUpdate);
      el.removeEventListener("loadedmetadata", handleLoadedMetadata);
    };
  }, []);

  const togglePlay = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;

    if (el.paused) {
      notifyPlay(instanceId);
      el.play().catch(() => {});
      setHasStarted(true);
    } else {
      el.pause();
    }
  }, [instanceId, notifyPlay]);

  const toggleMute = useCallback(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = !el.muted;
    setIsMuted(el.muted);
  }, []);

  const handleProgressClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = videoRef.current;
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
    duration ||
    (totalDuration > 0 ? formatTime(totalDuration) : undefined);

  return (
    <div
      className={[
        "relative group rounded-xl overflow-hidden bg-surface border border-border",
        "hover:border-brand/40 transition-all duration-[var(--duration-slow)]",
        className,
      ].join(" ")}
    >
      {/* Video element — hidden until started */}
      <video
        ref={videoRef}
        src={src}
        preload="metadata"
        playsInline
        className={[
          "absolute inset-0 w-full h-full object-cover",
          hasStarted ? "opacity-100" : "opacity-0",
          "transition-opacity duration-500",
        ].join(" ")}
        aria-label={label || posterAlt}
      />

      {/* Poster/thumbnail */}
      <div
        className={[
          "absolute inset-0",
          hasStarted && isPlaying ? "opacity-0" : "opacity-100",
          "transition-opacity duration-500",
        ].join(" ")}
        aria-hidden={hasStarted}
      >
        <Image
          src={poster}
          alt={posterAlt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 66vw"
          className="object-cover"
        />
        {/* Overlay for readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/20 to-background/10" />
      </div>

      {/* Top bar: category + duration */}
      <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between z-10">
        {category && (
          <span className="text-[length:var(--text-caption)] font-semibold uppercase tracking-[var(--tracking-widest)] text-brand bg-brand-subtle/80 backdrop-blur-sm rounded-full px-3 py-1">
            {category}
          </span>
        )}
        {displayDuration && (
          <span className="text-[length:var(--text-caption)] font-medium text-text-muted bg-background/60 backdrop-blur-sm rounded-full px-2.5 py-1">
            {displayDuration}
          </span>
        )}
      </div>

      {/* Bottom bar: label + controls */}
      <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
        {/* Progress bar (visible when playing) */}
        {hasStarted && (
          <div
            className="w-full h-1.5 bg-border/60 rounded-full mb-3 cursor-pointer group/progress"
            onClick={handleProgressClick}
            role="slider"
            aria-label="Progreso del vídeo"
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
        )}

        <div className="flex items-end justify-between gap-3">
          <div>
            {label && (
              <h3 className="text-[length:var(--text-h4)] font-bold text-text tracking-[var(--tracking-tight)]">
                {label}
              </h3>
            )}
            {hasStarted && totalDuration > 0 && (
              <p className="text-[length:var(--text-caption)] text-text-muted mt-1">
                {formatTime(currentTime)} / {formatTime(totalDuration)}
              </p>
            )}
          </div>

          {hasStarted && (
            <div className="flex items-center gap-2">
              {/* Mute/unmute */}
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? "Activar sonido" : "Silenciar vídeo"}
                className={[
                  "flex items-center justify-center",
                  "w-10 h-10 rounded-full",
                  "bg-background/60 backdrop-blur-sm border border-border/50",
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
                    ? `Pausar vídeo${label ? `: ${label}` : ""}`
                    : `Reproducir vídeo${label ? `: ${label}` : ""}`
                }
                className={[
                  "flex items-center justify-center",
                  "w-10 h-10 rounded-full",
                  "bg-background/60 backdrop-blur-sm border border-border/50 text-text-muted hover:text-text",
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
          )}
        </div>
      </div>

      {/* Center play overlay (before started) */}
      {!hasStarted && (
        <div
          className="absolute inset-0 flex items-center justify-center z-[5] cursor-pointer"
          onClick={togglePlay}
          aria-hidden="true"
        >
          <div className="w-16 h-16 rounded-full bg-brand/80 flex items-center justify-center group-hover:bg-brand group-hover:scale-110 transition-all duration-300">
            <Play size={28} className="ml-1 text-[#0A0A0A]" aria-hidden="true" />
          </div>
        </div>
      )}
    </div>
  );
}
