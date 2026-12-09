
import { ArrowRight, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";

export default function CTASection({
  title = "Ready to transform your customer support?",
  description = "Bring conversations, automation, and AI together in one powerful platform.",
}) {
  return (
    <section className="px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-700 px-7 py-16 text-center text-white sm:px-16">
        <Sparkles className="mx-auto mb-6" size={32} />
        <h2 className="mx-auto max-w-3xl text-3xl font-bold sm:text-5xl">{title}</h2>
        <p className="mx-auto mt-6 max-w-2xl leading-8 text-blue-100">{description}</p>
        <Link to="/register" className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-semibold text-blue-700 transition hover:bg-blue-50">
          Start for free <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}
