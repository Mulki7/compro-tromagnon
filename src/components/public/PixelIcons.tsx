import React from "react";

interface PixelIconProps {
  className?: string;
}

export function PixelCassetteIcon({ className = "w-4 h-4" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <path d="M1 3h14v10H1V3zm1 1v8h12V4H2zm2 2h3v3H4V6zm1 1v1h1V7H5zm4-1h3v3H9V6zm1 1v1h1V7h-1zm-5 3h6v1H5v-1z" />
    </svg>
  );
}

// Unified 16x16 2px-block 1-bit pixel icon set (consistent visual weight across all nav & UI icons)
export function PixelCrateIcon({ className = "w-4 h-4" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <path d="M7 1h2v2H7V1zM5 3h2v2H5V3zm4 0h2v2H9V3zM3 5h2v2H3V5zm8 0h2v2h-2V5zM1 7h2v2H1V7zm12 0h2v2h-2V7zM3 7h10v8H3V7zm2 2v4h2v-2h2v2h2V9H5z" />
    </svg>
  );
}

export function PixelVinylIcon({ className = "w-4 h-4" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <path d="M5 1h6v2H5V1zM3 3h2v2H3V3zm8 0h2v2h-2V3zM1 5h2v6H1V5zm12 0h2v6h-2V5zM3 11h2v2H3v-2zm8 0h2v2h-2v-2zM5 13h6v2H5v-2zM6 6h4v4H6V6zm1 1v2h2V7H7z" />
    </svg>
  );
}

export function PixelRosterIcon({ className = "w-4 h-4" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <path d="M5 1h6v2H5V1zM5 3h2v4H5V3zm4 0h2v4H9V3zM5 5h6v2H5V5zM3 9h10v2H3V9zM1 11h2v4H1v-4zm12 0h2v4h-2v-4zM3 13h10v2H3v-2z" />
    </svg>
  );
}

export function PixelStageIcon({ className = "w-4 h-4" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <path d="M7 1h2v4H7V1zM3 3h2v2H3V3zm8 0h2v2h-2V3zM1 7h14v2H1V7zM3 9h2v4H3V9zm8 0h2v4h-2V9zM3 13h10v2H3v-2z" />
    </svg>
  );
}

export function PixelZineIcon({ className = "w-4 h-4" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <path d="M2 1h12v2H2V1zM2 3h2v10H2V3zm10 0h2v10h-2V3zM2 13h12v2H2v-2zM5 5h6v2H5V5zm0 4h4v2H5V9z" />
    </svg>
  );
}

export function PixelListIcon({ className = "w-4 h-4" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <path d="M2 3h2v2H2V3zm4 0h8v2H6V3zM2 7h2v2H2V7zm4 0h8v2H6V7zm-4 4h2v2H2v-2zm4 0h8v2H6v-2z" />
    </svg>
  );
}

export function PixelRainIcon({ className = "w-4 h-4" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <path d="M5 2h5v1h2v1h2v4H2V5h2V3h1V2zm-1 8h1v3H4v-3zm4 0h1v4H8v-4zm4 0h1v3h-1v-3z" />
    </svg>
  );
}

export function PixelSatelitIcon({ className = "w-4 h-4" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <path d="M2 2h4v4H2V2zm8 8h4v4h-4v-4zM6 6h4v4H6V6zm5-4h2v2h-2V2zm2 2h1v2h-1V4zM2 10h2v2H2v-2zm2 2h2v1H4v-1z" />
    </svg>
  );
}

export function PixelSpeakerIcon({ className = "w-4 h-4" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <path d="M2 6h3l4-3v10l-4-3H2V6zm9 0h1v4h-1V6zm2-2h1v8h-1V4z" />
    </svg>
  );
}

export function PixelMuteIcon({ className = "w-4 h-4" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <path d="M2 6h3l4-3v10l-4-3H2V6zm9 0h1v1h1V6h1v1h-1v2h1v1h-1V9h-1v1h-1V9h1V7h-1V6z" />
    </svg>
  );
}

export function PixelPlayIcon({ className = "w-3.5 h-3.5" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <path d="M4 2h2v2h2v2h2v1h2v2h-2v1H8v2H6v2H4V2z" />
    </svg>
  );
}

export function PixelPauseIcon({ className = "w-3.5 h-3.5" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <path d="M3 2h4v12H3V2zm6 0h4v12H9V2z" />
    </svg>
  );
}

export function PixelPrevIcon({ className = "w-3.5 h-3.5" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <path d="M3 3h2v10H3V3zm9 0v10h-2v-2H8V9H6V7h2V5h2V3h2z" />
    </svg>
  );
}

export function PixelNextIcon({ className = "w-3.5 h-3.5" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <path d="M11 3h2v10h-2V3zM4 3h2v2h2v2h2v2H8v2H6v2H4V3z" />
    </svg>
  );
}

export function PixelArrowUpRightIcon({ className = "w-3.5 h-3.5" }: PixelIconProps) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" shapeRendering="crispEdges" className={className} aria-hidden="true">
      <path d="M5 3h8v8h-2V6.41L4.7 12.7l-1.4-1.4L9.59 5H5V3z" />
    </svg>
  );
}
