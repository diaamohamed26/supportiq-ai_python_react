
import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import authService from "../../services/authService";

export default function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await authService.forgotPassword(email);
      setSuccess(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="rounded-xl border border-green-500/20 bg-green-500/10 p-5">
        <h3 className="font-semibold text-green-400">Check your email</h3>
        <p className="mt-2 text-sm text-slate-300">
          If an account exists for {email}, password reset instructions will be sent.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="forgot-email" className="mb-2 block text-sm text-slate-300">
          Email address
        </label>
        <div className="relative">
          <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            id="forgot-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-slate-700 bg-slate-900 py-3.5 pl-11 pr-4 text-sm text-white outline-none focus:border-blue-500"
          />
        </div>
      </div>

      {error && <p role="alert" className="text-sm text-red-400">{error}</p>}

      <button
        disabled={loading}
        className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold hover:bg-blue-500 disabled:opacity-60"
      >
        {loading ? "Sending..." : "Send reset instructions"}
      </button>

      <Link to="/login" className="block text-center text-sm text-blue-400">
        Back to login
      </Link>
    </form>
  );
}
