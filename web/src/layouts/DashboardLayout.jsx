import { Link, NavLink, Outlet } from 'react-router-dom';
import { PRODUCT_NAME } from '../config/brand.js';

// Use as a parent route. navItems: [{ to, label, end }]. actions appear on the right of the top bar.
export default function DashboardLayout({ title, navItems = [], actions }) {
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <Link to="/" className="brand">
          {PRODUCT_NAME}
        </Link>
        <nav aria-label="Dashboard">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className="nav-link">
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <div className="dashboard-main">
        <header className="topbar">
          <strong>{title}</strong>
          {actions && <div className="header-actions">{actions}</div>}
        </header>
        <main className="dashboard-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
