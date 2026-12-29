export default function PageBanner({ src, width, height, title, text, children }) {
  return (
    <section className="border-b border-[#d9ddea]">
      <img src={src} alt="" width={width} height={height} fetchPriority="high" className="block h-auto w-full" />
      {/* The heading is part of the image; show it as text too on small screens, where the image text is tiny. */}
      <div className="wrap py-6 text-center sm:sr-only">
        <h1 className="!m-0 !text-3xl">{title}</h1>
        <p className="mb-0 mt-3">{text}</p>
      </div>
      {children && <div className="flex justify-center px-4 py-5">{children}</div>}
    </section>
  );
}
