
import { useMemo, useState } from "react";
import { Search, HelpCircle } from "lucide-react";
import SectionHeader from "../../components/public/SectionHeader";
import FAQAccordion from "../../components/public/FAQAccordion";
import CTASection from "../../components/public/CTASection";

const categories = {
  General: [
    { question: "What is SupportIQ AI?", answer: "SupportIQ is a customer support platform designed to combine AI assistance, ticket management, conversations, and analytics." },
    { question: "Who can use SupportIQ?", answer: "The platform is designed for businesses, customer support agents, administrators, and customers." },
    { question: "Does SupportIQ work on mobile?", answer: "The public website is designed to be responsive across desktop, tablet, and mobile screens." },
  ],
  AI: [
    { question: "How does the AI assistant work?", answer: "The AI assistant uses a language model to understand customer questions and generate responses." },
    { question: "What is RAG?", answer: "Retrieval-Augmented Generation retrieves relevant information from your knowledge base and provides it to the language model as context for answering questions." },
    { question: "Can I use my own documents?", answer: "The planned knowledge management functionality supports uploading and organizing company documents for AI retrieval." },
  ],
  Support: [
    { question: "Can customers create tickets?", answer: "Yes. The customer portal is designed to let customers create tickets and follow their status." },
    { question: "Can agents manage tickets?", answer: "Yes. Agents can work with assigned tickets, respond to customers, and track ticket progress." },
    { question: "Can administrators manage users?", answer: "Yes. The admin workspace includes user management and role-based permission functionality." },
  ],
  Billing: [
    { question: "Is there a free plan?", answer: "The demo pricing page includes a Starter plan. Actual plan availability depends on the final subscription configuration." },
    { question: "Can I upgrade my plan?", answer: "Subscription upgrades can be supported once billing functionality is connected." },
  ],
};

export default function FAQ() {
  const [category, setCategory] = useState("General");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    const all = Object.entries(categories).flatMap(([group, items]) =>
      items.map((item) => ({ ...item, category: group }))
    );

    return all.filter((item) => {
      const matchesCategory = category === "All" || item.category === category;
      const matchesSearch = `${item.question} ${item.answer}`.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  return (
    <>
      <section className="bg-slate-950 px-5 py-24 text-center text-white sm:px-8">
        <HelpCircle className="mx-auto mb-5 text-blue-400" size={42} />
        <h1 className="text-4xl font-bold sm:text-6xl">How can we help?</h1>
        <p className="mt-5 text-slate-400">Find answers to common questions about SupportIQ.</p>
        <div className="mx-auto mt-9 flex max-w-xl items-center gap-3 rounded-xl bg-white px-5 py-4">
          <Search className="text-slate-400" size={20} />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search frequently asked questions..." className="w-full bg-transparent text-sm text-slate-900 outline-none" />
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionHeader eyebrow="Help center" title="Frequently asked questions" description="Browse by category or search for the answer you need." />

          <div className="mb-10 flex flex-wrap justify-center gap-3">
            {["All", ...Object.keys(categories)].map((item) => (
              <button key={item} onClick={() => setCategory(item)} className={`rounded-xl px-5 py-2.5 text-sm font-semibold transition ${category === item ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600 hover:bg-blue-50"}`}>
                {item}
              </button>
            ))}
          </div>

          {filtered.length ? (
            <FAQAccordion key={`${category}-${search}`} items={filtered} />
          ) : (
            <div className="rounded-2xl bg-slate-50 py-12 text-center">
              <Search className="mx-auto text-slate-400" size={30} />
              <p className="mt-4 font-semibold text-slate-800">No questions found</p>
              <p className="mt-2 text-sm text-slate-500">Try another search term or category.</p>
            </div>
          )}
        </div>
      </section>

      <CTASection title="Still have questions?" description="Our team is ready to help you find the right solution." />
    </>
  );
}
