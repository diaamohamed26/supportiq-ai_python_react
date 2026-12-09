
import { ArrowRight, Play, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function Hero({
  eyebrow = "AI-powered customer support",
  title,
  highlight,
  description,
  primaryText = "Get Started Free",
  secondaryText = "Explore Features",
  image,
}) {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:py-32">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-400/30 bg-blue-400/10 px-4 py-2 text-sm text-blue-300">
            <Sparkles size={16} />
            {eyebrow}
          </div>

          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            {title}{" "}
            <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
              {highlight}
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-300">
            {description}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-4 font-semibold text-white transition hover:bg-blue-500"
            >
              {primaryText} <ArrowRight size={18} />
            </Link>
            <Link
              to="/features"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-7 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              <Play size={17} /> {secondaryText}
            </Link>
          </div>

          <div className="mt-10 flex items-center gap-4 text-sm text-slate-400">
            <div className="flex -space-x-2">
              {["JD", "MK", "AS", "RK"].map((name) => (
                <div key={name} className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-slate-950 bg-slate-700 text-xs font-bold text-white">
                  {name}
                </div>
              ))}
            </div>
            <span>Built for modern support teams</span>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-5 rounded-3xl bg-blue-500/20 blur-2xl" />
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900 p-3 shadow-2xl">
            {image ? (
              <img src={image} alt="SupportIQ AI dashboard" className="w-full rounded-xl" />
            ) : (
              <div className="rounded-xl bg-slate-800 p-6">
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="font-semibold">SupportIQ Dashboard</p>
                    <p className="text-xs text-slate-400">Customer support overview</p>
                  </div>
                  <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs text-emerald-400">Live</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    ["Total Conversations", "2,845", "+18.2%"],
                    ["Resolution Rate", "94.8%", "+12.5%"],
                    ["Avg. Response Time", "1.2s", "-35.4%"],
                    ["Customer Satisfaction", "98.2%", "+8.7%"],
                  ].map(([label, value, change]) => (
                    <div key={label} className="rounded-xl border border-white/5 bg-slate-900 p-4">
                      <p className="text-xs text-slate-400">{label}</p>
                      <p className="mt-2 text-2xl font-bold">{value}</p>
                      <p className="mt-2 text-xs text-emerald-400">{change}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-4 rounded-xl border border-white/5 bg-slate-900 p-5">
                  <p className="mb-5 text-sm font-semibold">AI Assistant Activity</p>
                  <div className="flex h-32 items-end gap-3">
                    {[45, 70, 55, 90, 65, 100, 75, 85, 60, 95, 72, 100].map((height, i) => (
                      <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-blue-700 to-cyan-400" style={{ height: `${height}%` }} />
                    ))}
                  </div>
                </div>
                <div className="mt-4 flex items-center gap-3 rounded-xl bg-blue-600/10 p-4">
                  <Sparkles className="text-blue-400" size={20} />
                  <div>
                    <p className="text-sm font-semibold">AI Assistant is active</p>
                    <p className="text-xs text-slate-400">Ready to help your customers</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
