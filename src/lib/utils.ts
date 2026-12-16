import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function getMediaUrl(path?: string | null): string {
  if (!path) return "/assets/placeholder-cover.jpg";
  if (path.startsWith("http://") || path.startsWith("https://")) {
    return path;
  }
  if (path.startsWith("/assets/") || path.startsWith("/uploads/")) {
    return path;
  }
  if (path.startsWith("uploads/")) {
    return `/${path}`;
  }
  const serverOrigin = process.env.NEXT_PUBLIC_SERVER_ORIGIN || "http://localhost:8080";
  return `${serverOrigin}${path.startsWith("/") ? "" : "/"}${path}`;
}

export function formatDate(dateString?: string | null): string {
  if (!dateString) return "";
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    return new Intl.DateTimeFormat("en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  } catch {
    return dateString;
  }
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function formatGenre(genre?: string | string[] | null): string {
  if (!genre) return "Independent / Alternative";
  if (Array.isArray(genre)) {
    return genre
      .map((g) => g.replace(/^\[|\]$/g, "").replace(/"/g, "").trim())
      .filter(Boolean)
      .join(" · ");
  }
  if (typeof genre === "string") {
    if (genre.startsWith("[") && genre.endsWith("]")) {
      return genre
        .slice(1, -1)
        .split(",")
        .map((s) => s.trim().replace(/^"|"$/g, ""))
        .filter(Boolean)
        .join(" · ");
    }
    return genre;
  }
  return "Independent / Alternative";
}

export function formatDotDate(dateString?: string | null): string {
  if (!dateString) return "—";
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;
    const dd = String(date.getDate()).padStart(2, "0");
    const mm = String(date.getMonth() + 1).padStart(2, "0");
    const yy = String(date.getFullYear()).slice(-2);
    return `${dd}.${mm}.${yy}`;
  } catch {
    return dateString;
  }
}

export function formatFormatTags(format?: string | string[] | null): string[] {
  if (!format) return ["DIGITAL"];
  if (Array.isArray(format)) {
    const clean = format
      .map((f) => f.replace(/^\[|\]$/g, "").replace(/"/g, "").trim().toUpperCase())
      .filter(Boolean);
    return clean.length > 0 ? clean : ["DIGITAL"];
  }
  if (typeof format === "string") {
    if (format.startsWith("[") && format.endsWith("]")) {
      const clean = format
        .slice(1, -1)
        .split(",")
        .map((s) => s.trim().replace(/^"|"$/g, "").toUpperCase())
        .filter(Boolean);
      return clean.length > 0 ? clean : ["DIGITAL"];
    }
    return format
      .split(",")
      .map((s) => s.trim().toUpperCase())
      .filter(Boolean);
  }
  return ["DIGITAL"];
}

export function getCatalogCode(releaseYear?: number, index = 0): string {
  const yr = releaseYear ? String(releaseYear).slice(-2) : "26";
  const num = String(index + 1).padStart(2, "0");
  return `TR-${yr}${num}`;
}
