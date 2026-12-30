"use client";
import { useState } from "react";

const FILTERS = [
  ["department", "Department", "All departments"],
  ["type", "Job type", "All job types"],
  ["mode", "Work mode", "All modes"],
  ["experience", "Experience", "Any experience"],
];
const box = "w-full rounded-xl border border-[#1e263d] bg-[#fff] px-4 py-3 text-[#1e263d]";

export default function CareerBoard({ roles, email }) {
  const [query, setQuery] = useState("");
  const [picked, setPicked] = useState({});
  const unique = (key) => [...new Set(roles.map((r) => r[key]))];
  const q = query.trim().toLowerCase();
  const shown = roles.filter(
    (r) =>
      FILTERS.every(([k]) => !picked[k] || r[k] === picked[k]) &&
      (!q || `${r.title} ${r.summary} ${r.department} ${r.location}`.toLowerCase().includes(q))
  );
  const stats = [
    [roles.length, "Open positions"],
    [unique("department").length, "Departments"],
    [roles.filter((r) => r.mode === "On-site").length, "On-site roles"],
    [roles.filter((r) => r.mode === "Hybrid").length, "Hybrid roles"],
  ];
  const clear = () => {
    setPicked({});
    setQuery("");
  };

  return (
    <>
      <ul className="m-0 mb-6 grid list-none grid-cols-2 gap-4 p-0 lg:grid-cols-4">
        {stats.map(([n, label]) => (
          <li key={label} className="rounded-2xl border border-[#1e263d] border-t-4 border-t-[#f8b50e] bg-[#fff] px-5 py-4">
            <b className="block text-3xl text-[#1e263d]">{n}</b>
            {label}
          </li>
        ))}
      </ul>

      <div className="grid items-start gap-6 lg:grid-cols-[280px_1fr]">
        <aside className="rounded-2xl border border-[#1e263d] border-t-4 border-t-[#f8b50e] bg-[#fff] p-5 lg:sticky lg:top-24" aria-label="Filter openings">
          <div className="flex items-center justify-between">
            <h3 className="!m-0 !text-xl">Filters</h3>
            <button type="button" onClick={clear} className="font-bold text-[#8a6100]">Clear all</button>
          </div>
          {FILTERS.map(([key, label, all]) => (
            <label key={key} className="mt-4 block border-t border-[#1e263d] pt-4 font-bold text-[#1e263d]">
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
              <li key={r.id} className="overflow-hidden rounded-2xl border border-[#1e263d] border-l-4 border-l-[#f8b50e] bg-[#fff] flex flex-col">
                <h3 className="!m-0 px-4 pt-4 !text-lg !text-[#1e263d]">{r.title}</h3>
                <div className="flex flex-1 flex-col p-4 pt-2">
                <p className="mb-3 mt-0 text-sm">{r.summary}</p>
                <dl className="m-0 grid gap-px overflow-hidden rounded-xl border border-[#1e263d] bg-[#1e263d]/30 mt-auto grid-cols-2">
                  {[
                    ["Department", r.department],
                    ["Job type", r.type],
                    ["Experience", r.experience],
                    ["Location", r.location],
                    ["Work mode", r.mode],
                  ].map(([term, value]) => (
                    <div key={term} className="bg-[#fff] px-3 py-2">
                      <dt className="text-xs">{term}</dt>
                      <dd className="m-0 text-sm font-bold text-[#1e263d]">{value}</dd>
                    </div>
                  ))}
                  <div className="bg-[#fff]" />
                </dl>
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <a className="btn justify-center !px-2 !py-2 !text-sm" href={`mailto:${email}?subject=${encodeURIComponent("Application: " + r.title)}`}>
                    Apply by email
                  </a>
                  <a className="rounded-xl border-2 border-[#1e263d] px-2 py-2 text-center text-sm font-bold text-[#1e263d]" href="#enquiry">
                    Send enquiry
                  </a>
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
    </>
  );
}
