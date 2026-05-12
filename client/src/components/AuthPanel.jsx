import { ShieldCheck } from 'lucide-react';

export const AuthPanel = ({ title, subtitle, children }) => {
  return (
    <div className="grid min-h-screen bg-panel lg:grid-cols-[1fr_1.1fr]">
      <section className="flex items-center justify-center px-6 py-10">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-ink text-white">
              <ShieldCheck size={24} />
            </span>
            <div>
              <h1 className="text-2xl font-black text-ink">WatchTower</h1>
              <p className="text-sm font-medium text-slate-500">AI fraud and scam detection</p>
            </div>
          </div>
          <div className="surface p-6 md:p-8">
            <h2 className="text-2xl font-black text-ink">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">{subtitle}</p>
            <div className="mt-6">{children}</div>
          </div>
        </div>
      </section>
      <section className="hidden bg-ink text-white lg:flex lg:items-center lg:justify-center">
        <div className="max-w-xl px-12">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-signal">Threat command center</p>
          <h2 className="mt-5 text-5xl font-black leading-tight">
            Detect social engineering before it reaches the inbox.
          </h2>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {['Phishing', 'Fake jobs', 'Payment fraud'].map((item) => (
              <div key={item} className="rounded-lg border border-white/15 bg-white/10 p-4">
                <p className="text-sm font-semibold">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
