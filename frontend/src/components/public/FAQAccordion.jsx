
import { useState } from "react";
import { ChevronDown } from "lucide-react";

export default function FAQAccordion({ items = [] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="mx-auto max-w-3xl divide-y divide-slate-200">
      {items.map((item, index) => (
        <div key={item.question} className="py-5">
          <button
            type="button"
            onClick={() => setActive(active === index ? -1 : index)}
            className="flex w-full items-center justify-between gap-4 text-left font-semibold text-slate-900"
            aria-expanded={active === index}
          >
            {item.question}
            <ChevronDown className={`shrink-0 transition-transform ${active === index ? "rotate-180 text-blue-600" : "text-slate-400"}`} />
          </button>
          {active === index && (
            <p className="mt-4 pr-8 text-sm leading-7 text-slate-500">{item.answer}</p>
          )}
        </div>
      ))}
    </div>
  );
}
