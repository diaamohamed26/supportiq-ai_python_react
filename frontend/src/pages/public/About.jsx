
import { Target, Eye, Heart, Users, Lightbulb, ShieldCheck } from "lucide-react";
import Hero from "../../components/public/Hero";
import SectionHeader from "../../components/public/SectionHeader";
import CTASection from "../../components/public/CTASection";

const values = [
  [Users, "Customer First", "Every feature should help create a better customer experience."],
  [Lightbulb, "Innovation", "We explore practical AI solutions that make everyday work easier."],
  [ShieldCheck, "Trust & Security", "We believe customer information deserves responsible handling."],
  [Heart, "Human Connection", "Technology should empower people, not replace meaningful interactions."],
];

export default function About() {
  return (
    <>
      <Hero eyebrow="About SupportIQ" title="Making customer support" highlight="smarter and simpler." description="We are building an AI-powered customer support platform that helps businesses organize conversations, empower agents, and serve customers better." />
      <section className="px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
          <div>
            <SectionHeader centered={false} eyebrow="Our story" title="Better support starts with better tools." description="SupportIQ is designed around a simple idea: customer support should be connected, intelligent, and easy to manage. By bringing AI assistance, ticket workflows, knowledge management, and analytics together, we aim to make support operations more effective." />
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              [Target, "Our Mission", "Make intelligent customer support accessible and manageable."],
              [Eye, "Our Vision", "Create a world where every customer interaction is meaningful."],
            ].map(([Icon, title, description]) => (
              <div key={title} className="rounded-2xl bg-slate-50 p-7">
                <Icon size={30} className="text-blue-600" />
                <h3 className="mt-6 text-xl font-bold text-slate-900">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-slate-50 px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader eyebrow="What matters to us" title="Our core values" description="The principles that guide the way we design and build SupportIQ." />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(([Icon, title, description]) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-white p-7">
                <Icon size={28} className="text-blue-600" />
                <h3 className="mt-5 font-bold text-slate-900">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  );
}
