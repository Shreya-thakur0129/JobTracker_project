import { create } from "zustand";
import { nanoid } from "nanoid";
import { readJobs, writeJobs } from "../utils/storage";
import { STATUSES } from "../utils/constants";

const sort = (a,b) => new Date(b.updatedAt) - new Date(a.updatedAt);

export const useJobs = create((set,get)=>({
  jobs: readJobs().sort(sort),
  query: "",
  status: "",
  add: (role, company, status) => {
    const now = new Date().toISOString();
    const j = { id: nanoid(), role, company, status, createdAt: now, updatedAt: now };
    const jobs = [j, ...get().jobs];
    writeJobs(jobs);
    set({ jobs: jobs.sort(sort) });
  },
  update: (id, patch) => {
    const jobs = get().jobs.map(x => 
      x.id === id ? { ...x, ...patch, updatedAt: new Date().toISOString() } : x
    );
    writeJobs(jobs);
    set({ jobs: jobs.sort(sort) });
  },
  remove: (id) => {
    const jobs = get().jobs.filter(x => x.id !== id);
    writeJobs(jobs);
    set({ jobs });
  },
  setQuery: (q)=> set({ query:q }),
  setStatus: (s)=> set({ status:s }),
  filtered: ()=> {
    const {jobs,query,status} = get();
    const q = query.trim().toLowerCase();
    return jobs.filter(j=>{
      const m1 = !q || j.role.toLowerCase().includes(q) || j.company.toLowerCase().includes(q);
      const m2 = !status || j.status===status;
      return m1 && m2;
    });
  },
  stats: ()=> {
    const m = new Map(STATUSES.map(s=>[s,0]));
    get().jobs.forEach(j=> m.set(j.status,(m.get(j.status)||0)+1));
    return Object.fromEntries(m);
  }
}));
