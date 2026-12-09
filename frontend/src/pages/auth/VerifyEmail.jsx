
import { MailCheck } from "lucide-react";
import VerifyEmailForm from "../../components/forms/VerifyEmailForm";

export default function VerifyEmail() {
  return (
    <div>
      <div className="mb-8">
        <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
          <MailCheck size={26} />
        </div>
        <h1 className="text-3xl font-bold text-white">Verify your email</h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          Enter the verification code sent to your email address.
        </p>
      </div>
      <VerifyEmailForm />
    </div>
  );
}
