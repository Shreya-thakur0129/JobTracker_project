import StatusBadge from "./StatusBadge";
import { STATUSES } from "../utils/constants";

export default function JobList({items,onUpdate,onRemove}) {
  return (
    <div className="card">
      <table className="table" role="table" aria-label="Applications">
        <thead>
          <tr>
            <th>Role</th>
            <th>Company</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map(j=>
            <tr key={j.id} className="rowCard">
              <td>{j.role}</td>
              <td>{j.company}</td>
              <td><StatusBadge status={j.status} /></td>
              <td className="row">
                <select value={j.status} onChange={e=>onUpdate(j.id,{status:e.target.value})} className="select">
                  {STATUSES.map(s=><option key={s} value={s}>{s}</option>)}
                </select>
                <button className="btn" onClick={()=>onRemove(j.id)}>Delete</button>
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
