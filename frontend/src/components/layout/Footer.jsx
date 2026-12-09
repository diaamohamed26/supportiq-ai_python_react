
import { Link } from "react-router-dom";
import { Sparkles, Mail, ArrowUpRight } from "lucide-react";

const groups = [
  {
    title: "Product",
    links: [
      ["Features", "/features"],
      ["Solutions", "/solutions"],
      ["Pricing", "/pricing"],
    ],
  },
  {
    title: "Company",
    links: [
      ["About us", "/about"],
      ["Contact", "/contact"],
      ["FAQ", "/faq"],
    ],
  },
  {
    title: "Account",
    links: [
      ["Sign in", "/login"],
      ["Create account", "/register"],
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Link to="/" className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">
              <Sparkles size={22} />
            </span>
            <span className="text-xl font-extrabold">SupportIQ.</span>
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-7 text-slate-400">
            Intelligent customer support powered by AI. Manage conversations,
            automate tickets, and build better customer experiences.
          </p>
          <a href="mailto:support@example.com" className="mt-6 inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white">
            <Mail size={17} /> support@example.com
          </a>
        </div>

        {groups.map((group) => (
          <div key={group.title}>
            <h3 className="mb-6 font-semibold">{group.title}</h3>
            <div className="flex flex-col gap-4">
              {group.links.map(([label, to]) => (
                <Link key={to} to={to} className="flex items-center gap-1 text-sm text-slate-400 transition hover:text-blue-400">
                  {label} <ArrowUpRight size={13} />
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-7 text-sm text-slate-500 sm:px-8 md:flex-row">
          <p>© {new Date().getFullYear()} SupportIQ AI. All rights reserved.</p>
          <p>Built for smarter customer experiences.</p>
        </div>
      </div>
    </footer>
  );
}
