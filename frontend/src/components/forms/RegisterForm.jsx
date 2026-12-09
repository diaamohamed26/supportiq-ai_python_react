
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, User, Building2 } from "lucide-react";

import useAuth from "../../hooks/useAuth";
import { validateRegister } from "../../utils/validators";
import PasswordInput from "../auth/PasswordInput";

export default function RegisterForm() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [form, setForm] = useState({
    full_name: "",
    email: "",
    company: "",
    password: "",
    confirm_password: "",
  });

  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const update = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: name === "email" ? value.trimStart() : value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));

    setServerError("");
  };

  async function handleSubmit(e) {
    e.preventDefault();

    const normalizedForm = {
      ...form,
      full_name: form.full_name.trim().replace(/\s+/g, " "),
      email: form.email.trim().toLowerCase(),
    };

    setForm(normalizedForm);

    const validationErrors = validateRegister(normalizedForm);
    setErrors(validationErrors);
    setServerError("");

    if (Object.keys(validationErrors).length > 0) return;

    try {
      setSubmitting(true);

      await register({
        full_name: normalizedForm.full_name,
        email: normalizedForm.email,
        password: normalizedForm.password,
      });

      navigate("/login", {
        replace: true,
        state: {
          registrationSuccess: true,
          email: normalizedForm.email,
        },
      });
    } catch (error) {
      setServerError(
        error.message || "Unable to create your account. Please check your information."
      );
    } finally {
      setSubmitting(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-slate-700 bg-slate-900 py-3.5 pl-11 pr-4 text-sm text-white outline-none focus:border-blue-500";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="register-name" className="mb-2 block text-sm text-slate-300">
          Full name
        </label>

        <div className="relative">
          <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            id="register-name"
            name="full_name"
            autoComplete="name"
            placeholder="Your full name"
            value={form.full_name}
            onChange={update}
            required
            className={inputClass}
          />
        </div>

        {errors.full_name && (
          <p className="mt-1 text-xs text-red-400">{errors.full_name}</p>
        )}
      </div>

      <div>
        <label htmlFor="register-email" className="mb-2 block text-sm text-slate-300">
          Work email
        </label>

        <div className="relative">
          <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            id="register-email"
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            maxLength={254}
            placeholder="you@company.com"
            value={form.email}
            onChange={update}
            required
            className={inputClass}
          />
        </div>

        {errors.email && (
          <p className="mt-1 text-xs text-red-400">{errors.email}</p>
        )}

        <p className="mt-1 text-xs text-slate-500">
          Enter a valid email address, for example name@gmail.com.
        </p>
      </div>

      <div>
        <label htmlFor="register-company" className="mb-2 block text-sm text-slate-300">
          Company name
        </label>

        <div className="relative">
          <Building2 size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            id="register-company"
            name="company"
            placeholder="Your company"
            value={form.company}
            onChange={update}
            className={inputClass}
          />
        </div>

        <p className="mt-1 text-xs text-slate-500">
          Company information will be available when organization support is implemented.
        </p>
      </div>

      <div>
        <PasswordInput
          label="Password"
          name="password"
          value={form.password}
          onChange={update}
          autoComplete="new-password"
        />
        {errors.password && (
          <p className="mt-1 text-xs text-red-400">{errors.password}</p>
        )}
      </div>

      <div>
        <PasswordInput
          label="Confirm password"
          name="confirm_password"
          value={form.confirm_password}
          onChange={update}
          autoComplete="new-password"
        />
        {errors.confirm_password && (
          <p className="mt-1 text-xs text-red-400">{errors.confirm_password}</p>
        )}
      </div>

      {serverError && (
        <p role="alert" className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400">
          {serverError}
        </p>
      )}

      <label className="flex items-start gap-2 text-xs leading-5 text-slate-400">
        <input type="checkbox" required className="mt-1 accent-blue-600" />
        I agree to the Terms of Service and Privacy Policy.
      </label>

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-xl bg-blue-600 py-3.5 font-semibold text-white hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Creating account..." : "Create account"}
      </button>

      <p className="text-center text-sm text-slate-400">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-blue-400">
          Sign in
        </Link>
      </p>
    </form>
  );
}
