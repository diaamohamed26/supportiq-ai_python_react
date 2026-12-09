
import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

const statusStyles = {
  open: "bg-blue-100 text-blue-700",
  pending: "bg-amber-100 text-amber-700",
  in_progress: "bg-purple-100 text-purple-700",
  resolved: "bg-green-100 text-green-700",
  closed: "bg-slate-100 text-slate-600",
};

const priorityStyles = {
  low: "text-slate-500",
  normal: "text-blue-600",
  high: "text-orange-600",
  urgent: "text-red-600",
};

function formatDate(value) {
  if (!value) return "—";
  return new Date(value).toLocaleDateString();
}

export default function Tickets() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");

  const loadTickets = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/customer/tickets");
      const data = Array.isArray(response)
        ? response
        : response?.tickets || response?.items || [];

      setTickets(data);
    } catch (err) {
      setError(
        err?.data?.detail ||
        err?.message ||
        "Unable to load your tickets."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTickets();
  }, [loadTickets]);

  const filteredTickets = tickets.filter((ticket) => {
    if (filter === "all") return true;
    if (filter === "open") {
      return ["open", "pending", "in_progress"].includes(
        ticket.status?.toLowerCase()
      );
    }
    if (filter === "closed") {
      return ["resolved", "closed"].includes(
        ticket.status?.toLowerCase()
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            My Tickets
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Create and track your customer support requests.
          </p>
        </div>

        <Link
          to="/customer/create-ticket"
          className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white hover:bg-blue-700"
        >
          + Create Ticket
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Total Tickets</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">
            {tickets.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Open Tickets</p>
          <p className="mt-2 text-2xl font-bold text-blue-600">
            {tickets.filter((t) =>
              ["open", "pending", "in_progress"].includes(
                t.status?.toLowerCase()
              )
            ).length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Resolved Tickets</p>
          <p className="mt-2 text-2xl font-bold text-green-600">
            {tickets.filter((t) =>
              ["resolved", "closed"].includes(t.status?.toLowerCase())
            ).length}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-semibold text-slate-900">
            Support Requests
          </h2>

          <div className="flex gap-2">
            {["all", "open", "closed"].map((item) => (
              <button
                key={item}
                onClick={() => setFilter(item)}
                className={`rounded-lg px-3 py-2 text-sm font-medium capitalize ${
                  filter === item
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {item}
              </button>
            ))}

            <button
              onClick={loadTickets}
              className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:bg-slate-50"
            >
              Refresh
            </button>
          </div>
        </div>

        {loading ? (
          <p className="py-10 text-center text-slate-500">
            Loading tickets...
          </p>
        ) : error ? (
          <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
            {error}
            <button
              onClick={loadTickets}
              className="ml-2 font-semibold underline"
            >
              Try again
            </button>
          </div>
        ) : filteredTickets.length === 0 ? (
          <div className="py-12 text-center">
            <p className="font-medium text-slate-700">
              No tickets found
            </p>
            <p className="mt-2 text-sm text-slate-500">
              Create a support ticket if you need assistance.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="px-4 py-3 font-medium">Ticket</th>
                  <th className="px-4 py-3 font-medium">Priority</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Created</th>
                  <th className="px-4 py-3 font-medium">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredTickets.map((ticket) => {
                  const status = ticket.status?.toLowerCase() || "open";
                  const priority = ticket.priority?.toLowerCase() || "normal";

                  return (
                    <tr
                      key={ticket.id}
                      className="border-b border-slate-100 last:border-0 hover:bg-slate-50"
                    >
                      <td className="px-4 py-4">
                        <p className="font-semibold text-slate-800">
                          {ticket.subject}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          #{ticket.id}
                        </p>
                      </td>
                      <td className={`px-4 py-4 font-medium capitalize ${priorityStyles[priority] || "text-slate-600"}`}>
                        {priority}
                      </td>
                      <td className="px-4 py-4">
                        <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyles[status] || statusStyles.open}`}>
                          {status.replace("_", " ")}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-slate-500">
                        {formatDate(ticket.created_at)}
                      </td>
                      <td className="px-4 py-4">
                        <Link
                          to={`/customer/tickets/${ticket.id}`}
                          className="font-semibold text-blue-600 hover:text-blue-800"
                        >
                          View details
                        </Link>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
