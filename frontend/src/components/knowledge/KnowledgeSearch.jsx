import { useState } from "react";
import { Search, Sparkles, FileText } from "lucide-react";

export default function KnowledgeSearch({
  onSearch,
  results = [],
  loading = false,
  searched = false,
}) {
  const [query, setQuery] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (query.trim().length >= 2) onSearch(query.trim());
  };

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex items-center gap-3">
        <div className="rounded-xl bg-violet-50 p-3 text-violet-600">
          <Sparkles size={22} />
        </div>
        <div>
          <h2 className="font-bold text-slate-900">Semantic search</h2>
          <p className="text-sm text-slate-500">
            Ask a question and find relevant knowledge.
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 flex flex-col gap-3 sm:flex-row">
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          minLength={2}
          maxLength={2000}
          placeholder="Example: What is the refund policy?"
          className="min-w-0 flex-1 rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
        <button
          type="submit"
          disabled={loading || query.trim().length < 2}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50"
        >
          <Search size={17} />
          {loading ? "Searching..." : "Search"}
        </button>
      </form>

      {searched && (
        <div className="mt-6">
          <h3 className="mb-3 text-sm font-semibold text-slate-800">
            Search results ({results.length})
          </h3>

          {results.length === 0 ? (
            <p className="rounded-xl bg-slate-50 p-5 text-sm text-slate-500">
              No relevant knowledge was found for this question.
            </p>
          ) : (
            <div className="space-y-3">
              {results.map((result, index) => (
                <article
                  key={result.chunk_id || `${result.document_id}-${index}`}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <FileText size={16} className="shrink-0 text-blue-600" />
                      <h4 className="truncate text-sm font-semibold text-slate-800">
                        {result.document_title || "Knowledge document"}
                      </h4>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                      {`${(Number(result.similarity || 0) * 100).toFixed(1)}% match`}
                    </span>
                  </div>
                  <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-slate-600">
                    {result.content}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
