"use client";
import { useRef, useState } from "react";
import { Briefcase, Building2, CircleCheck, Clock, Gift, GraduationCap, ListChecks, MapPin, Monitor, TrendingUp, X } from "lucide-react";
import { careerDetails } from "../lib/career-details";
import { perks } from "../lib/more-data";

const FACTS = [
  ["department", "Department", Building2],
  ["type", "Job type", Briefcase],
  ["experience", "Experience", TrendingUp],
  ["location", "Location", MapPin],
  ["mode", "Work mode", Monitor],
];

function Section({ icon: Icon, title, items }) {
  if (!items?.length) return null;
  return (
    <section className="mt-4 rounded-2xl border border-[#1e263d]/10 bg-[#fff] p-5">
      <h3 className="!m-0 flex items-center gap-3 !text-lg !text-[#1e263d]">
        <span className="rounded-xl bg-[#f5b820]/20 p-2 text-[#8a6100]">
          <Icon size={20} aria-hidden="true" />
        </span>
        {title}
      </h3>
      <ul className="mb-0 mt-3 list-none space-y-2 p-0">
        {items.map((item) => (
          <li key={item} className="flex gap-2">
            <CircleCheck size={18} className="mt-1 shrink-0 text-[#8a6100]" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

const FILTERS = [
  ["department", "Department", "All departments"],
  ["type", "Job type", "All job types"],
  ["mode", "Work mode", "All modes"],
  ["experience", "Experience", "Any experience"],
];
const box = "w-full rounded-xl border border-[#1e263d]/25 bg-[#fff] px-4 py-3 text-[#1e263d]";

export default function CareerBoard({ roles, email }) {
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState({});
  const [open, setOpen] = useState(null);
  const dialog = useRef(null);
  const view = (role) => {
    setOpen(role);
    dialog.current.showModal();
  };
  const apply = (role) => {
    dialog.current.close();
    window.dispatchEvent(new CustomEvent("apply-role", { detail: role.title }));
    document.getElementById("enquiry")?.scrollIntoView({ behavior: "smooth" });
  };
  const info = open ? careerDetails[open.id] : null;
  const unique = (key) => [...new Set(roles.map((r) => r[key]))];
  const q = query.trim().toLowerCase();
  const shown = roles.filter(
    (r) =>
      FILTERS.every(([k]) => !picked[k] || r[k] === picked[k]) &&
      (!q || `${r.title} ${r.summary} ${r.department} ${r.location}`.toLowerCase().includes(q))
  );
  const clear = () => {
    setPicked({});
    setQuery("");
  };

  return (
    <>
      <div className="grid items-start gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="rounded-2xl border border-[#1e263d]/20 bg-[#fff] p-5 lg:sticky lg:top-24" aria-label="Filter openings">
          <div className="flex items-center justify-between">
            <h3 className="!m-0 !text-xl">Filters</h3>
            <button type="button" onClick={clear} className="font-bold text-[#8a6100]">Clear all</button>
          </div>
          {FILTERS.map(([key, label, all]) => (
            <label key={key} className="mt-4 block border-t border-[#1e263d]/10 pt-4 font-bold text-[#1e263d]">
              {label}
              <select
                className={`${box} mt-2 font-normal`}
                value={picked[key] || ""}
                onChange={(e) => setPicked({ ...picked, [key]: e.target.value })}
              >
                <option value="">{all}</option>
                {unique(key).map((v) => <option key={v}>{v}</option>)}
              </select>
            </label>
          ))}
        </aside>

        <div>
          <input
            type="search"
            className={box}
            aria-label="Search openings"
            placeholder="Search by role, skill or location"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <p className="my-3 text-right" role="status">Showing {shown.length} of {roles.length} openings</p>

          <ul className="m-0 grid list-none gap-4 p-0 md:grid-cols-2">
            {shown.map((r) => (
              <li key={r.id} className="overflow-hidden rounded-2xl border border-[#1e263d]/35 bg-[#fff] flex flex-col">
                <h3 className="!m-0 px-4 pt-4 !text-lg !text-[#1e263d]">{r.title}</h3>
                <div className="flex flex-1 flex-col p-4 pt-2">
                <p className="mb-3 mt-0 text-sm">{r.summary}</p>
                <ul className="m-0 mt-auto grid list-none grid-cols-2 gap-2 p-0">
                  {FACTS.map(([key, label, Icon]) => (
                    <li key={key} className="flex min-w-0 items-center gap-2 rounded-lg border border-[#1e263d]/15 bg-[#f6f7fa] p-2 text-[#1e263d] last:col-span-2">
                      <span className="shrink-0 rounded-md bg-[#f5b820]/25 p-1.5 text-[#8a6100]">
                        <Icon size={16} aria-hidden="true" />
                      </span>
                      <span className="min-w-0 leading-tight">
                        <span className="block text-[11px] text-[#1e263d]/70">{label}</span>
                        <span className="block break-words text-xs font-bold">{r[key]}</span>
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="mt-4 grid grid-cols-2 gap-2">
                  <button type="button" className="btn justify-center !px-2 !py-2 !text-sm" onClick={() => apply(r)}>
                    Apply now
                  </button>
                  <button type="button" className="rounded-xl border-2 border-[#1e263d] px-2 py-2 text-sm font-bold text-[#1e263d]" onClick={() => view(r)} aria-haspopup="dialog">
                    View full details
                  </button>
                </div>
                </div>
              </li>
            ))}
          </ul>

          {shown.length === 0 && (
            <p className="rounded-2xl border border-[#e6dcc0] bg-white p-6 text-center">
              No openings match these filters.{" "}
              <button type="button" onClick={clear} className="font-bold underline">Clear all filters</button>
            </p>
          )}
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-labelledby="job-title"
        className="m-auto max-h-[90dvh] w-[min(760px,94vw)] flex-col overflow-hidden rounded-3xl border-0 bg-[#f6f7fa] p-0 text-[#1e263d] shadow-2xl backdrop:bg-[#0d111b]/75 backdrop:backdrop-blur-sm open:flex"
        onClick={(e) => e.target === e.currentTarget && dialog.current.close()}
      >
        {open && (
          <div key={open.id} className="flex min-h-0 flex-col">
            <header className="border-b-4 border-[#f5b820] bg-[#1e263d] p-5 text-white sm:px-6">
              <div className="flex items-start justify-between gap-4">
                <h2 id="job-title" className="!m-0 !text-2xl !text-white">{open.title}</h2>
                <button type="button" onClick={() => dialog.current.close()} aria-label="Close job details" className="rounded-full bg-white/10 p-2 text-white hover:bg-white/25">
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
              <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0">
                {[...FACTS.map(([key, label, Icon]) => [label, open[key], Icon]), ["Core hours", "11 to 4", Clock]].map(([label, value, Icon]) => (
                  <li key={label} title={label} className="flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-bold">
                    <Icon size={14} className="text-[#f5b820]" aria-hidden="true" />
                    <span className="sr-only">{label}: </span>
                    {value}
                  </li>
                ))}
              </ul>
            </header>

            <div className="min-h-0 overflow-y-auto overscroll-contain p-4 [scrollbar-width:thin] sm:p-6">
              <p className="m-0 text-lg">{open.summary}</p>
              <Section icon={ListChecks} title="Roles and responsibilities" items={info?.responsibilities} />
              <Section icon={CircleCheck} title="Requirements" items={info?.requirements} />
              <Section icon={GraduationCap} title="Qualification" items={info?.qualification} />
              <h3 className="!mb-3 !mt-6 flex items-center gap-2 !text-lg !text-[#1e263d]">
                <Gift size={20} className="text-[#8a6100]" aria-hidden="true" /> Perks and benefits
              </h3>
              <ul className="m-0 grid list-none gap-3 p-0 sm:grid-cols-2">
                {perks.map(([title, text]) => (
                  <li key={title} className="rounded-2xl border border-[#f5b820]/40 bg-[#f5b820]/10 p-4">
                    <strong className="block">{title}</strong>
                    <span className="text-sm">{text}</span>
                  </li>
                ))}
              </ul>
            </div>

            <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1e263d]/10 bg-[#fff] px-5 py-3 sm:px-6">
              <a className="font-bold underline" href={`mailto:${email}?subject=${encodeURIComponent("Application: " + open.title)}`}>Apply by email</a>
              <button type="button" className="btn" onClick={() => apply(open)}>Apply now</button>
            </footer>
          </div>
        )}
      </dialog>
    </>
  );
}
