
export default function LogoCloud() {
  const brands = ["ACME", "NEXORA", "VERTEX", "CLOUDLY", "FLOWBASE"];

  return (
    <section className="bg-white py-12">
      <div className="mx-auto max-w-7xl px-5 text-center sm:px-8">
        <p className="mb-8 text-xs font-bold uppercase tracking-[0.2em] text-slate-400">
          Designed for teams building better customer experiences
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {brands.map((brand) => (
            <span key={brand} className="text-xl font-extrabold tracking-wider text-slate-300">{brand}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
