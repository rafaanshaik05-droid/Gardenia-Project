import type { ReactNode } from "react";

/** "Artist's impression" on every render and floor plan. `size="hero"` is the larger one for the opening screen. The parent must be positioned. */
export function ArtLabel({ size = "tile", plan, className = "left-3 bottom-3" }: { size?: "tile" | "hero"; plan?: ReactNode; className?: string }) {
  return <span className={`art-label ${size === "tile" ? "art-label-tile" : ""} ${className}`}>{plan}Artist&rsquo;s impression</span>;
}
