"use client";
import { useState, useEffect } from "react";

export default function Dashboard() {
  const [projects, setProjects] = useState([]);
  const [users, setUsers] = useState([]);
  const [role, setRole] = useState("manager");
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    title: "",
    project_id: "",
    assignee_id: "",
    type: "task",
    priority: 3,
    status: "open",
  });
  const userId = role === "manager" ? "1" : "2";

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/projects", {
        headers: { "X-User-Role": role, "X-User-Id": userId },
      });
      setProjects(await res.json());
      if (role === "manager") {
        const uRes = await fetch("http://localhost:8000/api/users");
        setUsers(await uRes.json());
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [role]);

  const handleCreate = async (e: any) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await fetch("http://localhost:8000/api/issues", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-User-Role": "manager",
        },
        body: JSON.stringify(form),
      });
      setShowForm(false);
      await fetchData();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-10 bg-slate-50 min-h-screen font-sans text-slate-900">
      <div className="flex justify-between items-center mb-10 border-b-4 border-slate-900 pb-6">
        <h1 className="text-4xl font-black italic tracking-tighter uppercase">
          Project Tracker
        </h1>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="p-2 border-4 border-slate-900 rounded-xl font-black uppercase text-xs">
          <option value="manager">Manager Mode</option>
          <option value="engineer">Engineer Mode</option>
        </select>
      </div>

      {role === "manager" && (
        <button
          onClick={() => setShowForm(!showForm)}
          className="mb-8 px-6 py-3 bg-blue-600 text-white rounded-xl font-black uppercase text-xs shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          {showForm ? "✕ Close Form" : "+ Create New Issue"}
        </button>
      )}

      {showForm && (
        <form
          onSubmit={handleCreate}
          className="mb-10 p-8 bg-white border-4 border-slate-900 rounded-3xl grid grid-cols-1 md:grid-cols-3 gap-4 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <input
            type="text"
            placeholder="Issue Title"
            className="border-2 p-3 rounded-xl"
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <select
            className="border-2 p-3 rounded-xl"
            onChange={(e) => setForm({ ...form, project_id: e.target.value })}
            required>
            <option value="">Select Project</option>
            {projects.map((p: any) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
          <select
            className="border-2 p-3 rounded-xl"
            onChange={(e) => setForm({ ...form, assignee_id: e.target.value })}
            required>
            <option value="">Assign Engineer</option>
            {users.map((u: any) => (
              <option key={u.id} value={u.id}>
                {u.name}
              </option>
            ))}
          </select>
          <button
            type="submit"
            disabled={isSubmitting}
            className="md:col-span-3 py-3 rounded-xl font-black uppercase bg-slate-900 text-white">
            {isSubmitting ? "Adding Issue..." : "Submit Issue"}
          </button>
        </form>
      )}
      {loading ? (
        <div className="text-center font-black animate-pulse">
          FETCHING PROJECTS...
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((p: any) => (
            <div
              key={p.id}
              className="bg-white border-4 border-slate-900 p-6 rounded-3xl shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
              {/* Project Status Badge */}
              <span className="text-[10px] font-black uppercase px-2 py-1 bg-slate-900 text-white rounded-md mb-4 inline-block tracking-widest">
                {p.status}
              </span>
              <h2 className="text-2xl font-black mb-1 uppercase tracking-tight leading-none">
                {p.name}
              </h2>
              <p className="text-sm font-bold text-slate-400 mb-6 italic">
                Manager: {p.manager?.name}
              </p>
              <a
                href={`/report/${p.id}`}
                className="block text-center py-3 bg-blue-600 text-white rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-slate-900 transition-all">
                View Report
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
