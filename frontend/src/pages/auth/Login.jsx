
import { Link } from "react-router-dom";
import { MessageSquareText } from "lucide-react";
import LoginForm from "../../components/forms/LoginForm";

export default function Login() {
  return (
    <div className="w-full">
      <div className="mb-8">
        <Link
          to="/"
          className="mb-8 inline-flex items-center gap-2 text-lg font-bold text-white lg:hidden"
        >
          <MessageSquareText className="h-6 w-6 text-blue-500" />
          <span>
            SupportIQ <span className="text-blue-500">AI</span>
          </span>
        </Link>

        <p className="mb-3 text-sm font-semibold tracking-wider text-blue-400">
          WELCOME BACK
        </p>

        <h1 className="text-3xl font-bold text-white">
          Sign in to your account
        </h1>

        <p className="mt-3 text-sm text-slate-400">
          Enter your credentials to access your workspace.
        </p>
      </div>

      <LoginForm />
    </div>
  );
}
