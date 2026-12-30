/**
 * Framed app screenshot for the special landing pages: a window bar over the
 * picture, with a soft glow behind. Pass the file's real width and height so
 * the space is reserved before it loads. Always used below the hero, so it is
 * lazy-loaded.
 */
export default function Screenshot({ src, alt, width, height, className = "" }) {
  return (
    <div className={`relative ${className}`}>
      <span aria-hidden="true" className="pointer-events-none absolute inset-6 rounded-full bg-primary/20 blur-3xl" />
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black-light p-2 shadow-2xl shadow-primary/10">
        <div aria-hidden="true" className="flex gap-1.5 px-2 pb-3 pt-1">
          <span className="h-2.5 w-2.5 rounded-full bg-primary" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        </div>
        <img src={src} alt={alt} width={width} height={height} loading="lazy" fetchPriority="low" className="h-auto w-full rounded-lg" />
      </div>
    </div>
  );
}
