"use client";

import {
  createContext,
  useContext,
  useCallback,
  useRef,
  type ReactNode,
} from "react";

/**
 * Coordinates playback across multiple media elements (video/audio).
 * When one element starts playing, all others are paused automatically.
 */

type MediaElement = HTMLVideoElement | HTMLAudioElement;

interface MediaContextValue {
  /** Register a media element so it participates in coordinated playback */
  register: (id: string, el: MediaElement) => void;
  /** Unregister a media element when unmounted */
  unregister: (id: string) => void;
  /** Notify that a media element started playing; pauses all others */
  notifyPlay: (id: string) => void;
}

const MediaContext = createContext<MediaContextValue | null>(null);

export function MediaProvider({ children }: { children: ReactNode }) {
  const elementsRef = useRef<Map<string, MediaElement>>(new Map());

  const register = useCallback((id: string, el: MediaElement) => {
    elementsRef.current.set(id, el);
  }, []);

  const unregister = useCallback((id: string) => {
    elementsRef.current.delete(id);
  }, []);

  const notifyPlay = useCallback((id: string) => {
    elementsRef.current.forEach((el, elId) => {
      if (elId !== id && !el.paused) {
        el.pause();
      }
    });
  }, []);

  return (
    <MediaContext.Provider value={{ register, unregister, notifyPlay }}>
      {children}
    </MediaContext.Provider>
  );
}

export function useMedia() {
  const ctx = useContext(MediaContext);
  if (!ctx) {
    throw new Error("useMedia must be used within a <MediaProvider>");
  }
  return ctx;
}
