
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Search, RefreshCw, Ticket } from "lucide-react";
import agentService from "../../services/agentService";

const statusStyle = {
  open: "bg-blue-50 text-blue-700",
  pending: "bg-amber-50 text-amber-700",
  in_progress: "bg-violet-50 text-violet-700",
  resolved: "bg-emerald-50 text-emerald-700",
  closed: "bg-slate-100 text-slate-600",
};

export default function AssignedTickets() {
  const [tickets, setTickets] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadTickets() {
    try {
      setError("");
      setTickets(await agentService.getTickets());
    } catch (err) {
      setError(err.message || "Unable to load tickets.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTickets();
  }, []);

  const filtered = tickets.filter((ticket) => {
    const matchesSearch = `${ticket.subject} ${ticket.description} ${ticket.id}`
      .toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (status === "all" || ticket.status === status);
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Assigned Tickets</h1>
          <p className="mt-1 text-sm text-slate-500">Manage and track your assigned customer requests.</p>
        </div>
        <button onClick={loadTickets} className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm hover:bg-slate-50">
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search tickets..." className="w-full rounded-lg border border-slate-200 py-2 pl-10 pr-3 outline-none focus:border-emerald-500" />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="rounded-lg border border-slate-200 px-3 py-2">
          <option value="all">All statuses</option>
          <option value="open">Open</option>
          <option value="pending">Pending</option>
          <option value="in_progress">In progress</option>
          <option value="resolved">Resolved</option>
          <option value="closed">Closed</option>
        </select>
      </div>

      {error && <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700">{error}</p>}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {loading ? (
          <p className="p-8 text-center text-slate-500">Loading tickets...</p>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center">
            <Ticket className="mx-auto text-slate-300" size={34} />
            <p className="mt-3 font-medium text-slate-700">No tickets found</p>
            <p className="mt-1 text-sm text-slate-500">Assigned tickets will appear here.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filtered.map((ticket) => (
              <Link key={ticket.id} to={`/agent/tickets/${ticket.id}`} className="flex flex-wrap items-center justify-between gap-4 p-5 hover:bg-slate-50">
                <div className="min-w-0">
                  <p className="font-semibold text-slate-900">#{ticket.id} · {ticket.subject}</p>
                  <p className="mt-1 line-clamp-2 text-sm text-slate-500">{ticket.description}</p>
                  <p className="mt-2 text-xs text-slate-400">
                    Created {ticket.created_at ? new Date(ticket.created_at).toLocaleString() : "—"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyle[ticket.status] || "bg-slate-100 text-slate-600"}`}>
                    {ticket.status?.replace("_", " ") || "Unknown"}
                  </span>
                  <span className="text-xs font-medium capitalize text-slate-500">{ticket.priority}</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
