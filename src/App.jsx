import { useState, useEffect } from "react";
import "./App.css";

const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];

export default function App() {
  const [jobs, setJobs] = useState(() => {
    const saved = localStorage.getItem("jobs");
    return saved ? JSON.parse(saved) : [];
  });
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem("jobs", JSON.stringify(jobs));
  }, [jobs]);

  const addJob = (e) => {
    e.preventDefault();
    if (!company.trim() || !role.trim()) return;
    const job = {
      id: Date.now(),
      company: company.trim(),
      role: role.trim(),
      status: "Applied",
      notes: "",
      date: new Date().toLocaleDateString(),
    };
    setJobs([job, ...jobs]);
    setCompany("");
    setRole("");
  };

  const updateStatus = (id, status) =>
    setJobs(jobs.map((j) => (j.id === id ? { ...j, status } : j)));

  const updateNotes = (id, notes) =>
    setJobs(jobs.map((j) => (j.id === id ? { ...j, notes } : j)));

  const removeJob = (id) => setJobs(jobs.filter((j) => j.id !== id));

  const visible =
    filter === "All" ? jobs : jobs.filter((j) => j.status === filter);

  return (
    <div className="app">
      <h1>Job Tracker</h1>

      <form className="form" onSubmit={addJob}>
        <input
          placeholder="Company"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
        <input
          placeholder="Role"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <div className="filters">
        {["All", ...STATUSES].map((s) => (
          <button
            key={s}
            className={filter === s ? "active" : ""}
            onClick={() => setFilter(s)}
          >
            {s}
          </button>
        ))}
      </div>

      {visible.length === 0 && <p className="empty">No jobs here yet.</p>}

      {visible.map((job) => (
        <div className="card" key={job.id}>
          <div>
            <h3>{job.role}</h3>
            <p>
              {job.company} · {job.date}
            </p>
          </div>
          <div className="actions">
            <select
              value={job.status}
              onChange={(e) => updateStatus(job.id, e.target.value)}
            >
              {STATUSES.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            <button className="delete" onClick={() => removeJob(job.id)}>
              ✕
            </button>
          </div>
          <textarea
            className="notes"
            placeholder="Notes (contact, link, interview date...)"
            value={job.notes || ""}
            onChange={(e) => updateNotes(job.id, e.target.value)}
          />
        </div>
      ))}
    </div>
  );
}