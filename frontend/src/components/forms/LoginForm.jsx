
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, ArrowRight } from "lucide-react";

import useAuth from "../../hooks/useAuth";
import { validateLogin } from "../../utils/validators";
import PasswordInput from "../auth/PasswordInput";

const ROLE_ROUTES = {
  admin: "/agent",
  agent: "/agent",
  customer: "/customer",
};

export default function LoginForm() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const update = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setServerError("");
  };

  async function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validateLogin(form);

    setErrors(validationErrors);
    setServerError("");

    if (Object.keys(validationErrors).length > 0) return;

    try {
      setSubmitting(true);

      const response = await login({
        email: form.email.trim().toLowerCase(),
        password: form.password,
      });

      const authenticatedUser = response?.user;

      if (!authenticatedUser) {
        throw new Error("Login succeeded, but user information was not returned.");
      }

      const role = String(authenticatedUser.role || "")
        .trim()
        .toLowerCase();

      const destination = ROLE_ROUTES[role];

      if (!destination) {
        throw new Error(
          "Your account has an invalid role. Please contact the administrator."
        );
      }

      navigate(destination, { replace: true });
    } catch (error) {
      setServerError(
        error.message || "Unable to sign in. Please check your credentials."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label
          htmlFor="login-email"
          className="mb-2 block text-sm font-medium text-slate-300"
        >
          Email address
        </label>

        <div className="relative">
          <Mail
            size={18}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
          />

          <input
            id="login-email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={update}
            required
            className="w-full rounded-xl border border-slate-700 bg-slate-900 py-3.5 pl-11 pr-4 text-sm text-white outline-none focus:border-blue-500"
          />
        </div>

        {errors.email && (
          <p className="mt-1 text-xs text-red-400">{errors.email}</p>
        )}
      </div>

      <div>
        <PasswordInput
          label="Password"
          name="password"
          value={form.password}
          onChange={update}
        />

        {errors.password && (
          <p className="mt-1 text-xs text-red-400">{errors.password}</p>
        )}

        <div className="mt-2 text-right">
          <Link
            to="/forgot-password"
            className="text-sm text-blue-400 hover:text-blue-300"
          >
            Forgot password?
          </Link>
        </div>
      </div>

      {serverError && (
        <p
          role="alert"
          className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400"
        >
          {serverError}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 font-semibold text-white transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Signing in..." : "Sign in"}
        {!submitting && <ArrowRight size={18} />}
      </button>

      <p className="text-center text-sm text-slate-400">
        Don't have an account?{" "}
        <Link to="/register" className="font-semibold text-blue-400">
          Create account
        </Link>
      </p>
    </form>
  );
}
