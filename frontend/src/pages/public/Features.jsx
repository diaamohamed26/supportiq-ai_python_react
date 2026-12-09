
import {
  Bot, BrainCircuit, MessageSquare, Ticket, ChartNoAxesCombined,
  ShieldCheck, Workflow, Search, Users, Database
} from "lucide-react";
import Hero from "../../components/public/Hero";
import SectionHeader from "../../components/public/SectionHeader";
import FeatureCard from "../../components/public/FeatureCard";
import CTASection from "../../components/public/CTASection";

const features = [
  [Bot, "AI Customer Assistant", "Provide instant automated support and help customers find answers.", "blue"],
  [BrainCircuit, "RAG Knowledge System", "Connect business knowledge to AI responses using document retrieval.", "purple"],
  [MessageSquare, "Live Conversations", "Organize messages, conversation history, and customer interactions.", "green"],
  [Ticket, "Ticket Management", "Create, assign, prioritize, and track customer support tickets.", "orange"],
  [ChartNoAxesCombined, "Analytics & Reports", "Track key metrics and understand customer support performance.", "blue"],
  [ShieldCheck, "Roles & Permissions", "Manage administrators, agents, customers, and access permissions.", "purple"],
  [Workflow, "Automation", "Streamline repetitive support processes and common workflows.", "green"],
  [Search, "Smart Search", "Find relevant information across your knowledge base.", "orange"],
  [Users, "Customer Management", "View customer profiles, activity, and support history.", "blue"],
  [Database, "Knowledge Management", "Upload, organize, and manage company knowledge documents.", "purple"],
];

export default function Features() {
  return (
    <>
      <Hero
        eyebrow="Powerful platform capabilities"
        title="Everything your support team needs."
        highlight="All in one place."
        description="From AI-powered conversations to advanced ticket management, discover the tools that help your team deliver better support."
      />
      <section className="bg-slate-50 px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="Platform features" title="Powerful tools. Simple workflows." description="A connected support experience for your customers, agents, and administrators." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map(([icon, title, description, color]) => (
              <FeatureCard key={title} icon={icon} title={title} description={description} color={color} />
            ))}
          </div>
        </div>
      </section>
      <CTASection title="Bring your support operations together." />
    </>
  );
}
