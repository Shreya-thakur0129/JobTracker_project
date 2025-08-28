import { STATUSES } from "../utils/constants";

export default function SearchFilter({query,setQuery,status,setStatus}) {
  return (
    <section className="card" aria-label="Search and filter">
      <div className="grid cols-3">
        <div>
          <label htmlFor="search">Search</label>
          <input
            id="search"
            className="input"
            placeholder="Company or role"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="fStatus">Status</label>
          <select id="fStatus" className="select" value={status} onChange={e=>setStatus(e.target.value)}>
            <option value="">All</option>
            {STATUSES.map(s=><option key={s} value={s}>{s}</option>)}
          </select>
        </div>
      </div>
    </section>
  );
}
