
export default function SectionHeader({
  eyebrow,
  title,
  description,
  centered = true,
}) {
  return (
    <div className={`max-w-3xl mb-12 ${centered ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <span className="inline-flex items-center rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600 mb-4">
          {eyebrow}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-900">
        {title}
      </h2>
      {description && (
        <p className="mt-5 text-base sm:text-lg leading-8 text-slate-500">
          {description}
        </p>
      )}
    </div>
  );
}
