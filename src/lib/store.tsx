"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import {
  AchievementItem,
  ConstructionProject,
  GalleryItem,
  INITIAL_ACHIEVEMENTS,
  INITIAL_GALLERY,
  INITIAL_PROJECTS,
  INITIAL_SEASONS,
  SeasonRecord,
} from "./data";

interface VenturesStore {
  gallery: GalleryItem[];
  achievements: AchievementItem[];
  projects: ConstructionProject[];
  seasons: SeasonRecord[];
  syncing: boolean;
  refresh: () => Promise<void>;
  applySnapshot: (snap: {
    gallery?: GalleryItem[];
    achievements?: AchievementItem[];
    projects?: ConstructionProject[];
    seasons?: SeasonRecord[];
  }) => void;
}

const CACHE_KEY = "red_jewels_ventures_cache_v2";

const StoreContext = createContext<VenturesStore | null>(null);

export function VenturesProvider({ children }: { children: React.ReactNode }) {
  const [gallery, setGallery] = useState<GalleryItem[]>(INITIAL_GALLERY);
  const [achievements, setAchievements] = useState<AchievementItem[]>(INITIAL_ACHIEVEMENTS);
  const [projects, setProjects] = useState<ConstructionProject[]>(INITIAL_PROJECTS);
  const [seasons, setSeasons] = useState<SeasonRecord[]>(INITIAL_SEASONS);
  const [syncing, setSyncing] = useState(false);

  const applySnapshot = useCallback(
    (snap: {
      gallery?: GalleryItem[];
      achievements?: AchievementItem[];
      projects?: ConstructionProject[];
      seasons?: SeasonRecord[];
    }) => {
      if (Array.isArray(snap.gallery)) setGallery(snap.gallery);
      if (Array.isArray(snap.achievements)) setAchievements(snap.achievements);
      if (Array.isArray(snap.projects)) setProjects(snap.projects);
      if (Array.isArray(snap.seasons)) setSeasons(snap.seasons);
      try {
        localStorage.setItem(CACHE_KEY, JSON.stringify(snap));
      } catch {
        // ignore quota errors
      }
    },
    []
  );

  const refresh = useCallback(async () => {
    setSyncing(true);
    try {
      const res = await fetch("/api/content", { cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        applySnapshot(data);
      }
    } catch {
      // Fallback gracefully to cached/initial state when offline
    } finally {
      setSyncing(false);
    }
  }, [applySnapshot]);

  useEffect(() => {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed.gallery)) setGallery(parsed.gallery);
        if (Array.isArray(parsed.achievements)) setAchievements(parsed.achievements);
        if (Array.isArray(parsed.projects)) setProjects(parsed.projects);
        if (Array.isArray(parsed.seasons)) setSeasons(parsed.seasons);
      }
    } catch {
      // ignore cache parse errors
    }
    void refresh();
  }, [refresh]);

  return (
    <StoreContext.Provider
      value={{
        gallery,
        achievements,
        projects,
        seasons,
        syncing,
        refresh,
        applySnapshot,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useVenturesStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useVenturesStore must be used inside VenturesProvider");
  return ctx;
}
