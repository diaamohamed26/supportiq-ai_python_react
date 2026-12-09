
import { useState, useRef, useEffect } from "react";
import {
  MessageSquare,
  Sparkles,
  Send,
  Bot,
  User,
  Plus,
  Loader2,
  Headphones,
} from "lucide-react";
import api from "../../services/api";

export default function AIChat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState(null);

  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, isLoading]);

  const sendMessage = async (event) => {
    event.preventDefault();

    const content = input.trim();

    if (!content || isLoading) return;

    const userMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content,
    };

    setMessages((previous) => [...previous, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await api.post("/ai/chat", {
        message: content,
        conversation_id: conversationId,
      });

      // api.js returns the parsed JSON directly.
      const answer =
        response?.response ||
        response?.answer ||
        response?.message ||
        "I received your message, but no answer was returned.";

      if (response?.conversation_id) {
        setConversationId(response.conversation_id);
      }

      setMessages((previous) => [
        ...previous,
        {
          id: response?.message_id || `assistant-${Date.now()}`,
          role: "assistant",
          content:
            typeof answer === "string"
              ? answer
              : JSON.stringify(answer),
        },
      ]);
    } catch (error) {
      console.error("SupportIQ AI request failed:", error);

      const errorMessage =
        error?.data?.detail ||
        error?.message ||
        "I couldn't connect to the AI service. Please try again.";

      setMessages((previous) => [
        ...previous,
        {
          id: `error-${Date.now()}`,
          role: "assistant",
          content: errorMessage,
          isError: true,
        },
      ]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const clearConversation = () => {
    if (isLoading) return;

    setMessages([]);
    setConversationId(null);
    inputRef.current?.focus();
  };

  const suggestions = [
    "How can I reset my password?",
    "How can I contact support?",
    "What is your refund policy?",
  ];

  return (
    <div className="flex h-[calc(100vh-120px)] min-h-[600px] flex-col space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="text-blue-600" size={24} />
            <h1 className="text-2xl font-bold text-slate-900">
              AI Assistant
            </h1>
          </div>

          <p className="mt-2 text-sm text-slate-500">
            Get instant answers from your intelligent support assistant.
          </p>
        </div>

        <button
          type="button"
          onClick={clearConversation}
          disabled={messages.length === 0 || isLoading}
          className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Plus size={17} />
          New conversation
        </button>
      </div>

      {/* Chat Container */}
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {/* Chat Header */}
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="relative flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50">
              <Bot className="text-blue-600" size={24} />
              <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white bg-green-500" />
            </div>

            <div>
              <h2 className="text-sm font-bold text-slate-900">
                SupportIQ AI
              </h2>
              <p className="text-xs text-green-600">
                AI assistant
              </p>
            </div>
          </div>

          <div className="hidden items-center gap-2 text-xs text-slate-400 sm:flex">
            <Headphones size={15} />
            Intelligent customer support
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 space-y-5 overflow-y-auto bg-slate-50/60 p-5 sm:p-7">
          {messages.length === 0 ? (
            <div className="flex min-h-full flex-col items-center justify-center text-center">
              <div className="rounded-2xl bg-blue-100 p-5">
                <MessageSquare size={34} className="text-blue-600" />
              </div>

              <h2 className="mt-5 text-xl font-bold text-slate-900">
                How can I help you today?
              </h2>

              <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
                Ask me anything about your account, services, or support
                questions. I'm here to help.
              </p>

              <div className="mt-7 flex max-w-xl flex-wrap justify-center gap-2">
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion}
                    type="button"
                    onClick={() => {
                      setInput(suggestion);
                      inputRef.current?.focus();
                    }}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs text-slate-600 transition hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${
                  message.role === "user"
                    ? "flex-row-reverse"
                    : "flex-row"
                }`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                    message.role === "user"
                      ? "bg-slate-200 text-slate-600"
                      : "bg-blue-100 text-blue-600"
                  }`}
                >
                  {message.role === "user" ? (
                    <User size={19} />
                  ) : (
                    <Bot size={19} />
                  )}
                </div>

                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-6 ${
                    message.role === "user"
                      ? "rounded-tr-sm bg-blue-600 text-white"
                      : message.isError
                        ? "rounded-tl-sm border border-red-100 bg-red-50 text-red-700"
                        : "rounded-tl-sm border border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  <p className="whitespace-pre-wrap break-words">
                    {message.content}
                  </p>
                </div>
              </div>
            ))
          )}

          {isLoading && (
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <Bot size={19} />
              </div>

              <div className="flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-500">
                <Loader2 size={16} className="animate-spin" />
                Thinking...
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="border-t border-slate-100 bg-white p-4 sm:p-5">
          <form onSubmit={sendMessage} className="flex items-end gap-3">
            <div className="flex-1 rounded-xl border border-slate-200 bg-slate-50 transition focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100">
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                onChange={(event) => setInput(event.target.value)}
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    event.currentTarget.form?.requestSubmit();
                  }
                }}
                placeholder="Type your message..."
                disabled={isLoading}
                className="max-h-32 min-h-[48px] w-full resize-y bg-transparent px-4 py-3 text-sm text-slate-700 outline-none placeholder:text-slate-400 disabled:opacity-50"
              />
            </div>

            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-40"
              aria-label="Send message"
            >
              {isLoading ? (
                <Loader2 size={19} className="animate-spin" />
              ) : (
                <Send size={19} />
              )}
            </button>
          </form>

          <p className="mt-3 text-center text-xs text-slate-400">
            SupportIQ AI can make mistakes. Please verify important information.
          </p>
        </div>
      </div>
    </div>
  );
}
