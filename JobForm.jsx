import { useState } from "react";
import { STATUSES } from "../utils/constants";

export default function JobForm({onAdd}) {
  const [role,setRole] = useState("");
  const [company,setCompany] = useState("");
  const [status,setStatus] = useState(STATUSES[0]);

  return (
    <form onSubmit={e=>{e.preventDefault();onAdd(role,company,status);setRole("");setCompany("");}} className="card">
      <h2 style={{marginTop:0}}>Add Application</h2>
      <div className="grid cols-3">
        <div>
          <label htmlFor="role">Job role</label>
          <input id="role" className="input" value={role} onChange={e=>setRole(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="company">Company</label>
          <input id="company" className="input" value={company} onChange={e=>setCompany(e.target.value)} required />
        </div>
        <div>
          <label htmlFor="status">Status</label>
          <select id="status" className="select" value={status} onChange={e=>setStatus(e.target.value)}>
            {STATUSES.map(s=><option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>
      <div style={{marginTop:12}}>
        <button className="btn primary">Add</button>
      </div>
    </form>
  );
}
