import { useState } from "react";

export default function ScopeMilestones({ requirements, milestones }) {
  const [active, setActive] = useState(0);

  return (
    <section className="card jd-scope">
      <h3>Scope &amp; Milestones</h3>

      <div className="jd-req">
        {requirements.map((r) => <div key={r}>{r}</div>)}
      </div>

      <div className="jd-milestones">
        {milestones.map((m, i) => (
          <button
            type="button"
            key={m.title}
            className={"jd-ms" + (i === active ? " active" : "")}
            onClick={() => setActive(i)}
          >
            <span className="jd-ms-title">{String(i + 1).padStart(2, "0")}. {m.title}</span>
            <span className="jd-ms-meta">${m.amount.toLocaleString()} • {m.duration}</span>
          </button>
        ))}
      </div>
    </section>
  );
}
