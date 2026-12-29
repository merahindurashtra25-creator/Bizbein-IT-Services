// Shows the banner artwork as it is: full width, natural height, no cropping.
export default function PageBanner({ src, title, children }) {
  return (
    <section className="border-b border-[#d9ddea]">
      <img src={src} alt="" width={1906} height={200} fetchPriority="high" className="block h-auto w-full" />
      {/* The heading is part of the image; this one is for screen readers and search. */}
      <h1 className="sr-only">{title}</h1>
      {children && <div className="flex justify-center px-4 py-5">{children}</div>}
    </section>
  );
}
