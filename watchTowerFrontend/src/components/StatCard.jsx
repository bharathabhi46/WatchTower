export const StatCard = ({ label, value, helper, tone = 'default' }) => {
  const tones = {
    default: 'border-slate-200',
    danger: 'border-red-200 bg-red-50',
    safe: 'border-emerald-200 bg-emerald-50',
    signal: 'border-yellow-200 bg-yellow-50'
  };

  return (
    <div className={`rounded-lg border bg-white p-5 ${tones[tone]}`}>
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <p className="mt-2 text-3xl font-black text-ink">{value}</p>
      <p className="mt-1 text-sm text-slate-500">{helper}</p>
    </div>
  );
};
