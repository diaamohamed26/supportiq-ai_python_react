
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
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
  return new Date(value).toLocaleString();
}

export default function TicketDetails() {
  const { id } = useParams();

  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadTicket() {
      try {
        setLoading(true);
        setError("");

        const response = await api.get(`/customer/tickets/${id}`);

        if (active) {
          setTicket(response?.ticket || response);
        }
      } catch (err) {
        if (active) {
          setError(
            err?.data?.detail ||
            err?.message ||
            "Unable to load ticket details."
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadTicket();

    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-slate-500">
        Loading ticket details...
      </div>
    );
  }

  if (error || !ticket) {
    return (
      <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-8">
        <p className="text-red-600">
          {error || "Ticket not found."}
        </p>
        <Link
          to="/customer/tickets"
          className="inline-block font-semibold text-blue-600 hover:underline"
        >
          ← Back to tickets
        </Link>
      </div>
    );
  }

  const status = ticket.status?.toLowerCase() || "open";
  const priority = ticket.priority?.toLowerCase() || "normal";

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <Link
          to="/customer/tickets"
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          ← Back to tickets
        </Link>

        <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm text-slate-400">
              Ticket #{ticket.id}
            </p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">
              {ticket.subject}
            </h1>
          </div>

          <span className={`rounded-full px-4 py-2 text-sm font-semibold capitalize ${statusStyles[status] || statusStyles.open}`}>
            {status.replace("_", " ")}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Priority</p>
          <p className={`mt-2 font-semibold capitalize ${priorityStyles[priority] || "text-slate-600"}`}>
            {priority}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Created</p>
          <p className="mt-2 font-semibold text-slate-800">
            {formatDate(ticket.created_at)}
          </p>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold text-slate-900">
          Issue Description
        </h2>

        <div className="mt-4 whitespace-pre-wrap text-sm leading-7 text-slate-600">
          {ticket.description}
        </div>
      </div>

      <div className="rounded-xl border border-blue-100 bg-blue-50 p-5">
        <h2 className="font-semibold text-blue-900">
          Support Request Information
        </h2>
        <p className="mt-2 text-sm leading-6 text-blue-800">
          Your request has been submitted. You can return to your tickets
          page to track your support requests and their status.
        </p>
      </div>

      <div className="text-sm text-slate-400">
        Last updated: {formatDate(ticket.updated_at)}
      </div>
    </div>
  );
}
