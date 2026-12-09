
import { ShoppingCart, GraduationCap, HeartPulse, Laptop, Building2, Headset } from "lucide-react";
import Hero from "../../components/public/Hero";
import SectionHeader from "../../components/public/SectionHeader";
import CTASection from "../../components/public/CTASection";

const solutions = [
  { icon: ShoppingCart, title: "E-commerce", description: "Help customers with orders, delivery updates, returns, refunds, and product questions.", items: ["Order support", "Returns assistance", "Product information"] },
  { icon: Laptop, title: "SaaS & Technology", description: "Support users with onboarding, troubleshooting, subscriptions, and technical questions.", items: ["Technical support", "Account assistance", "User onboarding"] },
  { icon: GraduationCap, title: "Education", description: "Help students and educators find information and resolve common support requests.", items: ["Student assistance", "Course information", "Administrative support"] },
  { icon: HeartPulse, title: "Healthcare", description: "Organize general service inquiries and improve administrative communication.", items: ["Appointment inquiries", "Service information", "Patient communication"] },
  { icon: Building2, title: "Enterprise", description: "Bring multiple support teams, departments, and workflows into one platform.", items: ["Team management", "Centralized reporting", "Role-based access"] },
  { icon: Headset, title: "Customer Service Teams", description: "Give agents the context and tools they need to deliver consistent service.", items: ["Shared inbox", "Ticket assignment", "Performance analytics"] },
];

export default function Solutions() {
  return (
    <>
      <Hero eyebrow="Solutions for every team" title="Support that adapts to" highlight="your business." description="Build a customer support experience around your industry, workflows, and customers." />
      <section className="bg-slate-50 px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Industry solutions" title="One platform, multiple possibilities" description="Flexible customer support capabilities for different business needs." />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {solutions.map(({ icon: Icon, title, description, items }) => (
              <article key={title} className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600"><Icon size={27} /></div>
                <h3 className="text-xl font-bold text-slate-900">{title}</h3>
                <p className="mt-3 leading-7 text-slate-500">{description}</p>
                <ul className="mt-6 space-y-3">
                  {items.map((item) => <li key={item} className="flex items-center gap-2 text-sm text-slate-600"><span className="h-1.5 w-1.5 rounded-full bg-blue-600" />{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
      <CTASection title="Let's build a better support experience." />
    </>
  );
}
