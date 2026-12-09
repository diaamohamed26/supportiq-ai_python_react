
import { LockKeyhole } from "lucide-react";
import ResetPasswordForm from "../../components/forms/ResetPasswordForm";

export default function ResetPassword() {
  return (
    <div>
      <div className="mb-8">
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
          <LockKeyhole size={26} />
        </div>
        <h1 className="text-3xl font-bold text-white">Create new password</h1>
        <p className="mt-3 text-sm text-slate-400">
          Choose a new password to secure your account.
        </p>
      </div>
      <ResetPasswordForm />
    </div>
  );
}
