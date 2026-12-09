
import { KeyRound } from "lucide-react";
import ForgotPasswordForm from "../../components/forms/ForgotPasswordForm";

export default function ForgotPassword() {
  return (
    <div>
      <div className="mb-8">
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
          <KeyRound size={26} />
        </div>
        <h1 className="text-3xl font-bold text-white">Forgot password?</h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          Enter your email address and we'll send you instructions to reset your password.
        </p>
      </div>
      <ForgotPasswordForm />
    </div>
  );
}
