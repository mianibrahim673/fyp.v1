import { NavLink } from "react-router-dom";
import { freelancer } from "../data/freelancerDashboardData.js";

const links = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/find-jobs", label: "Find Jobs" },
  { to: "/my-contracts", label: "My Contracts" },
  { to: "/wallet", label: "Wallet" },
  { to: "/messages", label: "Messages" },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <span className="brand-mark">S</span>
        <span className="brand-name">
          SkillNexus<span className="brand-ai">.ai</span>
        </span>
      </div>

      <nav className="nav">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} className={({ isActive }) => "nav-item" + (isActive ? " active" : "")}>
            <span className="nav-dot" />
            {l.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-user">
        <span className="avatar sm">{freelancer.initials}</span>
        <div>
          <div className="su-name">{freelancer.name}</div>
          <div className="su-role">{freelancer.role}</div>
        </div>
      </div>
    </aside>
  );
}
