const color = (s) =>
  s==="Offer Received" ? "var(--good)" :
  s==="Rejected" ? "var(--bad)" :
  s==="Interview Completed" ? "var(--warn)" :
  "var(--accent)";

export default function StatusBadge({status}) {
  return (
    <span className="badge">
      <span className="statusDot" style={{background:color(status)}}></span>
      {status}
    </span>
  );
}
