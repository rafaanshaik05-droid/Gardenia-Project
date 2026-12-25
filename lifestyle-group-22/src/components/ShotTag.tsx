const ALT = "Shot on site. Real photograph, not a render.";

/**
 * Embossed ivory seal for real photographs of the resort, including ones enhanced with AI (colour, light, sky, grass).
 * It says "Not a render", so never use it on pictures with added objects, renders, the club house picture, stock pictures or brochure art.
 * "tile" is for cards and gallery pictures, "band" for full-width photographs, "hero" for the opening screen.
 */
export function ShotTag({ size = "tile", className = "right-3 top-3 md:right-4 md:top-4" }: { size?: "tile" | "band" | "hero"; className?: string }) {
  return (
    <picture className={`shot-seal shot-seal-${size} ${className}`}>
      {/* The words around the edge only fit on the larger seals. */}
      {size !== "tile" && <source media={size === "hero" ? "(min-width: 768px)" : "(min-width: 1024px)"} srcSet="/images/seal-real-photo.webp" />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/seal-real-photo-small.webp" alt={ALT} width={300} height={300} decoding="async" />
    </picture>
  );
}
