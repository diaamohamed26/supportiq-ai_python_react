
import { Star } from "lucide-react";

export default function TestimonialCard({ name, role, company, quote, initials }) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-7">
      <div className="mb-5 flex gap-1 text-amber-400">
        {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={17} fill="currentColor" />)}
      </div>
      <p className="leading-8 text-slate-600">"{quote}"</p>
      <div className="mt-7 flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 font-bold text-blue-700">{initials}</div>
        <div>
          <p className="font-semibold text-slate-900">{name}</p>
          <p className="text-sm text-slate-500">{role}, {company}</p>
        </div>
      </div>
    </article>
  );
}
