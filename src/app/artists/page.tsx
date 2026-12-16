import React from "react";
import type { Metadata } from "next";
import { getArtists } from "@/lib/api/artists";
import { FALLBACK_ARTISTS } from "@/lib/fallbackArchive";
import { ArtistsDirectoryClient } from "@/components/public/ArtistsDirectoryClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Roster — Tromagnon Records",
  description:
    "Discover the bands and solo artists on Tromagnon Records' Bogor independent music roster.",
};

export default async function ArtistsPage() {
  const rawArtists = await getArtists();
  const artists = rawArtists.length > 0 ? rawArtists : FALLBACK_ARTISTS;

  return <ArtistsDirectoryClient artists={artists} />;
}
