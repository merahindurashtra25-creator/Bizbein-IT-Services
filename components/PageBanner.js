// Same height and layout as the Contact page banner: real text on the left, photo on the right.
export default function PageBanner({ photo, title, text, children }) {
  return (
    <section className="relative overflow-hidden border-b border-[#d9ddea] bg-[#fbf6ee]">
      <span aria-hidden="true" className="absolute -left-24 -top-28 h-56 w-56 rounded-full bg-[#f8b50e]" />
      <div className="wrap relative z-10 flex flex-col items-start justify-center py-10 lg:min-h-[360px]">
        <h1 className="!m-0 max-w-md text-4xl font-extrabold leading-tight text-[#1e263d] sm:!text-5xl">{title}</h1>
        <span aria-hidden="true" className="mb-4 mt-3 h-1 w-16 rounded bg-[#f8b50e]" />
        <p className="m-0 max-w-md border-l-4 border-[#f8b50e] pl-4 text-lg text-[#1e263d]">{text}</p>
        {children && <div className="mt-6">{children}</div>}
      </div>
      <img
        src={photo}
        alt=""
        fetchPriority="high"
        className="block h-48 w-full object-cover lg:absolute lg:inset-y-0 lg:right-0 lg:h-full lg:w-[58%] lg:[mask-image:linear-gradient(90deg,transparent,#000_22%)]"
      />
      <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2 bg-[#f8b50e]" />
    </section>
  );
}
