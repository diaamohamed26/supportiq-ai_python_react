
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { MessageSquare, Send, RefreshCw, UserRound } from "lucide-react";
import agentService from "../../services/agentService";

export default function AgentConversations() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedId = searchParams.get("conversation");

  const [conversations, setConversations] = useState([]);
  const [messages, setMessages] = useState([]);
  const [selected, setSelected] = useState(null);
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState("");

  async function loadConversations() {
    try {
      setError("");
      const data = await agentService.getConversations();
      setConversations(data);

      if (!selectedId && data.length > 0) {
        setSearchParams({ conversation: String(data[0].id) });
      }
    } catch (err) {
      setError(err.message || "Unable to load conversations.");
    } finally {
      setLoading(false);
    }
  }

  async function loadSelectedConversation(id) {
    if (!id) {
      setSelected(null);
      setMessages([]);
      return;
    }

    try {
      const [conversation, messageList] = await Promise.all([
        agentService.getConversation(id),
        agentService.getMessages(id),
      ]);
      setSelected(conversation);
      setMessages(messageList);
      setError("");
    } catch (err) {
      setSelected(null);
      setMessages([]);
      setError(err.message || "Unable to load conversation.");
    }
  }

  useEffect(() => {
    loadConversations();
  }, []);

  useEffect(() => {
    loadSelectedConversation(selectedId);
  }, [selectedId]);

  async function handleSend(e) {
    e.preventDefault();
    const text = content.trim();

    if (!text || !selectedId) return;

    setSending(true);
    setError("");

    try {
      const newMessage = await agentService.sendMessage(selectedId, text);
      setMessages((current) => [...current, newMessage]);
      setContent("");
    } catch (err) {
      setError(err.message || "Unable to send message.");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Conversations</h1>
          <p className="mt-1 text-sm text-slate-500">Manage your assigned customer conversations.</p>
        </div>
        <button onClick={loadConversations} className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm hover:bg-slate-50">
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}

      <div className="grid min-h-[560px] overflow-hidden rounded-xl border border-slate-200 bg-white md:grid-cols-[280px_1fr]">
        <aside className="border-b border-slate-100 md:border-b-0 md:border-r">
          <div className="border-b border-slate-100 p-4">
            <h2 className="font-semibold text-slate-800">My conversations</h2>
            <p className="mt-1 text-xs text-slate-500">{conversations.length} assigned</p>
          </div>

          {loading ? (
            <p className="p-5 text-sm text-slate-500">Loading...</p>
          ) : conversations.length === 0 ? (
            <p className="p-5 text-sm text-slate-500">No assigned conversations yet. Check your inbox.</p>
          ) : (
            <div className="max-h-[480px] overflow-y-auto">
              {conversations.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setSearchParams({ conversation: String(item.id) })}
                  className={`w-full border-b border-slate-100 p-4 text-left hover:bg-slate-50 ${String(item.id) === selectedId ? "bg-emerald-50" : ""}`}
                >
                  <p className="truncate text-sm font-semibold text-slate-800">{item.title || `Conversation #${item.id}`}</p>
                  <p className="mt-1 text-xs text-slate-500">Customer #{item.customer_id}</p>
                  <p className="mt-1 text-xs capitalize text-slate-400">{item.status}</p>
                </button>
              ))}
            </div>
          )}
        </aside>

        <section className="flex min-w-0 flex-col">
          {!selected ? (
            <div className="flex flex-1 flex-col items-center justify-center p-8 text-center text-slate-400">
              <MessageSquare size={42} />
              <p className="mt-3 font-medium">Select a conversation</p>
              <p className="mt-1 text-sm">Choose a conversation to view its messages.</p>
            </div>
          ) : (
            <>
              <div className="border-b border-slate-100 p-4">
                <h2 className="font-semibold text-slate-900">{selected.title || `Conversation #${selected.id}`}</h2>
                <p className="mt-1 flex items-center gap-2 text-xs text-slate-500">
                  <UserRound size={14} /> {selected.customer_name || `Customer #${selected.customer_id}`}
                  {selected.customer_email ? ` · ${selected.customer_email}` : ""}
                </p>
              </div>

              <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50 p-4">
                {messages.length === 0 ? (
                  <p className="py-10 text-center text-sm text-slate-400">No messages in this conversation yet.</p>
                ) : messages.map((message) => {
                  const isAgent = message.sender_type === "agent";
                  return (
                    <div key={message.id} className={`flex ${isAgent ? "justify-end" : "justify-start"}`}>
                      <div className={`max-w-[85%] rounded-2xl px-4 py-3 ${isAgent ? "bg-emerald-600 text-white" : "border border-slate-200 bg-white text-slate-800"}`}>
                        <p className="whitespace-pre-wrap text-sm">{message.content}</p>
                        <p className={`mt-2 text-[10px] ${isAgent ? "text-emerald-100" : "text-slate-400"}`}>
                          {message.created_at ? new Date(message.created_at).toLocaleString() : ""}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <form onSubmit={handleSend} className="flex gap-2 border-t border-slate-100 p-4">
                <input
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Write a reply..."
                  className="min-w-0 flex-1 rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-emerald-500"
                />
                <button disabled={sending || !content.trim()} className="inline-flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50">
                  <Send size={16} /> <span className="hidden sm:inline">{sending ? "Sending..." : "Send"}</span>
                </button>
              </form>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
