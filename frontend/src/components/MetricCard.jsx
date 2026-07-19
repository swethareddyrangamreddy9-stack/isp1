const tones = {
  emerald: "text-emerald-700",
  red: "text-red-700",
  blue: "text-blue-700",
  amber: "text-amber-700"
};

export default function MetricCard({ label, value, tone = "emerald", icon: Icon }) {
  const toneClass = tones[tone] || tones.emerald;
  return (
    <div className="panel p-4">
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
          <p className={`mt-2 text-2xl font-bold ${toneClass}`}>{value}</p>
        </div>
        {Icon && <Icon className={`h-8 w-8 ${toneClass}`} />}
      </div>
    </div>
  );
}
