import { useMemo, useState } from "react";
import Topbar from "../components/Topbar.jsx";
import FiltersPanel from "../components/FiltersPanel.jsx";
import FindJobCard from "../components/FindJobCard.jsx";
import { jobs, sortTabs, MAX_BUDGET } from "../data/findJobsData.js";
import "../styles/find-jobs.css";

const emptyFilters = { type: [], level: [], client: [] };

export default function FindJobs() {
  const [filters, setFilters] = useState(emptyFilters);
  const [budget, setBudget] = useState(MAX_BUDGET);
  const [sort, setSort] = useState("all");
  const [search, setSearch] = useState("");

  const toggle = (group, value) =>
    setFilters((f) => ({
      ...f,
      [group]: f[group].includes(value) ? f[group].filter((v) => v !== value) : [...f[group], value],
    }));

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = jobs.filter((j) => {
      if (filters.type.length && !filters.type.includes(j.type)) return false;
      if (filters.level.length && !filters.level.includes(j.level)) return false;
      if (filters.client.length && !filters.client.every((c) => j[c])) return false;
      if (j.budget > budget) return false;
      if (q && !(j.title + " " + j.client + " " + j.tags.join(" ")).toLowerCase().includes(q)) return false;
      return true;
    });
    if (sort === "best") list = [...list].sort((a, b) => b.match - a.match);
    if (sort === "newest") list = [...list].sort((a, b) => a.postedHours - b.postedHours);
    if (sort === "budget") list = [...list].sort((a, b) => b.budget - a.budget);
    return list;
  }, [filters, budget, sort, search]);

  return (
    <>
      <Topbar
        title="Find Jobs"
        subtitle={`${visible.length} jobs match your skills.`}
        search={search}
        onSearch={setSearch}
      />

      <div className="find-layout">
        <FiltersPanel filters={filters} onToggle={toggle} budget={budget} onBudget={setBudget} />

        <section className="find-results">
          <div className="pills">
            {sortTabs.map((t) => (
              <button
                key={t.key}
                type="button"
                className={"pill" + (sort === t.key ? " active" : "")}
                onClick={() => setSort(t.key)}
              >
                {t.label}
              </button>
            ))}
          </div>

          {visible.length === 0 ? (
            <div className="card empty">No jobs match these filters.</div>
          ) : (
            visible.map((j) => <FindJobCard key={j.id} job={j} />)
          )}
        </section>
      </div>
    </>
  );
}
