import { useState } from "react";
import { CONNECTS_BALANCE } from "../data/jobDetailsData.js";

export default function ProposalForm({ job }) {
  const [bid, setBid] = useState(job.defaultBid);
  const [delivery, setDelivery] = useState(job.delivery);
  const [letter, setLetter] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const draftWithAI = () => {
    setLetter(
      `Hi ${job.client}, I have built several projects using ${job.tags.join(", ")} and I'd love to help with "${job.title}". ` +
      `I can deliver in ${delivery} and will share progress at every milestone. Let's talk about the details!`
    );
    setError("");
  };

  const submit = (e) => {
    e.preventDefault();
    const amount = Number(String(bid).replace(/[^0-9.]/g, ""));
    if (!amount) return setError("Please enter a valid bid amount.");
    if (!delivery.trim()) return setError("Please enter a delivery time.");
    if (letter.trim().length < 20) return setError("Please write a cover letter (at least 20 characters).");
    if (job.connects > CONNECTS_BALANCE) return setError("Not enough connects.");
    setError("");
    setSent(true); // TODO: send to your backend here
  };

  if (sent) {
    return (
      <aside className="card jd-form">
        <h3>Proposal sent ✅</h3>
        <p className="jd-sent">
          Your bid of <b>{bid}</b> for “{job.title}” was submitted. {job.connects} connects were used, so you have{" "}
          {CONNECTS_BALANCE - job.connects} left.
        </p>
      </aside>
    );
  }

  return (
    <aside className="card jd-form">
      <h3>Submit a proposal</h3>

      <button type="button" className="jd-ai-btn" onClick={draftWithAI}>Draft with AI</button>

      <form onSubmit={submit}>
        <label className="jd-label" htmlFor="bid">Your bid</label>
        <input id="bid" className="jd-input" value={bid} onChange={(e) => setBid(e.target.value)} />

        <label className="jd-label" htmlFor="delivery">Delivery time</label>
        <input id="delivery" className="jd-input" value={delivery} onChange={(e) => setDelivery(e.target.value)} />

        <label className="jd-label" htmlFor="letter">Cover letter</label>
        <textarea
          id="letter"
          className="jd-input jd-textarea"
          value={letter}
          onChange={(e) => setLetter(e.target.value)}
          placeholder={`Hi ${job.client}, I have built three fintech dashboards in React and...`}
        />

        {error && <div className="jd-error">{error}</div>}

        <button type="submit" className="jd-submit">Submit Proposal</button>
      </form>

      <div className="jd-connects">Uses {job.connects} connects • You have {CONNECTS_BALANCE}</div>
      <div className="jd-escrow">Funds are held in escrow until you deliver.</div>
    </aside>
  );
}
