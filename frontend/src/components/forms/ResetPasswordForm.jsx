
import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import PasswordInput from "../auth/PasswordInput";
import authService from "../../services/authService";

export default function ResetPasswordForm() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const token = params.get("token") || "";

  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!token) {
      setError("The password reset link is missing its token.");
      return;
    }

    if (password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (password !== confirmation) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);
      await authService.resetPassword(token, password);
      navigate("/login", { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <PasswordInput
        label="New password"
        name="new-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        autoComplete="new-password"
      />

      <PasswordInput
        label="Confirm new password"
        name="confirm-password"
        value={confirmation}
        onChange={(e) => setConfirmation(e.target.value)}
        autoComplete="new-password"
      />

      {error && <p role="alert" className="text-sm text-red-400">{error}</p>}

      <button
        disabled={loading}
        className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold hover:bg-blue-500 disabled:opacity-60"
      >
        {loading ? "Updating..." : "Reset password"}
      </button>

      <Link to="/login" className="block text-center text-sm text-blue-400">
        Back to login
      </Link>
    </form>
  );
}
