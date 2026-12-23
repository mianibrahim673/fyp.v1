export default function FindJobCard({ job }) {
  return (
    <article className="card fj-card">
      <div className="fj-top">
        <h4>{job.title}</h4>
        <span className="match">{job.match}% match</span>
      </div>
      <div className="fj-client">
        {job.client}
        {job.paymentVerified && <span className="verified">✓ Verified</span>}
      </div>
      <div className="fj-price">{job.price}</div>
      <div className="tags">
        {job.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
      </div>
      <div className="fj-foot">
        <span className="muted-xs">{job.proposals} proposals • {job.posted}</span>
        <button className="btn-bid" type="button">Bid • {job.connects} connects</button>
      </div>
    </article>
  );
}
