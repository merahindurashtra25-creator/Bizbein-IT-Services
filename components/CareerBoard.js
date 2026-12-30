"use client";
import { useRef, useState } from "react";
import { Briefcase, Building2, CircleCheck, Clock, Gift, GraduationCap, Info, ListChecks, MapPin, Monitor, TrendingUp, X } from "lucide-react";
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
    <section className="mt-6">
      <h3 className="!m-0 flex items-center gap-2 !text-lg">
        <Icon size={20} className="text-[#8a6100]" aria-hidden="true" /> {title}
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
                <ul className="m-0 mt-auto flex list-none flex-wrap gap-2 p-0">
                  {FACTS.map(([key, label, Icon]) => (
                    <li key={key} title={label} className="flex items-center gap-1.5 rounded-full bg-[#1e263d]/[0.07] px-3 py-1 text-xs font-bold text-[#1e263d]">
                      <Icon size={14} aria-hidden="true" />
                      <span className="sr-only">{label}: </span>
                      {r[key]}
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
        className="m-auto max-h-[90dvh] w-[min(720px,94vw)] overflow-y-auto overscroll-contain rounded-2xl bg-[#fff] p-0 text-[#1e263d] backdrop:bg-[#0d111b]/70"
        onClick={(e) => e.target === e.currentTarget && dialog.current.close()}
      >
        {open && (
          <div key={open.id}>
            <header className="sticky top-0 flex items-start justify-between gap-4 border-b border-[#1e263d]/15 bg-[#fff] p-5">
              <h2 id="job-title" className="!m-0 !text-2xl">{open.title}</h2>
              <button type="button" onClick={() => dialog.current.close()} aria-label="Close job details" className="rounded-full p-2 hover:bg-[#1e263d]/10">
                <X size={22} aria-hidden="true" />
              </button>
            </header>
            <div className="p-5">
              <p className="m-0">{open.summary}</p>
              <h3 className="!mb-3 !mt-6 flex items-center gap-2 !text-lg">
                <Info size={20} className="text-[#8a6100]" aria-hidden="true" /> Job details
              </h3>
              <dl className="m-0 grid gap-3 sm:grid-cols-2">
                {[...FACTS.map(([key, label, Icon]) => [label, open[key], Icon]), ["Core hours", "11 to 4", Clock]].map(([label, value, Icon]) => (
                  <div key={label} className="flex items-center gap-3 rounded-xl bg-[#1e263d]/[0.06] p-3">
                    <Icon size={20} aria-hidden="true" />
                    <div>
                      <dt className="text-xs">{label}</dt>
                      <dd className="m-0 font-bold">{value}</dd>
                    </div>
                  </div>
                ))}
              </dl>
              <Section icon={ListChecks} title="Roles and responsibilities" items={info?.responsibilities} />
              <Section icon={CircleCheck} title="Requirements" items={info?.requirements} />
              <Section icon={GraduationCap} title="Qualification" items={info?.qualification} />
              <Section icon={Gift} title="Perks and benefits" items={perks.map(([t, d]) => `${t}: ${d}`)} />
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button type="button" className="btn" onClick={() => apply(open)}>Apply now</button>
                <a className="font-bold underline" href={`mailto:${email}?subject=${encodeURIComponent("Application: " + open.title)}`}>Apply by email</a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
