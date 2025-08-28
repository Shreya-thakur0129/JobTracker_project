const K = "jobs:v1";
const S = "session:v1";

export const readJobs = () => {
  try { return JSON.parse(localStorage.getItem(K) || "[]"); } catch { return []; }
};
export const writeJobs = (v) => localStorage.setItem(K, JSON.stringify(v));

export const readSession = () => {
  try { return JSON.parse(localStorage.getItem(S) || "null"); } catch { return null; }
};
export const writeSession = (v) => localStorage.setItem(S, JSON.stringify(v));
export const clearSession = () => localStorage.removeItem(S);
