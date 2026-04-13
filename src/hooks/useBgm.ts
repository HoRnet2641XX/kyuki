"use client";

import { useEffect, useRef } from "react";

interface UseBgmOptions {
  /** URL to an audio file. When undefined, the hook is a no-op. */
  src: string | undefined;
  /** Whether audio should be playing right now. */
  playing: boolean;
  /** 0–1. */
  volume: number;
}

/**
 * Manages a single looping <audio> element for BGM playback.
 *
 * The project ships with track entries in BGM_TRACKS that point at files
 * under /public/bgm/. When a file is not yet present (404) the browser
 * fires an error and play() rejects — both are swallowed so the app keeps
 * working during development without any audio assets.
 *
 * Browser autoplay policies require a user gesture before audio can start,
 * so the first play attempt may silently fail until the user interacts
 * with the page (clicking Start counts).
 */
export function useBgm({ src, playing, volume }: UseBgmOptions): void {
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Lazily create the audio element on the client.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const audio = new Audio();
    audio.loop = true;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, []);

  // Keep volume in sync on every change — the audio element clamps out-of-
  // range values, but useAppState already clamps to [0, 1].
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
  }, [volume]);

  // Update source when the track changes.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!src) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      return;
    }
    if (audio.src !== src) {
      audio.src = src;
      audio.load();
    }
  }, [src]);

  // Play / pause in response to the playing flag.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !audio.src) return;
    if (playing) {
      void audio.play().catch(() => {
        // Autoplay blocked, or file missing — safe to ignore.
      });
    } else {
      audio.pause();
    }
  }, [playing]);
}
