import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export default function CtaStrip({ title, text, href, label, Icon, points, image, width, height }) {
  return (
    <section className="px-4 pb-16 pt-10">
      <Link href={href} className="mx-auto hidden max-w-[900px] transition-transform hover:-translate-y-1 motion-reduce:transform-none md:block">
        <img
          src={image}
          alt={`${title} ${text} ${points.join(", ")}. ${label}.`}
          width={width}
          height={height}
          loading="lazy"
          className="block h-auto w-full rounded-[24px]"
        />
      </Link>
      <div className="mx-auto grid max-w-[900px] items-center gap-6 rounded-3xl bg-[#f8b50e] px-6 py-8 text-center md:hidden">
        <div aria-hidden="true" className="mx-auto hidden h-28 w-28 -rotate-6 place-items-center rounded-3xl bg-white text-[#1e263d] shadow-[0_18px_30px_-16px_rgba(21,26,42,.6)] md:grid">
          <Icon size={54} strokeWidth={1.8} />
        </div>
        <div>
          <h2 className="!m-0 text-balance !text-[28px] !leading-tight !text-[#141929] sm:!text-[34px]">{title}</h2>
          <p className="mx-auto mb-5 mt-2 text-base font-medium !text-[#141929]">{text}</p>
          <Link href={href} className="inline-flex items-center gap-3 rounded-xl bg-[#141929] px-7 py-3.5 font-bold !text-white transition-transform hover:-translate-y-0.5 motion-reduce:transform-none">
            {label} <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
        <ul className="m-0 hidden list-none gap-3 p-0 text-left md:grid">
          {points.map((point) => (
            <li key={point} className="flex items-center gap-2.5 rounded-xl bg-white px-3 py-2.5 text-sm font-bold leading-tight text-[#141929] shadow-[0_10px_18px_-12px_rgba(21,26,42,.6)]">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-[#141929] text-[#f8b50e]">
                <Check size={14} strokeWidth={3} aria-hidden="true" />
              </span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
