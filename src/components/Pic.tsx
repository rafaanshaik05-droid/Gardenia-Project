export function Pic({ src, alt, w = 1400, h = 800, className = "", eager = false }: { src: string; alt: string; w?: number; h?: number; className?: string; eager?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} width={w} height={h} loading={eager ? "eager" : "lazy"} decoding="async" className={className} />;
}
