// Full-width banner artwork. Thin strips keep a readable height on phones by cropping the right side;
// tall artwork (pass width and height) is always shown in full.
export default function PageBanner({ src, title, children, width = 1686, height = 188, button }) {
  return (
    <section className="border-b border-[#d9ddea]">
      <div className="relative">
        <img src={src} alt="" width={width} height={height} fetchPriority="high" className={`block h-auto w-full ${width / height > 5 ? "max-sm:h-[84px] max-sm:object-cover max-sm:object-left" : ""}`} />
        {/* Clickable area over a button drawn in the artwork */}
        {button && <a href={button.href} aria-label={button.label} className="absolute rounded-full" style={button.area} />}
      </div>
      {/* The heading is part of the image; this one is for screen readers and search. */}
      <h1 className="sr-only">{title}</h1>
      {children && <div className="flex justify-center px-4 py-5">{children}</div>}
    </section>
  );
}
