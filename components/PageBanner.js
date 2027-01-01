// Full-width banner artwork. On phones it keeps a readable height and crops the right side.
export default function PageBanner({ src, title, children }) {
  return (
    <section className="border-b border-[#d9ddea]">
      <img src={src} alt="" width={1686} height={188} fetchPriority="high" className="block h-auto w-full max-sm:h-[84px] max-sm:object-cover max-sm:object-left" />
      {/* The heading is part of the image; this one is for screen readers and search. */}
      <h1 className="sr-only">{title}</h1>
      {children && <div className="flex justify-center px-4 py-5">{children}</div>}
    </section>
  );
}
