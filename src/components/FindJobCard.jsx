import { Link, useNavigate } from "react-router-dom";

export default function FindJobCard({ job }) {
  const navigate = useNavigate();
  const open = () => navigate(`/find-jobs/${job.id}`);

  return (
    <article className="card fj-card">
      <div className="fj-top">
        <h4><Link to={`/find-jobs/${job.id}`} className="fj-link">{job.title}</Link></h4>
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
        <button className="btn-bid" type="button" onClick={open}>Bid • {job.connects} connects</button>
      </div>
    </article>
  );
}
