export default function JobCard({ job }) {
  return (
    <article className="card job">
      <div className="job-top">
        <h4>{job.title}</h4>
        <span className="match">{job.match}% match</span>
      </div>
      <div className="job-client">
        {job.client} <span className="verified">✓ Verified</span>
      </div>
      <div className="job-price">{job.price}</div>
      <div className="tags">
        {job.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
      </div>
      <div className="job-foot">
        <span className="muted-xs">{job.proposals} proposals • {job.posted}</span>
        <button className="btn-bid" type="button">Bid • {job.connects} connects</button>
      </div>
    </article>
  );
}
