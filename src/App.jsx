import { Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./components/AppLayout.jsx";
import FreelancerDashboard from "./pages/FreelancerDashboard.jsx";
import FindJobs from "./pages/FindJobs.jsx";
import JobDetails from "./pages/JobDetails.jsx";
import Placeholder from "./pages/Placeholder.jsx";

// Add each new screen as a new <Route> inside AppLayout.
export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<FreelancerDashboard />} />
        <Route path="/find-jobs" element={<FindJobs />} />
        <Route path="/find-jobs/:id" element={<JobDetails />} />
        <Route path="/my-contracts" element={<Placeholder title="My Contracts" />} />
        <Route path="/wallet" element={<Placeholder title="Wallet" />} />
        <Route path="/messages" element={<Placeholder title="Messages" />} />
        <Route path="*" element={<Placeholder title="Page not found" />} />
      </Route>
    </Routes>
  );
}
