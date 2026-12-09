
import { Link } from "react-router-dom";
import {
  Bot, MessageSquare, BrainCircuit, ChartNoAxesCombined,
  ShieldCheck, Zap, ArrowRight, Clock, Headphones
} from "lucide-react";
import Hero from "../../components/public/Hero";
import StatsSection from "../../components/public/StatsSection";
import SectionHeader from "../../components/public/SectionHeader";
import FeatureCard from "../../components/public/FeatureCard";
import TestimonialCard from "../../components/public/TestimonialCard";
import CTASection from "../../components/public/CTASection";
import LogoCloud from "../../components/public/LogoCloud";

const features = [
  { icon: Bot, title: "AI-Powered Support", description: "Give customers instant, intelligent answers with an AI assistant available around the clock.", color: "blue" },
  { icon: BrainCircuit, title: "Knowledge-Based AI", description: "Use your own business documents and knowledge base to generate relevant answers.", color: "purple" },
  { icon: MessageSquare, title: "Smart Conversations", description: "Manage customer conversations and keep every interaction organized.", color: "green" },
  { icon: ChartNoAxesCombined, title: "Advanced Analytics", description: "Understand support performance with meaningful reports and insights.", color: "orange" },
  { icon: Zap, title: "Workflow Automation", description: "Reduce repetitive tasks and help your support team work efficiently.", color: "blue" },
  { icon: ShieldCheck, title: "Secure Platform", description: "Manage users, roles, and permissions in one centralized workspace.", color: "purple" },
];

const testimonials = [
  { name: "Sarah Johnson", role: "Support Manager", company: "Demo Company", initials: "SJ", quote: "Having customer conversations and support tickets in one place makes our workflow much easier." },
  { name: "Michael Chen", role: "Operations Lead", company: "Demo Business", initials: "MC", quote: "The AI assistant helps us respond quickly and keeps our support team organized." },
  { name: "Emily Davis", role: "Product Manager", company: "Demo Startup", initials: "ED", quote: "The analytics dashboard gives us a clearer picture of customer support activity." },
];

export default function Home() {
  return (
    <>
      <Hero
        title="Customer Support,"
        highlight="Reimagined with AI."
        description="Deliver faster, smarter, and more personalized customer experiences. SupportIQ brings AI conversations, ticket management, and analytics together."
      />

      <LogoCloud />
      <StatsSection />

      <section className="bg-slate-50 px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            eyebrow="Everything you need"
            title="One platform. Smarter support."
            description="Powerful tools designed to simplify customer service and help your team focus on what matters."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => <FeatureCard key={feature.title} {...feature} />)}
          </div>
          <div className="mt-12 text-center">
            <Link to="/features" className="inline-flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-700">
              Explore all features <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <span className="font-semibold text-blue-600">SMARTER WORKFLOWS</span>
            <h2 className="mt-5 text-3xl font-bold leading-tight text-slate-900 sm:text-5xl">
              Let AI handle the repetitive work.
            </h2>
            <p className="mt-6 leading-8 text-slate-500">
              Give your support team more time to solve complex problems.
              SupportIQ helps automate common questions, organize tickets,
              and make customer interactions more efficient.
            </p>
            <div className="mt-8 space-y-5">
              {[
                [Clock, "24/7 customer assistance"],
                [BrainCircuit, "Answers powered by your knowledge base"],
                [Headphones, "Smooth handoff to human agents"],
              ].map(([Icon, text]) => (
                <div key={text} className="flex items-center gap-4">
                  <span className="rounded-xl bg-blue-50 p-3 text-blue-600"><Icon size={22} /></span>
                  <span className="font-medium text-slate-700">{text}</span>
                </div>
              ))}
            </div>
            <Link to="/solutions" className="mt-9 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-semibold text-white hover:bg-blue-700">
              Discover solutions <ArrowRight size={18} />
            </Link>
          </div>

          <div className="rounded-3xl bg-slate-950 p-5 shadow-2xl sm:p-8">
            <div className="rounded-2xl bg-white p-5 sm:p-7">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-5">
                <div className="rounded-xl bg-blue-600 p-3 text-white"><Bot size={24} /></div>
                <div>
                  <p className="font-bold text-slate-900">SupportIQ Assistant</p>
                  <p className="text-xs text-emerald-600">Online · AI Assistant</p>
                </div>
              </div>
              <div className="space-y-5 py-7">
                <div className="max-w-[85%] rounded-2xl rounded-tl-none bg-slate-100 p-4 text-sm leading-6 text-slate-700">
                  Hi! Welcome to our support center. How can I help you today?
                </div>
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-none bg-blue-600 p-4 text-sm text-white">
                  I need help tracking my order.
                </div>
                <div className="max-w-[85%] rounded-2xl rounded-tl-none bg-slate-100 p-4 text-sm leading-6 text-slate-700">
                  Absolutely! I can help with that. Please share your order number.
                </div>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-400">
                Type your message...
                <span className="rounded-lg bg-blue-600 p-2 text-white"><ArrowRight size={16} /></span>
              </div>
            </div>
            <p className="mt-5 text-center text-xs text-slate-400">Illustrative conversation preview</p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Customer stories" title="Built around better experiences" description="See how a unified support workspace can help teams serve customers." />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => <TestimonialCard key={item.name} {...item} />)}
          </div>
        </div>
      </section>

      <CTASection />
    </>
  );
}
