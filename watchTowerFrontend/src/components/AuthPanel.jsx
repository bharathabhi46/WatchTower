import { ShieldCheck } from 'lucide-react';

export const AuthPanel = ({ title, subtitle, children }) => {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(56,189,248,0.16),_transparent_24%),linear-gradient(180deg,_#eef8ff_0%,_#f5fbff_45%,_#ffffff_100%)] lg:grid lg:grid-cols-[1fr_1.05fr]">
      <section className="flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 rounded-[32px] border border-slate-200/75 bg-white/90 p-6 shadow-soft backdrop-blur-sm">
            <div className="mb-6 flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-sky-500 to-cyan-500 text-white shadow-lg shadow-cyan-500/20">
                <ShieldCheck size={24} />
              </span>
              <div>
                <h1 className="text-2xl font-black text-slate-950">WatchTower</h1>
                <p className="text-sm font-medium text-slate-500">AI fraud and scam detection</p>
              </div>
            </div>
            <h2 className="text-2xl font-black text-slate-950">{title}</h2>
            <p className="mt-3 text-sm leading-6 text-slate-600">{subtitle}</p>
          </div>
          <div className="surface p-6 md:p-8">
            <div className="mt-2">{children}</div>
          </div>
        </div>
      </section>
      <section className="hidden bg-slate-950 text-white lg:flex lg:items-center lg:justify-center">
        <div className="max-w-xl px-12">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-sky-300">Threat command center</p>
          <h2 className="mt-5 text-5xl font-black leading-tight text-white">
            Detect social engineering before it reaches the inbox.
          </h2>
          <div className="mt-8 grid grid-cols-3 gap-4">
            {['Phishing', 'Fake jobs', 'Payment fraud'].map((item) => (
              <div key={item} className="rounded-[28px] border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
                <p className="text-sm font-semibold text-white">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
