
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function CreateTicket() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    subject: "",
    description: "",
    priority: "normal",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleChange(event) {
    setForm((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");

    if (form.subject.trim().length < 3) {
      setError("Subject must contain at least 3 characters.");
      return;
    }

    if (form.description.trim().length < 10) {
      setError("Description must contain at least 10 characters.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/customer/tickets", {
        subject: form.subject.trim(),
        description: form.description.trim(),
        priority: form.priority,
      });

      const ticketId = response?.id || response?.ticket?.id;

      if (ticketId) {
        navigate(`/customer/tickets/${ticketId}`);
      } else {
        navigate("/customer/tickets");
      }
    } catch (err) {
      setError(
        err?.data?.detail ||
        err?.message ||
        "Unable to create your ticket."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <Link
          to="/customer/tickets"
          className="text-sm font-medium text-blue-600 hover:underline"
        >
          ← Back to tickets
        </Link>

        <h1 className="mt-4 text-2xl font-bold text-slate-900">
          Create Support Ticket
        </h1>

        <p className="mt-2 text-sm text-slate-500">
          Tell us about your issue. Our support team will review your request.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-xl border border-slate-200 bg-white p-6"
      >
        {error && (
          <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        <div>
          <label
            htmlFor="subject"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Subject
          </label>

          <input
            id="subject"
            name="subject"
            value={form.subject}
            onChange={handleChange}
            maxLength={200}
            required
            placeholder="Briefly describe your issue"
            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

          <p className="mt-1 text-xs text-slate-400">
            {form.subject.length}/200 characters
          </p>
        </div>

        <div>
          <label
            htmlFor="description"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Description
          </label>

          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={6}
            required
            placeholder="Explain your issue in detail..."
            className="w-full resize-y rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />

          <p className="mt-1 text-xs text-slate-400">
            Please provide at least 10 characters.
          </p>
        </div>

        <div>
          <label
            htmlFor="priority"
            className="mb-2 block text-sm font-semibold text-slate-700"
          >
            Priority
          </label>

          <select
            id="priority"
            name="priority"
            value={form.priority}
            onChange={handleChange}
            className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          >
            <option value="low">Low</option>
            <option value="normal">Normal</option>
            <option value="high">High</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>

        <div className="flex flex-wrap justify-end gap-3 border-t border-slate-100 pt-5">
          <Link
            to="/customer/tickets"
            className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Creating..." : "Submit Ticket"}
          </button>
        </div>
      </form>
    </div>
  );
}
