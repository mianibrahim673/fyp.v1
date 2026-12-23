export default function JobHero({ job }) {
  return (
    <section className="jd-hero">
      <span className="jd-badge">{job.category}</span>
      <h2>{job.heroTitle}</h2>
      <div className="jd-price">{job.priceLine}</div>
      <p>
        Delivery in {job.delivery} • {job.levelText} • {job.proposals} proposals • Posted {job.posted}
      </p>
    </section>
  );
}
