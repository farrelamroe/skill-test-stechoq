"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";

export default function ReportPage() {
  const { id } = useParams();
  const router = useRouter();
  const [data, setData] = useState<any>(null);
  const [updatingId, setUpdatingId] = useState<number | null>(null);

  const currentRole = "engineer";
  const currentUserId = "2";

  const loadData = async () => {
    const res = await fetch(`http://localhost:8000/api/projects/${id}`);
    setData(await res.json());
  };

  useEffect(() => {
    loadData();
  }, [id]);

  const handleUpdate = async (issueId: number, hours: number) => {
    const add = prompt("Tambah jam kerja (angka):");
    const status = prompt("Update Status (open / in progress / done):");
    if (!add || !status) return;

    setUpdatingId(issueId);
    try {
      await fetch(`http://localhost:8000/api/issues/${issueId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          "X-User-Role": currentRole,
          "X-User-Id": currentUserId,
        },
        body: JSON.stringify({
          working_hours: hours + parseInt(add),
          status: status.toLowerCase(),
        }),
      });
      await loadData();
    } finally {
      setUpdatingId(null);
    }
  };

  if (!data)
    return (
      <div className="p-20 text-center font-black animate-spin text-4xl">
        ⌛
      </div>
    );

  return (
    <div className="p-10 bg-white min-h-screen text-slate-900 font-sans">
      <div className="max-w-5xl mx-auto">
        <header className="mb-12 border-b-8 border-slate-900 pb-6 flex justify-between items-end">
          <div>
            <h1 className="text-5xl font-black uppercase italic tracking-tighter">
              {data.name}
            </h1>
            <p className="font-bold text-blue-600 uppercase">
              Status Proyek: {data.status}
            </p>
          </div>
          <button
            onClick={() => router.back()}
            className="text-xs font-black uppercase border-4 border-slate-900 px-6 py-2 rounded-xl hover:bg-slate-900 hover:text-white transition-all shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none">
            ← Back
          </button>
        </header>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-4 border-slate-900">
            <thead className="bg-slate-900 text-white uppercase text-[10px] tracking-widest">
              <tr>
                <th className="p-4">Issue Title</th>
                <th className="p-4">Assignee</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-right">Hours</th>
                <th className="p-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="font-bold text-sm divide-y-4 divide-slate-100">
              {data.issues?.map((issue: any) => (
                <tr
                  key={issue.id}
                  className={
                    updatingId === issue.id ? "opacity-40 animate-pulse" : ""
                  }>
                  <td className="p-4 border-r-2 border-slate-100">
                    {issue.title}
                  </td>
                  <td className="p-4 text-slate-400 border-r-2 border-slate-100">
                    {issue.assignee?.name || "Unassigned"}
                  </td>
                  {/* Issue Status Column */}
                  <td className="p-4 border-r-2 border-slate-100">
                    <span
                      className={`px-2 py-1 rounded text-[10px] uppercase font-black ${
                        issue.status === "done"
                          ? "bg-green-100 text-green-700"
                          : issue.status === "in progress"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-slate-100 text-slate-500"
                      }`}>
                      {issue.status}
                    </span>
                  </td>
                  <td className="p-4 text-right font-mono text-blue-600 border-r-2 border-slate-100">
                    {issue.working_hours} hrs
                  </td>
                  <td className="p-4 text-center">
                    {String(issue.assignee_id) === String(currentUserId) && (
                      <button
                        onClick={() =>
                          handleUpdate(issue.id, issue.working_hours)
                        }
                        className="bg-slate-900 text-white px-4 py-2 rounded-lg text-[10px] font-black uppercase">
                        Update
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot className="bg-slate-50 border-t-4 border-slate-900">
              <tr>
                <td
                  colSpan={3}
                  className="p-6 text-right font-black uppercase tracking-widest text-xs">
                  Total Project Hours
                </td>
                <td className="p-6 text-right text-2xl font-black text-slate-900 italic">
                  {data.issues?.reduce(
                    (acc: number, curr: any) => acc + curr.working_hours,
                    0,
                  )}{" "}
                  HRS
                </td>
                <td></td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
    </div>
  );
}
