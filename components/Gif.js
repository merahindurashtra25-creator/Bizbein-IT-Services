// Decorative animated icon. Shows a still frame when the visitor prefers reduced motion.
export default function Gif({ name, size = 56, className = "" }) {
  return (
    <picture className={`gif ${className}`.trim()}>
      <source media="(prefers-reduced-motion: reduce)" srcSet={`/gifs/${name}.png`} />
      <img src={`/gifs/${name}.gif`} alt="" width={size} height={size} loading="lazy" />
    </picture>
  );
}
