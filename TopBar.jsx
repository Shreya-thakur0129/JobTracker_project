export default function TopBar({user,onLogout}) {
  return (
    <header className="header" role="banner">
      <div className="nav container">
        <div className="logo">Job Tracker</div>
        <nav className="row" aria-label="Primary">
          <span>{user?.email}</span>
          <button className="btn" onClick={onLogout}>Sign out</button>
        </nav>
      </div>
    </header>
  );
}
