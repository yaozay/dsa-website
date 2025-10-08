// lib/images.ts
import type { StaticImageData } from "next/image";

type MaybeImageObject = { url?: unknown } & Record<string, unknown>;

/** Convert string | {url} | StaticImageData | unknown → URL string (or "") */
export function toUrl(v: unknown): string {
  if (!v) return "";
  // Next.js StaticImageData { src, height, width, ... }
  if (typeof v === "object" && "src" in (v as StaticImageData)) {
    return String((v as StaticImageData).src ?? "");
  }
  // Common shape: { url: "/path.jpg" }
  if (typeof v === "object" && (v as MaybeImageObject).url != null) {
    return String((v as MaybeImageObject).url ?? "");
  }
  // Fallback: String(...) for primitives
  return String(v);
}

/** Consider empty/placeholder images as missing */
export function isMissingUrl(u: string): boolean {
  const s = (u || "").trim();
  return !s || s.includes("placeholder.svg");
}

/** Resolve with fallback list (round-robin by index) */
export function resolveImage(v: unknown, idx: number, fallbacks: string[]): string {
  const url = toUrl(v);
  if (isMissingUrl(url)) {
    const fb = fallbacks.length ? fallbacks[idx % fallbacks.length] : "";
    return fb || url; // if no fallback, return original (possibly "")
  }
  return url;
}
