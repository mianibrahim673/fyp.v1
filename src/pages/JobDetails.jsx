import { Link, useParams } from "react-router-dom";
import Topbar from "../components/Topbar.jsx";
import JobHero from "../components/JobHero.jsx";
import ClientCard from "../components/ClientCard.jsx";
import ScopeMilestones from "../components/ScopeMilestones.jsx";
import ProposalForm from "../components/ProposalForm.jsx";
import { getJobDetails } from "../data/jobDetailsData.js";
import "../styles/job-details.css";

export default function JobDetails() {
  const { id } = useParams();
  const job = getJobDetails(id);

  if (!job) {
    return (
      <div className="placeholder">
        <h1>Job not found</h1>
        <p className="muted"><Link to="/find-jobs" className="link-sm">← Back to Find Jobs</Link></p>
      </div>
    );
  }

  return (
    <>
      <Topbar title="Job Details" subtitle="" />
      <div className="jd-layout">
        <div className="jd-main">
          <JobHero job={job} />
          <ClientCard client={job.client} verified={job.paymentVerified} />
          <ScopeMilestones requirements={job.requirements} milestones={job.milestones} />
        </div>
        <ProposalForm key={job.id} job={job} />
      </div>
    </>
  );
}
