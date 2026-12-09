
import { Link, Outlet } from "react-router-dom";
import {
  MessageSquareText,
  ShieldCheck,
  Zap,
  Headphones,
} from "lucide-react";

const benefits = [
  {
    icon: ShieldCheck,
    text: "Secure customer support platform",
  },
  {
    icon: Zap,
    text: "AI-powered automated responses",
  },
  {
    icon: Headphones,
    text: "Manage your support team",
  },
];

export default function AuthLayout() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="grid min-h-screen lg:grid-cols-2">

        {/* Branding panel */}
        <aside className="relative hidden overflow-hidden border-r border-slate-800 bg-slate-900/60 p-12 lg:flex lg:flex-col lg:justify-between">
          <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]" />
          <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

          <Link to="/" className="relative flex items-center gap-3">
            <div className="rounded-xl bg-blue-600 p-3">
              <MessageSquareText size={24} />
            </div>
            <span className="text-xl font-bold">
              SupportIQ <span className="text-blue-400">AI</span>
            </span>
          </Link>

          <div className="relative max-w-lg">
            <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
              <Zap size={15} />
              Intelligent customer support
            </span>

            <h2 className="mt-8 text-5xl font-bold leading-tight">
              Support your customers with{" "}
              <span className="text-blue-500">AI intelligence.</span>
            </h2>

            <p className="mt-6 text-lg leading-8 text-slate-400">
              Manage conversations, automate support, and deliver better
              customer experiences with one intelligent platform.
            </p>

            <div className="mt-10 space-y-5">
              {benefits.map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-slate-300">
                  <div className="rounded-lg bg-blue-500/10 p-2 text-blue-400">
                    <Icon size={20} />
                  </div>
                  <span className="text-sm">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="relative text-xs text-slate-500">
            © {new Date().getFullYear()} SupportIQ AI. All rights reserved.
          </p>
        </aside>

        {/* Form panel */}
        <main className="flex min-h-screen flex-col">
          <div className="p-6 lg:hidden">
            <Link to="/" className="flex items-center gap-2 font-bold">
              <MessageSquareText className="text-blue-500" />
              SupportIQ AI
            </Link>
          </div>

          <div className="flex flex-1 items-center justify-center px-5 py-10 sm:px-10">
            <div className="w-full max-w-md">
              <Outlet />
            </div>
          </div>

          <footer className="p-6 text-center text-xs text-slate-600">
            Secure authentication · SupportIQ AI
          </footer>
        </main>
      </div>
    </div>
  );
}
