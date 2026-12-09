
import { useEffect, useMemo, useState, useCallback } from "react";
import {
  MessageSquare,
  Search,
  RefreshCw,
  User,
  Clock,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Bot,
  Send,
} from "lucide-react";
import api from "../../services/api";

const normalizeStatus = (status) => {
  const value = (status || "active").toLowerCase();

  if (value === "active") return "open";
  if (value === "resolved") return "closed";

  return value;
};

const getArray = (response, keys = []) => {
  if (Array.isArray(response)) return response;

  for (const key of keys) {
    if (Array.isArray(response?.[key])) return response[key];
  }

  if (Array.isArray(response?.data)) return response.data;

  return [];
};

const getErrorMessage = (error, fallback) => {
  const detail = error?.data?.detail;

  if (typeof detail === "string") return detail;
  if (Array.isArray(detail)) {
    return detail.map((item) => item.msg).join(", ");
  }

  return error?.message || fallback;
};

export default function Conversations() {
  const [conversations, setConversations] = useState([]);
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [isLoading, setIsLoading] = useState(true);
  const [isLoadingMessages, setIsLoadingMessages] = useState(false);
  const [error, setError] = useState("");
  const [messageError, setMessageError] = useState("");

  const loadConversations = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const response = await api.get("/conversations");

      const data = getArray(response, [
        "items",
        "conversations",
        "results",
      ]);

      setConversations(data);

      // Keep selected conversation synchronized after refresh.
      setSelectedConversation((previous) => {
        if (!previous) return null;

        return (
          data.find((item) => item.id === previous.id) || null
        );
      });
    } catch (err) {
      console.error("Failed to load conversations:", err);
      setError(
        getErrorMessage(err, "Failed to load conversations.")
      );
    } finally {
      setIsLoading(false);
    }
  }, []);

  const loadMessages = async (conversation) => {
    setSelectedConversation(conversation);
    setMessages([]);
    setMessageError("");
    setIsLoadingMessages(true);

    try {
      const response = await api.get(
        `/conversations/${conversation.id}/messages`
      );

      const data = getArray(response, [
        "items",
        "messages",
        "results",
      ]);

      setMessages(data);
    } catch (err) {
      console.error("Failed to load conversation messages:", err);

      setMessageError(
        getErrorMessage(err, "Could not load conversation messages.")
      );
    } finally {
      setIsLoadingMessages(false);
    }
  };

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  const filteredConversations = useMemo(() => {
    return conversations.filter((conversation) => {
      const customer =
        conversation.customer_name ||
        conversation.customer?.full_name ||
        "";

      const title = conversation.title || "";
      const id = String(conversation.id || "");

      const query = search.toLowerCase();

      const matchesSearch =
        `${customer} ${title} ${id}`.toLowerCase().includes(query);

      const status = normalizeStatus(conversation.status);

      const matchesStatus =
        statusFilter === "all" || status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [conversations, search, statusFilter]);

  const formatDate = (date) => {
    if (!date) return "Recently";

    const parsed = new Date(date);

    if (Number.isNaN(parsed.getTime())) return "Recently";

    return parsed.toLocaleString();
  };

  const openCount = conversations.filter(
    (item) => normalizeStatus(item.status) === "open"
  ).length;

  const closedCount = conversations.filter(
    (item) => normalizeStatus(item.status) === "closed"
  ).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Conversations
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Monitor and manage customer support conversations.
          </p>
        </div>

        <button
          type="button"
          onClick={loadConversations}
          disabled={isLoading}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={isLoading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          title="Total Conversations"
          value={conversations.length}
          icon={<MessageSquare size={21} />}
        />

        <StatCard
          title="Open Conversations"
          value={openCount}
          icon={<AlertCircle size={21} />}
        />

        <StatCard
          title="Closed Conversations"
          value={closedCount}
          icon={<CheckCircle2 size={21} />}
        />
      </div>

      {/* API Error */}
      {error && (
        <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          <AlertCircle size={18} className="mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">Unable to load conversations</p>
            <p className="mt-1">{error}</p>
            <button
              type="button"
              onClick={loadConversations}
              className="mt-2 font-semibold underline"
            >
              Try again
            </button>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="grid min-h-[550px] grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Conversation List */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-1">
          <div className="space-y-3 border-b border-slate-100 p-4">
            <h2 className="font-semibold text-slate-900">
              All Conversations
            </h2>

            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search conversations..."
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3 text-sm outline-none focus:border-blue-400"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-400"
            >
              <option value="all">All statuses</option>
              <option value="open">Open / Active</option>
              <option value="closed">Closed</option>
              <option value="pending">Pending</option>
            </select>
          </div>

          <div className="max-h-[620px] overflow-y-auto">
            {isLoading ? (
              <div className="flex justify-center p-10">
                <Loader2 className="animate-spin text-blue-600" />
              </div>
            ) : filteredConversations.length === 0 ? (
              <div className="p-8 text-center">
                <MessageSquare
                  className="mx-auto text-slate-300"
                  size={32}
                />
                <p className="mt-3 text-sm font-medium text-slate-600">
                  No conversations found
                </p>
                <p className="mt-1 text-xs text-slate-400">
                  Conversations will appear here when customers start chatting.
                </p>
              </div>
            ) : (
              filteredConversations.map((conversation) => {
                const active =
                  selectedConversation?.id === conversation.id;

                return (
                  <button
                    type="button"
                    key={conversation.id}
                    onClick={() => loadMessages(conversation)}
                    className={`w-full border-b border-slate-100 p-4 text-left transition hover:bg-blue-50 ${
                      active ? "bg-blue-50" : "bg-white"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                          <User size={19} />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-slate-800">
                            {conversation.customer_name ||
                              conversation.customer?.full_name ||
                              "Customer"}
                          </p>

                          <p className="mt-1 truncate text-xs text-slate-500">
                            {conversation.title || "Support conversation"}
                          </p>
                        </div>
                      </div>

                      <StatusBadge status={conversation.status} />
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      <p className="truncate text-xs text-slate-500">
                        {conversation.last_message ||
                          conversation.last_message_preview ||
                          "No messages yet"}
                      </p>

                      <span className="shrink-0 text-[10px] text-slate-400">
                        {formatDate(
                          conversation.updated_at ||
                          conversation.created_at
                        )}
                      </span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Conversation Details */}
        <div className="flex min-h-[550px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white lg:col-span-2">
          {!selectedConversation ? (
            <div className="flex flex-1 flex-col items-center justify-center p-8 text-center">
              <div className="rounded-2xl bg-blue-50 p-5">
                <MessageSquare size={34} className="text-blue-600" />
              </div>

              <h3 className="mt-5 font-semibold text-slate-800">
                Select a conversation
              </h3>

              <p className="mt-2 max-w-sm text-sm text-slate-500">
                Select a conversation from the list to view its messages.
              </p>
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 border-b border-slate-100 p-5">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                  <User size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="truncate font-semibold text-slate-900">
                    {selectedConversation.customer_name ||
                      selectedConversation.customer?.full_name ||
                      "Customer"}
                  </h3>

                  <p className="text-xs text-slate-500">
                    Conversation #{selectedConversation.id}
                  </p>
                </div>

                <StatusBadge status={selectedConversation.status} />
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50/60 p-5">
                {isLoadingMessages ? (
                  <div className="flex justify-center p-10">
                    <Loader2 className="animate-spin text-blue-600" />
                  </div>
                ) : messageError ? (
                  <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                    {messageError}
                  </div>
                ) : messages.length === 0 ? (
                  <div className="py-12 text-center text-sm text-slate-500">
                    No messages in this conversation.
                  </div>
                ) : (
                  messages.map((message) => {
                    const sender = (
                      message.sender_type ||
                      message.role ||
                      ""
                    ).toLowerCase();

                    const isCustomer = ["customer", "user"].includes(sender);

                    return (
                      <div
                        key={message.id}
                        className={`flex gap-3 ${
                          isCustomer ? "justify-start" : "justify-end"
                        }`}
                      >
                        {isCustomer && (
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-200 text-slate-600">
                            <User size={16} />
                          </div>
                        )}

                        <div
                          className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                            isCustomer
                              ? "rounded-tl-sm border border-slate-200 bg-white text-slate-700"
                              : "rounded-tr-sm bg-blue-600 text-white"
                          }`}
                        >
                          <div className="mb-1 flex items-center gap-2 text-xs opacity-70">
                            {!isCustomer && <Bot size={13} />}
                            {isCustomer
                              ? "Customer"
                              : sender === "agent"
                                ? "Agent"
                                : "Assistant"}
                          </div>

                          <p className="whitespace-pre-wrap break-words">
                            {message.content}
                          </p>

                          <p className="mt-2 flex items-center gap-1 text-[10px] opacity-60">
                            <Clock size={11} />
                            {formatDate(message.created_at)}
                          </p>
                        </div>

                        {!isCustomer && (
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
                            <Bot size={16} />
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>

              <div className="border-t border-slate-100 bg-white p-4">
                <p className="flex items-center gap-2 text-xs text-slate-400">
                  <Send size={13} />
                  Read-only conversation view
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">{title}</p>
        <div className="rounded-xl bg-blue-50 p-2 text-blue-600">
          {icon}
        </div>
      </div>

      <p className="mt-3 text-2xl font-bold text-slate-900">
        {value}
      </p>
    </div>
  );
}

function StatusBadge({ status }) {
  const normalized = normalizeStatus(status);

  const styles = {
    open: "bg-green-50 text-green-700",
    closed: "bg-slate-100 text-slate-600",
    pending: "bg-amber-50 text-amber-700",
  };

  return (
    <span
      className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-semibold capitalize ${
        styles[normalized] || "bg-slate-100 text-slate-600"
      }`}
    >
      {normalized}
    </span>
  );
}
