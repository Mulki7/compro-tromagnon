"use client";

import React, { useEffect } from "react";
import type { Artist, HeroBanner, LiveEvent, Release } from "@/types/models";
import { useTapeAudio } from "./TapeAudioContext";
import { SpatialArchiveCrate } from "./SpatialArchiveCrate";
import { EditorialIndexView } from "./EditorialIndexView";

interface HomeExperienceProps {
  heroBanners: HeroBanner[];
  releases: Release[];
  artists: Artist[];
  liveEvents: LiveEvent[];
}

export function HomeExperience({
  heroBanners,
  releases,
  artists,
  liveEvents,
}: HomeExperienceProps) {
  const { homeViewMode, setPlaylist } = useTapeAudio();

  useEffect(() => {
    if (releases.length > 0) {
      setPlaylist(releases);
    }
  }, [releases, setPlaylist]);

  return (
    <>
      {/* Desktop: Spatial 2D Crate or Editorial Index depending on user toggle */}
      {homeViewMode === "spatial" ? (
        <>
          <SpatialArchiveCrate
            heroBanners={heroBanners}
            releases={releases}
            artists={artists}
            liveEvents={liveEvents}
          />
          {/* Mobile (< 768px) always gets the fast touch-native Editorial + Horizontal Swipe Deck */}
          <div className="md:hidden">
            <EditorialIndexView
              heroBanners={heroBanners}
              releases={releases}
              artists={artists}
              liveEvents={liveEvents}
            />
          </div>
        </>
      ) : (
        <EditorialIndexView
          heroBanners={heroBanners}
          releases={releases}
          artists={artists}
          liveEvents={liveEvents}
        />
      )}
    </>
  );
}
