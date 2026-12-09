
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import agentService from "../../services/agentService";

export default function AgentTicketDetails() {
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);
  const [status, setStatus] = useState("open");
  const [priority, setPriority] = useState("normal");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    agentService.getTicket(id)
      .then((data) => {
        if (!active) return;
        setTicket(data);
        setStatus(data.status);
        setPriority(data.priority);
      })
      .catch((err) => active && setError(err.message))
      .finally(() => active && setLoading(false));

    return () => { active = false; };
  }, [id]);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const result = await agentService.updateTicket(id, { status, priority });
      setTicket((current) => ({ ...current, ...result.ticket }));
      setMessage("Ticket updated successfully.");
    } catch (err) {
      setError(err.message || "Unable to update ticket.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p className="p-8 text-slate-500">Loading ticket...</p>;
  if (error && !ticket) return <div className="rounded-xl bg-red-50 p-5 text-red-700">{error}</div>;
  if (!ticket) return <p className="p-8">Ticket not found.</p>;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <Link to="/agent/tickets" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-emerald-700">
        <ArrowLeft size={17} /> Back to tickets
      </Link>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <p className="text-sm font-medium text-emerald-700">Ticket #{ticket.id}</p>
            <h1 className="mt-2 text-2xl font-bold text-slate-900">{ticket.subject}</h1>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize text-slate-600">
            {ticket.priority} priority
          </span>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Customer</p>
            <p className="mt-1 font-semibold text-slate-900">{ticket.customer_name}</p>
            <p className="text-sm text-slate-500">{ticket.customer_email}</p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-slate-500">Created</p>
            <p className="mt-1 font-semibold text-slate-900">
              {ticket.created_at ? new Date(ticket.created_at).toLocaleString() : "—"}
            </p>
          </div>
        </div>

        <div className="mt-6">
          <h2 className="font-semibold text-slate-900">Description</h2>
          <p className="mt-2 whitespace-pre-wrap leading-7 text-slate-600">{ticket.description}</p>
        </div>

        <form onSubmit={handleSave} className="mt-8 space-y-5 border-t border-slate-100 pt-6">
          <h2 className="font-semibold text-slate-900">Update ticket</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Status
              <select value={status} onChange={(e) => setStatus(e.target.value)} className="w-full rounded-lg border border-slate-200 p-3">
                <option value="open">Open</option>
                <option value="pending">Pending</option>
                <option value="in_progress">In progress</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700">
              Priority
              <select value={priority} onChange={(e) => setPriority(e.target.value)} className="w-full rounded-lg border border-slate-200 p-3">
                <option value="low">Low</option>
                <option value="normal">Normal</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </label>
          </div>

          {message && <p className="text-sm text-emerald-700">{message}</p>}
          {error && <p className="text-sm text-red-600">{error}</p>}

          <button disabled={saving} className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50">
            <Save size={17} /> {saving ? "Saving..." : "Save changes"}
          </button>
        </form>
      </div>
    </div>
  );
}
