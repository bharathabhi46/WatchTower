export const StatCard = ({ label, value, helper, tone = 'default' }) => {
  const tones = {
    default: 'border-slate-200 bg-white',
    danger: 'border-rose-200 bg-rose-50/80',
    safe: 'border-emerald-200 bg-emerald-50/80',
    signal: 'border-sky-200 bg-sky-50/80'
  };

  return (
    <div className={`rounded-[28px] border p-6 shadow-sm ${tones[tone]}`}>
      <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-500">{label}</p>
      <p className="mt-4 text-4xl font-black text-slate-950">{value}</p>
      <p className="mt-3 text-sm text-slate-600">{helper}</p>
    </div>
  );
};
