import { useState } from "react";
import "../styles/dashboard.css";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

export default function Dashboard({ user }) {
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [jobs] = useState([
    { role: "Frontend Developer", company: "Google", source: "Naukri", status: "Applied", date: "2025-08-01" },
    { role: "Backend Engineer", company: "Amazon", source: "LinkedIn", status: "Interview Scheduled", date: "2025-08-05" },
    { role: "UI/UX Designer", company: "Microsoft", source: "Unstop", status: "Rejected", date: "2025-08-10" },
    { role: "SDE 1", company: "Infosys", source: "Naukri", status: "Offer Received", date: "2025-08-15" },
  ]);

  // Filtered jobs
  const filteredJobs = jobs.filter((job) => {
    return (
      (statusFilter === "All" || job.status === statusFilter) &&
      (job.role.toLowerCase().includes(query.toLowerCase()) ||
        job.company.toLowerCase().includes(query.toLowerCase()) ||
        job.source.toLowerCase().includes(query.toLowerCase()))
    );
  });

  // Status counts
  const statusCounts = jobs.reduce((acc, job) => {
    acc[job.status] = (acc[job.status] || 0) + 1;
    return acc;
  }, {});

  const data = {
    labels: Object.keys(statusCounts),
    datasets: [
      {
        data: Object.values(statusCounts),
        backgroundColor: ["#43cea2", "#185a9d", "#ff7675", "#fdcb6e", "#6c5ce7"],
        borderWidth: 2,
      },
    ],
  };

  // Stats row
  const total = jobs.length;
  const offers = statusCounts["Offer Received"] || 0;
  const interviews = statusCounts["Interview Scheduled"] || 0;
  const rejected = statusCounts["Rejected"] || 0;

  // Upcoming interviews
  const upcoming = jobs.filter((job) => job.status === "Interview Scheduled");

  return (
    <div className="app-container">
      <h2>Welcome, {user.username}</h2>

      {/* Stats Row */}
      <div className="stats-row">
        <div className="stat-box">Total: {total}</div>
        <div className="stat-box success">Offers: {offers}</div>
        <div className="stat-box warning">Interviews: {interviews}</div>
        <div className="stat-box danger">Rejected: {rejected}</div>
      </div>

      {/* Search & Filter */}
      <div className="search-filter">
        <input
          type="text"
          placeholder="Search by role, company, or source..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
          <option>All</option>
          <option>Applied</option>
          <option>Interview Scheduled</option>
          <option>Interview Completed</option>
          <option>Offer Received</option>
          <option>Rejected</option>
        </select>
      </div>

      {/* Dashboard Grid */}
      <div className="dashboard-grid">

        {/* Left - Jobs List */}
        <div className="glass-panel">
          <h3>My Applications</h3>
          {filteredJobs.map((job, i) => (
            <div key={i} className="job-card">
              <strong>{job.role}</strong> at <b>{job.company}</b>
              <br />
              <span>📌 Source: {job.source}</span>
              <br />
              <span className={`badge ${job.status.replace(" ", "").toLowerCase()}`}>
                {job.status}
              </span>
              <br />
              <span>📅 Applied: {job.date}</span>
            </div>
          ))}
        </div>

        {/* Right - Stats + Upcoming */}
        <div className="glass-panel">
          <h3>Progress Overview</h3>
          <div style={{ width: "250px", height: "250px", margin: "0 auto" }}>
            <Doughnut data={data} options={{ maintainAspectRatio: false }} />
          </div>

          <h3 style={{ marginTop: "2rem" }}>Upcoming Interviews</h3>
          {upcoming.length > 0 ? (
            upcoming.map((job, i) => (
              <div key={i} className="job-card">
                <strong>{job.role}</strong> at <b>{job.company}</b>
                <br />
                <span>📅 Scheduled on: {job.date}</span>
              </div>
            ))
          ) : (
            <p>No upcoming interviews</p>
          )}
        </div>
      </div>
    </div>
  );
}
