
import { Check, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function PricingCard({
  name,
  description,
  price,
  period = "/month",
  features = [],
  popular = false,
}) {
  return (
    <article className={`relative rounded-2xl border p-8 ${popular ? "border-blue-600 bg-slate-950 text-white shadow-2xl shadow-blue-900/15" : "border-slate-200 bg-white text-slate-900"}`}>
      {popular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-4 py-1 text-xs font-bold text-white">MOST POPULAR</span>
      )}
      <h3 className="text-xl font-bold">{name}</h3>
      <p className={`mt-2 text-sm ${popular ? "text-slate-400" : "text-slate-500"}`}>{description}</p>
      <div className="mt-8 flex items-baseline gap-1">
        <span className="text-4xl font-bold">{price}</span>
        <span className={`text-sm ${popular ? "text-slate-400" : "text-slate-500"}`}>{period}</span>
      </div>
      <Link to="/register" className={`mt-8 flex items-center justify-center gap-2 rounded-xl px-5 py-3 font-semibold transition ${popular ? "bg-blue-600 text-white hover:bg-blue-500" : "bg-slate-100 text-slate-900 hover:bg-blue-50 hover:text-blue-700"}`}>
        Get Started <ArrowRight size={17} />
      </Link>
      <div className="mt-8 space-y-4">
        {features.map((feature) => (
          <div key={feature} className="flex items-start gap-3 text-sm">
            <Check size={18} className="shrink-0 text-emerald-500" />
            <span className={popular ? "text-slate-300" : "text-slate-600"}>{feature}</span>
          </div>
        ))}
      </div>
    </article>
  );
}
