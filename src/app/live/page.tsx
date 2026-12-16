import React from "react";
import type { Metadata } from "next";
import { getLiveEvents } from "@/lib/api/live";
import { FALLBACK_LIVE } from "@/lib/fallbackArchive";
import { LiveStageClient } from "@/components/public/LiveStageClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Live Stage & Satelit — Tromagnon Records",
  description:
    "Upcoming gigs, Bogor showcases, Swoon Plaza nights, and SATELIT live archive from Tromagnon Records.",
};

export default async function LivePage() {
  const rawEvents = await getLiveEvents();
  const events = rawEvents.length > 0 ? rawEvents : FALLBACK_LIVE;

  return <LiveStageClient events={events} />;
}
