
import { useEffect, useState } from "react";
import { Search, Users, RefreshCw } from "lucide-react";
import agentService from "../../services/agentService";

export default function AgentCustomers() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadCustomers() {
    try {
      setError("");
      setCustomers(await agentService.getCustomers());
    } catch (err) {
      setError(err.message || "Unable to load customers.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadCustomers();
  }, []);

  const filtered = customers.filter((customer) =>
    `${customer.full_name} ${customer.email}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Customers</h1>
          <p className="mt-1 text-sm text-slate-500">View customer information and support activity.</p>
        </div>
        <button onClick={loadCustomers} className="flex items-center gap-2 rounded-lg border px-4 py-2 text-sm hover:bg-slate-50">
          <RefreshCw size={16} /> Refresh
        </button>
      </div>

      <div className="relative rounded-xl border border-slate-200 bg-white p-4">
        <Search size={18} className="absolute left-7 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by customer name or email..."
          className="w-full rounded-lg border border-slate-200 py-3 pl-10 pr-3 outline-none focus:border-emerald-500"
        />
      </div>

      {error && <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700">{error}</p>}

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        {loading ? (
          <p className="p-8 text-center text-slate-500">Loading customers...</p>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center">
            <Users size={36} className="mx-auto text-slate-300" />
            <p className="mt-3 font-semibold text-slate-800">No customers found</p>
          </div>
        ) : (
          <>
            <div className="hidden grid-cols-4 gap-4 border-b border-slate-100 bg-slate-50 px-5 py-3 text-xs font-semibold uppercase text-slate-500 md:grid">
              <span>Customer</span>
              <span>Tickets</span>
              <span>Conversations</span>
              <span>Joined</span>
            </div>
            <div className="divide-y divide-slate-100">
              {filtered.map((customer) => (
                <div key={customer.id} className="grid gap-3 px-5 py-4 md:grid-cols-4 md:items-center md:gap-4">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-slate-900">{customer.full_name}</p>
                    <p className="truncate text-sm text-slate-500">{customer.email}</p>
                    <p className="mt-1 text-xs text-slate-400">Customer #{customer.id}</p>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 md:hidden">Tickets: </span>
                    <span className="font-semibold text-slate-800">{customer.ticket_count ?? 0}</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 md:hidden">Conversations: </span>
                    <span className="font-semibold text-slate-800">{customer.conversation_count ?? 0}</span>
                  </div>
                  <div className="text-sm text-slate-500">
                    {customer.created_at ? new Date(customer.created_at).toLocaleDateString() : "—"}
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
      <p className="text-sm text-slate-500">Showing {filtered.length} of {customers.length} customers.</p>
    </div>
  );
}
