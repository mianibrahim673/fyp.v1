export default function ClientCard({ client, verified }) {
  return (
    <section className="card jd-client">
      <span className="jd-client-logo">{client.initials}</span>
      <div className="jd-client-info">
        <div className="jd-client-name">{client.name}</div>
        <div className="jd-client-meta">
          {verified && "Payment verified • "}
          {client.rating} rating • {client.jobsPosted} jobs posted
        </div>
      </div>
      {verified && <span className="verified big">✓ Verified</span>}
    </section>
  );
}
