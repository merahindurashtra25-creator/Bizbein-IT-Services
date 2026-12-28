import s from "./genz.module.css";

// Decorative sticker. Animated ones show a still frame if the visitor prefers reduced motion.
export default function Sticker({ name, still = false }) {
  return (
    <picture className={s.sticker} aria-hidden="true">
      <source media="(prefers-reduced-motion: reduce)" srcSet={`/images/stickers/${name}.png`} />
      <img src={`/images/stickers/${name}.${still ? "png" : "gif"}`} alt="" loading="lazy" />
    </picture>
  );
}
