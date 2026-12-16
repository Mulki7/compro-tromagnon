import React from "react";
import { getHeroBanners } from "@/lib/api/hero";
import { getReleases } from "@/lib/api/releases";
import { getArtists } from "@/lib/api/artists";
import { getLiveEvents } from "@/lib/api/live";
import {
  FALLBACK_ARTISTS,
  FALLBACK_HERO,
  FALLBACK_LIVE,
  FALLBACK_RELEASES,
} from "@/lib/fallbackArchive";
import { HomeV2Experience } from "@/components/public/HomeV2Experience";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [rawHero, rawReleases, rawArtists, rawLive] = await Promise.all([
    getHeroBanners(),
    getReleases(),
    getArtists(),
    getLiveEvents(),
  ]);

  const heroBanners = rawHero.length > 0 ? rawHero : FALLBACK_HERO;
  const releases = rawReleases.length > 0 ? rawReleases : FALLBACK_RELEASES;
  const artists = rawArtists.length > 0 ? rawArtists : FALLBACK_ARTISTS;
  const liveEvents = rawLive.length > 0 ? rawLive : FALLBACK_LIVE;

  return (
    <HomeV2Experience
      heroBanners={heroBanners}
      releases={releases}
      artists={artists}
      liveEvents={liveEvents}
    />
  );
}
