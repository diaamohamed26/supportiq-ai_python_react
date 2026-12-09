
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Inbox,
  RefreshCw,
  UserRound,
  MessageSquare,
  Mail,
  Phone,
  Clock,
  Loader2,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import agentService from "../../services/agentService";

const statusStyles = {
  new: "bg-blue-50 text-blue-700",
  in_progress: "bg-amber-50 text-amber-700",
  resolved: "bg-emerald-50 text-emerald-700",
};

const statusLabels = {
  new: "New",
  in_progress: "In Progress",
  resolved: "Resolved",
};

function formatDate(value) {
  return value ? new Date(value).toLocaleString() : "—";
}

export default function AgentInbox() {
  const [items, setItems] = useState([]);
  const [contactMessages, setContactMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [claiming, setClaiming] = useState(null);
  const [updatingStatus, setUpdatingStatus] = useState(null);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  async function loadInbox() {
    setLoading(true);
    setError("");

    try {
      const [conversations, messages] = await Promise.all([
        agentService.getInbox(),
        agentService.getContactMessages(),
      ]);

      setItems(Array.isArray(conversations) ? conversations : []);
      setContactMessages(Array.isArray(messages) ? messages : []);
    } catch (err) {
      setError(err.message || "Unable to load team inbox.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadInbox();
  }, []);

  async function handleClaim(id) {
    setClaiming(id);
    setError("");

    try {
      await agentService.claimConversation(id);
      navigate(`/agent/conversations?conversation=${id}`);
    } catch (err) {
      setError(err.message || "Unable to claim conversation.");
      await loadInbox();
    } finally {
      setClaiming(null);
    }
  }

  async function handleStatusChange(id, newStatus) {
    setUpdatingStatus(id);
    setError("");

    try {
      const response = await agentService.updateContactMessage(id, {
        status: newStatus,
      });

      const updatedMessage = response.contact_message;

      setContactMessages((current) =>
        current.map((item) =>
          item.id === id
            ? { ...item, ...updatedMessage }
            : item
        )
      );
    } catch (err) {
      setError(err.message || "Unable to update contact message.");
    } finally {
      setUpdatingStatus(null);
    }
  }

  const newMessages = contactMessages.filter(
    (item) => item.status === "new"
  ).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Team Inbox
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage available conversations and messages sent through the
            website contact form.
          </p>
        </div>

        <button
          onClick={loadInbox}
          disabled={loading}
          className="flex items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-center gap-2 rounded-lg bg-red-50 p-4 text-sm text-red-700"
        >
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {/* Available Conversations */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
          <div className="flex items-center gap-3">
            <Inbox className="text-emerald-600" />
            <h2 className="font-semibold text-slate-900">
              Available Conversations
            </h2>
          </div>

          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            {items.length} available
          </span>
        </div>

        {loading ? (
          <div className="p-8 text-center text-slate-500">
            <Loader2 size={24} className="mx-auto animate-spin" />
            <p className="mt-2">Loading conversations...</p>
          </div>
        ) : items.length === 0 ? (
          <div className="p-10 text-center">
            <MessageSquare
              size={36}
              className="mx-auto text-slate-300"
            />
            <p className="mt-3 font-semibold text-slate-800">
              No available conversations
            </p>
            <p className="mt-1 text-sm text-slate-500">
              New unassigned conversations will appear here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-4 p-5"
              >
                <div className="min-w-0">
                  <p className="font-semibold text-slate-900">
                    {item.title || `Conversation #${item.id}`}
                  </p>

                  <p className="mt-1 flex items-center gap-2 text-sm text-slate-500">
                    <UserRound size={15} />
                    Customer #{item.customer_id}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    Updated {formatDate(item.updated_at)}
                  </p>
                </div>

                <button
                  onClick={() => handleClaim(item.id)}
                  disabled={claiming === item.id}
                  className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
                >
                  {claiming === item.id ? "Claiming..." : "Claim conversation"}
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Public Contact Messages */}
      <section className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 p-5">
          <div className="flex items-center gap-3">
            <Mail className="text-blue-600" />
            <div>
              <h2 className="font-semibold text-slate-900">
                Contact Messages
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Messages submitted through the public website.
              </p>
            </div>
          </div>

          <div className="flex gap-2">
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
              {contactMessages.length} total
            </span>

            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
              {newMessages} new
            </span>
          </div>
        </div>

        {loading ? (
          <div className="p-8 text-center text-slate-500">
            <Loader2 size={24} className="mx-auto animate-spin" />
            <p className="mt-2">Loading contact messages...</p>
          </div>
        ) : contactMessages.length === 0 ? (
          <div className="p-10 text-center">
            <Mail size={36} className="mx-auto text-slate-300" />
            <p className="mt-3 font-semibold text-slate-800">
              No contact messages yet
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Messages submitted through the Contact page will appear here.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {contactMessages.map((item) => (
              <article key={item.id} className="space-y-4 p-5">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-slate-900">
                        {item.subject}
                      </h3>

                      <span
                        className={`rounded-full px-3 py-1 text-xs font-semibold ${
                          statusStyles[item.status] ||
                          "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {statusLabels[item.status] || item.status}
                      </span>
                    </div>

                    <p className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                      <UserRound size={15} />
                      {item.name}
                    </p>

                    <p className="mt-1 flex items-center gap-2 text-sm text-slate-500">
                      <Mail size={15} />
                      <a
                        href={`mailto:${item.email}`}
                        className="hover:text-blue-600"
                      >
                        {item.email}
                      </a>
                    </p>

                    {item.phone && (
                      <p className="mt-1 flex items-center gap-2 text-sm text-slate-500">
                        <Phone size={15} />
                        <a
                          href={`tel:${item.phone}`}
                          className="hover:text-blue-600"
                        >
                          {item.phone}
                        </a>
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <Clock size={14} />
                    {formatDate(item.created_at)}
                  </div>
                </div>

                <div className="rounded-lg bg-slate-50 p-4">
                  <p className="whitespace-pre-wrap break-words text-sm leading-7 text-slate-700">
                    {item.message}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs text-slate-400">
                    Contact Message #{item.id}
                  </p>

                  <div className="flex items-center gap-2">
                    {item.status === "resolved" && (
                      <CheckCircle
                        size={16}
                        className="text-emerald-600"
                      />
                    )}

                    <select
                      aria-label={`Status for contact message ${item.id}`}
                      value={item.status}
                      onChange={(e) =>
                        handleStatusChange(item.id, e.target.value)
                      }
                      disabled={updatingStatus === item.id}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 disabled:opacity-50"
                    >
                      <option value="new">New</option>
                      <option value="in_progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                    </select>

                    {updatingStatus === item.id && (
                      <Loader2
                        size={16}
                        className="animate-spin text-blue-600"
                      />
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
