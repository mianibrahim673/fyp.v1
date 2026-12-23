import { MAX_BUDGET } from "../data/findJobsData.js";

const groups = [
  { key: "type", title: "Job type", options: [["fixed", "Fixed price"], ["hourly", "Hourly"]] },
  { key: "level", title: "Experience", options: [["entry", "Entry"], ["intermediate", "Intermediate"], ["expert", "Expert"]] },
  { key: "client", title: "Client", options: [["paymentVerified", "Payment verified"], ["topRated", "Top rated"]] },
];

export default function FiltersPanel({ filters, onToggle, budget, onBudget }) {
  return (
    <aside className="card filters">
      <h3 className="filters-title">Filters</h3>

      {groups.map((g) => (
        <div className="filter-group" key={g.key}>
          <div className="filter-label">{g.title}</div>
          {g.options.map(([value, label]) => (
            <label className="check" key={value}>
              <input
                type="checkbox"
                checked={filters[g.key].includes(value)}
                onChange={() => onToggle(g.key, value)}
              />
              <span className="box" />
              {label}
            </label>
          ))}
        </div>
      ))}

      <div className="budget">
        <div className="budget-label">Budget up to ${budget.toLocaleString()}</div>
        <input
          type="range"
          min="0"
          max={MAX_BUDGET}
          step="100"
          value={budget}
          onChange={(e) => onBudget(Number(e.target.value))}
          style={{ "--fill": `${(budget / MAX_BUDGET) * 100}%` }}
        />
      </div>
    </aside>
  );
}
