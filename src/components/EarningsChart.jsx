export default function EarningsChart({ data, total }) {
  return (
    <section className="card panel">
      <div className="panel-head">
        <h3>7-Day Earnings</h3>
        <span className="earn-total">{total}</span>
      </div>
      <div className="bars">
        {data.map((d) => (
          <div className="bar-col" key={d.day}>
            <div className="bar-track">
              <div className={"bar" + (d.highlight ? " hl" : "")} style={{ height: `${d.value}%` }} />
            </div>
            <span className="bar-label">{d.day}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
