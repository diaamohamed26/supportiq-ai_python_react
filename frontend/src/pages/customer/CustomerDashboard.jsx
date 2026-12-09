import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  MessageSquare,
  Ticket,
  BookOpen,
  Plus,
  ArrowRight,
  Clock,
  CheckCircle,
  AlertCircle,
  RefreshCw,
} from "lucide-react";

import useAuth from "../../hooks/useAuth";
import api from "../../services/api";

const statsConfig = [
  {
    key: "total_tickets",
    title: "Total Tickets",
    icon: Ticket,
    color: "text-blue-600",
    bg: "bg-blue-50",
  },
  {
    key: "open_tickets",
    title: "Open Tickets",
    icon: Clock,
    color: "text-amber-600",
    bg: "bg-amber-50",
  },
  {
    key: "resolved_tickets",
    title: "Resolved Tickets",
    icon: CheckCircle,
    color: "text-emerald-600",
    bg: "bg-emerald-50",
  },
  {
    key: "total_conversations",
    title: "Conversations",
    icon: MessageSquare,
    color: "text-purple-600",
    bg: "bg-purple-50",
  },
];

const navigationCards = [
  {
    title: "My Conversations",
    description: "View your previous support conversations.",
    icon: MessageSquare,
    link: "/customer/conversations",
  },
  {
    title: "My Tickets",
    description: "Track and manage your support requests.",
    icon: Ticket,
    link: "/customer/tickets",
  },
  {
    title: "Knowledge Base",
    description: "Find answers to common questions.",
    icon: BookOpen,
    link: "/customer/knowledge-base",
  },
];

const statusStyles = {
  open: "bg-blue-100 text-blue-700",
  pending: "bg-amber-100 text-amber-700",
  in_progress: "bg-purple-100 text-purple-700",
  resolved: "bg-emerald-100 text-emerald-700",
  closed: "bg-slate-100 text-slate-700",
};

export default function CustomerDashboard() {
  const { user } = useAuth();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchDashboard = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await api.get("/customer/dashboard");
      setDashboard(data);
    } catch (err) {
      setError(err.message || "Unable to load your dashboard.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchDashboard();
  }, [fetchDashboard]);

  return (
    <div className="min-h-screen bg-slate-50 p-5 sm:p-7">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold tracking-wider text-blue-600">
              CUSTOMER WORKSPACE
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              Welcome back, {user?.full_name || "Customer"}!
            </h1>
            <p className="mt-2 text-slate-500">
              Manage your support requests and get help whenever you need it.
            </p>
          </div>

          <button
            onClick={fetchDashboard}
            disabled={loading}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-100 disabled:opacity-50"
          >
            <RefreshCw size={17} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </header>

        <div className="mb-8 flex flex-wrap gap-3">
          <Link
            to="/customer/create-ticket"
            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white hover:bg-blue-700"
          >
            <Plus size={18} />
            Create Support Ticket
          </Link>

          <Link
            to="/customer/ai-chat"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 font-semibold text-slate-700 hover:bg-slate-100"
          >
            <MessageSquare size={18} />
            Chat with AI
          </Link>
        </div>

        {error && (
          <div className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            <span className="flex items-center gap-2">
              <AlertCircle size={18} />
              {error}
            </span>
            <button onClick={fetchDashboard} className="font-semibold underline">
              Retry
            </button>
          </div>
        )}

        <section className="mb-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {statsConfig.map((stat) => {
            const Icon = stat.icon;

            return (
              <div
                key={stat.key}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-slate-500">
                    {stat.title}
                  </p>
                  <span className={`rounded-xl p-3 ${stat.bg} ${stat.color}`}>
                    <Icon size={21} />
                  </span>
                </div>
                <p className="mt-4 text-3xl font-bold text-slate-900">
                  {loading ? "—" : dashboard?.[stat.key] ?? 0}
                </p>
              </div>
            );
          })}
        </section>

        <section className="mb-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {navigationCards.map((card) => {
            const Icon = card.icon;

            return (
              <Link
                key={card.title}
                to={card.link}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Icon size={24} />
                </span>
                <h2 className="text-lg font-bold text-slate-900">
                  {card.title}
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {card.description}
                </p>
                <span className="mt-5 flex items-center gap-2 text-sm font-semibold text-blue-600">
                  Open
                  <ArrowRight
                    size={16}
                    className="transition group-hover:translate-x-1"
                  />
                </span>
              </Link>
            );
          })}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                Recent Support Tickets
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Your latest support requests.
              </p>
            </div>
            <Link
              to="/customer/tickets"
              className="text-sm font-semibold text-blue-600 hover:text-blue-700"
            >
              View all
            </Link>
          </div>

          {loading ? (
            <p className="py-8 text-center text-slate-500">
              Loading tickets...
            </p>
          ) : dashboard?.recent_tickets?.length ? (
            <div className="space-y-3">
              {dashboard.recent_tickets.map((ticket) => (
                <Link
                  key={ticket.id}
                  to={`/customer/tickets/${ticket.id}`}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-100 p-4 hover:bg-slate-50"
                >
                  <div>
                    <h3 className="font-semibold text-slate-900">
                      {ticket.subject}
                    </h3>
                    <p className="mt-1 text-sm text-slate-500">
                      Ticket #{ticket.id} ·{" "}
                      {new Date(ticket.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      statusStyles[ticket.status] || "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {ticket.status?.replaceAll("_", " ") || "Unknown"}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="py-10 text-center">
              <Ticket size={36} className="mx-auto text-slate-300" />
              <p className="mt-3 font-medium text-slate-700">
                No support tickets yet.
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Create your first ticket if you need assistance.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
