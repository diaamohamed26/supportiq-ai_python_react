
const stats = [
  { value: "94.8%", label: "Resolution rate" },
  { value: "1.2s", label: "Average AI response" },
  { value: "24/7", label: "AI availability" },
  { value: "40%", label: "Less support workload" },
];

export default function StatsSection() {
  return (
    <section className="border-y border-slate-100 bg-white py-14">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 sm:px-8 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-3xl font-bold text-blue-600 sm:text-4xl">{stat.value}</p>
            <p className="mt-2 text-sm text-slate-500">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
