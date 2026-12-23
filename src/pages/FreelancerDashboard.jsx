import { Link } from "react-router-dom";
import Topbar from "../components/Topbar.jsx";
import HeroBanner from "../components/HeroBanner.jsx";
import StatCard from "../components/StatCard.jsx";
import ActiveContracts from "../components/ActiveContracts.jsx";
import EarningsChart from "../components/EarningsChart.jsx";
import JobCard from "../components/JobCard.jsx";
import { freelancer, stats, contracts, earnings, recommendedJobs } from "../data/freelancerDashboardData.js";

export default function FreelancerDashboard() {
  return (
    <>
      <Topbar name={freelancer.firstName} />
      <HeroBanner />

      <div className="stats-grid">
        {stats.map((s) => <StatCard key={s.label} {...s} />)}
      </div>

      <div className="two-col">
        <ActiveContracts contracts={contracts} />
        <EarningsChart data={earnings} total="$1,240" />
      </div>

      <div className="section-head">
        <h3>Recommended for you</h3>
        <Link to="/find-jobs" className="link-sm">See all jobs →</Link>
      </div>
      <div className="jobs-grid">
        {recommendedJobs.map((j) => <JobCard key={j.title} job={j} />)}
      </div>
    </>
  );
}
