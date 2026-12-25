"use client";

import { createContext, useContext, type ReactNode } from "react";

type MediaMap = Record<string, string | null>;

const MediaContext = createContext<MediaMap>({});

/** Receives the resolved photo slots from the server (see src/lib/media.ts). */
export function MediaProvider({ media, children }: { media: MediaMap; children: ReactNode }) {
  return <MediaContext.Provider value={media}>{children}</MediaContext.Provider>;
}

/** Returns the public URL for a slot, or null when no photo has been supplied yet. */
export function useMedia(slot: string): string | null {
  return useContext(MediaContext)[slot] ?? null;
}
