// Works for any screen. Pass title/subtitle, or just `name` for the dashboard greeting.
// subtitle="" hides the subtitle. Optional: search + onSearch make the search box controlled.
export default function Topbar({ name, title, subtitle, search, onSearch }) {
  const heading = title ?? `Welcome back, ${name}`;
  const sub = subtitle ?? "Here is your freelance workspace for today.";
  const searchProps = onSearch ? { value: search, onChange: (e) => onSearch(e.target.value) } : {};

  return (
    <header className="topbar">
      <div>
        <h1>{heading}</h1>
        {sub && <p className="muted">{sub}</p>}
      </div>
      <div className="topbar-actions">
        <input className="search" type="search" placeholder="Search jobs, courses, people" {...searchProps} />
        <button className="btn-ai" type="button">AI</button>
        <button className="icon-btn" type="button" aria-label="Notifications">
          <span className="icon-dot" />
          <span className="notif" />
        </button>
        <span className="avatar">AK</span>
      </div>
    </header>
  );
}
