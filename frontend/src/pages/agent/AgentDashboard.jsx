
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  Inbox, MessageSquare, Ticket, CheckCircle,
  Clock, RefreshCw, ArrowRight,
} from "lucide-react";
import useAuth from "../../hooks/useAuth";
import agentService from "../../services/agentService";

export default function AgentDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadDashboard() {
    try {
      setError("");
      const data = await agentService.getDashboard();
      setStats(data);
    } catch (err) {
      setError(err.message || "Unable to load dashboard.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDashboard();
  }, []);

  const cards = [
    { label: "Assigned Tickets", value: stats?.assigned_tickets ?? 0, icon: Ticket },
    { label: "Open Tickets", value: stats?.open_tickets ?? 0, icon: Clock },
    { label: "Resolved Tickets", value: stats?.resolved_tickets ?? 0, icon: CheckCircle },
    { label: "Open Conversations", value: stats?.open_conversations ?? 0, icon: MessageSquare },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-emerald-600">
            AGENT WORKSPACE
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Welcome back, {user?.full_name || "Agent"}!
          </h1>
          <p className="mt-2 text-slate-500">
            Here's your customer support activity.
          </p>
        </div>
        <button
          onClick={loadDashboard}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium hover:bg-slate-50"
        >
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-slate-500">
          Loading dashboard...
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map(({ label, value, icon: Icon }) => (
            <div key={label} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <Icon size={22} />
              </div>
              <p className="mt-5 text-sm text-slate-500">{label}</p>
              <h2 className="mt-1 text-3xl font-bold text-slate-900">{value}</h2>
            </div>
          ))}
        </div>
      )}

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Your Workspace</h2>
          <div className="mt-5 space-y-3">
            <Link to="/agent/inbox" className="flex items-center justify-between rounded-xl border border-slate-100 p-4 hover:bg-slate-50">
              <span className="flex items-center gap-3">
                <Inbox className="text-emerald-600" />
                <span>
                  <span className="block font-semibold text-slate-800">Team Inbox</span>
                  <span className="text-xs text-slate-500">Claim available conversations</span>
                </span>
              </span>
              <ArrowRight size={18} className="text-slate-400" />
            </Link>
            <Link to="/agent/tickets" className="flex items-center justify-between rounded-xl border border-slate-100 p-4 hover:bg-slate-50">
              <span className="flex items-center gap-3">
                <Ticket className="text-emerald-600" />
                <span>
                  <span className="block font-semibold text-slate-800">My Tickets</span>
                  <span className="text-xs text-slate-500">Manage your assigned tickets</span>
                </span>
              </span>
              <ArrowRight size={18} className="text-slate-400" />
            </Link>
            <Link to="/agent/conversations" className="flex items-center justify-between rounded-xl border border-slate-100 p-4 hover:bg-slate-50">
              <span className="flex items-center gap-3">
                <MessageSquare className="text-emerald-600" />
                <span>
                  <span className="block font-semibold text-slate-800">Conversations</span>
                  <span className="text-xs text-slate-500">Reply to your customers</span>
                </span>
              </span>
              <ArrowRight size={18} className="text-slate-400" />
            </Link>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-bold text-slate-900">Ticket Overview</h2>
          <div className="mt-5 space-y-4">
            {[
              ["Pending", stats?.pending_tickets ?? 0],
              ["In Progress", stats?.in_progress_tickets ?? 0],
              ["Resolved", stats?.resolved_tickets ?? 0],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-sm text-slate-600">{label}</span>
                <span className="font-bold text-slate-900">{value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
