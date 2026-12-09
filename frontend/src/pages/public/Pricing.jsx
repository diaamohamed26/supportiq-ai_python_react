
import { useState } from "react";
import SectionHeader from "../../components/public/SectionHeader";
import PricingCard from "../../components/public/PricingCard";
import CTASection from "../../components/public/CTASection";
import FAQAccordion from "../../components/public/FAQAccordion";

const plans = [
  {
    name: "Starter",
    description: "For small teams getting started.",
    monthly: "$0",
    yearly: "$0",
    features: [
      "Up to 2 support agents",
      "Basic AI assistant",
      "Ticket management",
      "Basic dashboard",
      "Limited knowledge base",
    ],
  },
  {
    name: "Professional",
    description: "For growing support teams.",
    monthly: "$29",
    yearly: "$23",
    popular: true,
    features: [
      "Up to 10 support agents",
      "Advanced AI assistant",
      "RAG knowledge integration",
      "Advanced analytics",
      "Workflow automation",
      "Priority support",
    ],
  },
  {
    name: "Business",
    description: "For larger organizations.",
    monthly: "$99",
    yearly: "$79",
    features: [
      "Unlimited support agents",
      "Advanced AI capabilities",
      "Custom integrations",
      "Advanced permissions",
      "Detailed analytics",
      "Dedicated support",
    ],
  },
];

const faqs = [
  { question: "Can I start for free?", answer: "Yes. The Starter plan is designed to let you explore the platform before choosing a paid plan." },
  { question: "Can I change my plan?", answer: "You can change your subscription plan based on your business requirements." },
  { question: "Does pricing include AI usage?", answer: "AI usage limits and allowances depend on the selected plan and final subscription configuration." },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <>
      <section className="bg-slate-950 px-5 py-24 text-center text-white sm:px-8">
        <span className="rounded-full bg-blue-500/10 px-4 py-2 text-sm font-semibold text-blue-300">Simple pricing</span>
        <h1 className="mx-auto mt-7 max-w-3xl text-4xl font-bold sm:text-6xl">Plans that grow with your business.</h1>
        <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-400">Choose the tools and capabilities that match your customer support needs.</p>

        <div className="mt-9 inline-flex rounded-xl border border-white/10 bg-white/5 p-1">
          <button onClick={() => setYearly(false)} className={`rounded-lg px-6 py-3 text-sm font-semibold ${!yearly ? "bg-blue-600 text-white" : "text-slate-400"}`}>
            Monthly
          </button>
          <button onClick={() => setYearly(true)} className={`rounded-lg px-6 py-3 text-sm font-semibold ${yearly ? "bg-blue-600 text-white" : "text-slate-400"}`}>
            Yearly <span className="ml-1 text-xs text-emerald-300">Save 20%</span>
          </button>
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl items-stretch gap-7 lg:grid-cols-3">
          {plans.map((plan) => (
            <PricingCard
              key={plan.name}
              name={plan.name}
              description={plan.description}
              price={yearly ? plan.yearly : plan.monthly}
              features={plan.features}
              popular={plan.popular}
            />
          ))}
        </div>
        <p className="mx-auto mt-8 max-w-3xl text-center text-xs text-slate-400">
          Illustrative pricing for the frontend demo. Final subscription prices, billing terms, and usage limits must be configured before launch.
        </p>
      </section>

      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionHeader eyebrow="Pricing questions" title="Frequently asked questions" />
          <FAQAccordion items={faqs} />
        </div>
      </section>

      <CTASection title="Find the right plan for your team." />
    </>
  );
}
