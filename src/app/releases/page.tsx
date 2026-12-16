import React from "react";
import type { Metadata } from "next";
import { getReleases } from "@/lib/api/releases";
import { FALLBACK_RELEASES } from "@/lib/fallbackArchive";
import { ReleasesCatalogClient } from "@/components/public/ReleasesCatalogClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Releases Catalog — Tromagnon Records",
  description:
    "Explore cassettes, vinyl pressings, EPs, and digital releases archived by Tromagnon Records from Bogor, Indonesia.",
};

export default async function ReleasesPage() {
  const rawReleases = await getReleases();
  const releases = rawReleases.length > 0 ? rawReleases : FALLBACK_RELEASES;

  return <ReleasesCatalogClient releases={releases} />;
}
