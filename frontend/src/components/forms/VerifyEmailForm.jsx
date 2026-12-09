
import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import authService from "../../services/authService";

export default function VerifyEmailForm() {
  const [params] = useSearchParams();
  const initialEmail = params.get("email") || "";

  const [email, setEmail] = useState(initialEmail);
  const [code, setCode] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleVerify(e) {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!/^\d{6}$/.test(code)) {
      setError("Enter a valid 6-digit verification code.");
      return;
    }

    try {
      setLoading(true);
      await authService.verifyEmail(email, code);
      setMessage("Your email has been verified. You can now sign in.");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    setError("");
    setMessage("");

    try {
      await authService.resendVerification(email);
      setMessage("If your account needs verification, a new code has been sent.");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="space-y-5">
      <form onSubmit={handleVerify} className="space-y-5">
        <div>
          <label htmlFor="verify-email" className="mb-2 block text-sm text-slate-300">
            Email address
          </label>
          <input
            id="verify-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-3.5 text-sm text-white outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label htmlFor="verify-code" className="mb-2 block text-sm text-slate-300">
            Verification code
          </label>
          <input
            id="verify-code"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            required
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
            placeholder="000000"
            className="w-full rounded-xl border border-slate-700 bg-slate-900 px-4 py-4 text-center text-2xl font-bold tracking-[0.5em] text-white outline-none focus:border-blue-500"
          />
        </div>

        {error && <p role="alert" className="text-sm text-red-400">{error}</p>}
        {message && <p role="status" className="text-sm text-green-400">{message}</p>}

        <button
          disabled={loading}
          className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold hover:bg-blue-500 disabled:opacity-60"
        >
          {loading ? "Verifying..." : "Verify email"}
        </button>
      </form>

      <button
        type="button"
        onClick={handleResend}
        disabled={!email}
        className="w-full text-sm text-blue-400 hover:text-blue-300 disabled:opacity-50"
      >
        Resend verification code
      </button>

      <Link to="/login" className="block text-center text-sm text-slate-400 hover:text-white">
        Back to login
      </Link>
    </div>
  );
}
