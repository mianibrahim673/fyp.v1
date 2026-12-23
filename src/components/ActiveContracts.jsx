import { Link } from "react-router-dom";

export default function ActiveContracts({ contracts }) {
  return (
    <section className="card panel">
      <div className="panel-head">
        <h3>Active Contracts</h3>
        <Link to="/my-contracts" className="link-sm">All contracts →</Link>
      </div>
      <div className="contract-list">
        {contracts.map((c) => (
          <div className="contract" key={c.title}>
            <span className={`logo ${c.color}`}>{c.letter}</span>
            <div className="contract-info">
              <div className="contract-title">{c.title}</div>
              <div className="contract-meta">{c.meta}</div>
            </div>
            <div className="progress"><span style={{ width: `${c.progress}%` }} /></div>
            <span className="pct">{c.progress}%</span>
            <span className="amount">{c.amount}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
