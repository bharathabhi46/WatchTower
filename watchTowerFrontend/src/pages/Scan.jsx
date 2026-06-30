import { useState } from 'react';
import { AlertCircle, Bot, CheckCircle2, Link2, MailWarning, Search, ShieldAlert } from 'lucide-react';
import { api, getErrorMessage } from '../api/client.js';
import { scoreColor, verdictColor } from '../utils/format.js';

const scanTypes = [
  { value: 'message', label: 'Message', icon: MailWarning },
  { value: 'url', label: 'URL', icon: Link2 },
  { value: 'job', label: 'Job Post', icon: ShieldAlert }
];

const samples = {
  message: 'URGENT: Your account will be locked today. Verify your password and OTP at the link below.',
  url: 'https://secure-paypal-login-support.xyz/verify',
  job: 'Remote assistant role. No interview required. Pay a refundable equipment processing fee by crypto today.'
};

export const Scan = () => {
  const [type, setType] = useState('message');
  const [content, setContent] = useState('');
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      const { data } = await api.post('/scans/analyze', { type, content });
      setResult(data.scan);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const saveReport = async () => {
    if (!result) return;
    const { data } = await api.patch(`/scans/${result._id}/save`, { saved: true });
    setResult(data.scan);
  };

  return (
    <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
      <section className="surface p-6 md:p-8">
        <h1 className="text-3xl font-black text-slate-950">Analyze threat</h1>
        <p className="mt-2 text-sm leading-7 text-slate-600">Paste suspicious content and let WatchTower classify the risk, explain the signals, and suggest next actions.</p>

        <form className="mt-7 space-y-6" onSubmit={submit}>
          <div>
            <span className="label">Threat type</span>
            <div className="mt-3 grid grid-cols-3 gap-3">
              {scanTypes.map((item) => (
                <button
                  type="button"
                  key={item.value}
                  onClick={() => setType(item.value)}
                  className={`flex min-h-[76px] flex-col items-center justify-center gap-3 rounded-3xl border px-3 text-sm font-semibold transition ${
                    type === item.value
                      ? 'border-cyan-500 bg-cyan-500/10 text-slate-950 shadow-sm shadow-cyan-500/10'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <item.icon size={22} className="text-sky-500" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <label className="block">
            <span className="label">Content</span>
            <textarea
              className="input mt-3 min-h-[220px] resize-y leading-7"
              value={content}
              onChange={(event) => setContent(event.target.value)}
              placeholder="Paste a suspicious message, URL, or job post..."
              required
            />
          </label>

          {error && <div className="rounded-md bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</div>}

          <div className="flex flex-col gap-3 sm:flex-row">
            <button className="btn-primary flex-1" disabled={loading}>
              <Search size={18} />
              {loading ? 'Analyzing...' : 'Analyze now'}
            </button>
            <button type="button" className="btn-secondary" onClick={() => setContent(samples[type])}>
              Load example
            </button>
          </div>
        </form>
      </section>

      <section className="surface p-5 md:p-6">
        {!result ? (
          <div className="flex min-h-[520px] flex-col items-center justify-center text-center">
            <span className="flex h-14 w-14 items-center justify-center rounded-lg bg-slate-100 text-slate-500">
              <Bot size={28} />
            </span>
            <h2 className="mt-4 text-xl font-black text-ink">Analysis appears here</h2>
            <p className="mt-2 max-w-sm text-sm leading-6 text-slate-600">WatchTower returns a risk score, suspicious signals, AI explanation, and safety plan after each scan.</p>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="flex flex-col justify-between gap-4 rounded-[28px] border border-slate-200 bg-slate-50/80 p-6 shadow-sm sm:flex-row sm:items-start">
              <div>
                <span className={`rounded-full px-3 py-1 text-xs font-bold ${verdictColor(result.verdict)}`}>{result.verdict}</span>
                <h2 className="mt-3 text-3xl font-black text-slate-950">{result.category}</h2>
                <p className="mt-1 text-sm text-slate-500">Model: {result.model}</p>
              </div>
              <div className="rounded-[24px] bg-gradient-to-br from-cyan-500 to-sky-500 px-6 py-5 text-center text-white shadow-lg shadow-cyan-500/20">
                <p className="text-xs font-bold uppercase opacity-90">Risk</p>
                <p className={`mt-3 text-5xl font-black ${scoreColor(result.riskScore)}`}>{Math.round(result.riskScore)}</p>
              </div>
            </div>

            <div className="space-y-4 rounded-[32px] bg-slate-950/5 p-5">
              <div className="flex items-center gap-2 text-sm font-black text-slate-950">
                <AlertCircle size={18} className="text-sky-500" />
                AI explanation
              </div>
              <p className="text-sm leading-7 text-slate-700">{result.explanation}</p>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-[28px] border border-slate-200 bg-white p-4 text-sm text-slate-700 shadow-sm">
                  <p className="font-semibold text-slate-950">Request summary</p>
                  <p className="mt-2">{result.requestSummary}</p>
                </div>
                <div className="rounded-[28px] border border-slate-200 bg-white p-4 text-sm text-slate-700 shadow-sm">
                  <p className="font-semibold text-slate-950">Response summary</p>
                  <p className="mt-2">{result.responseSummary}</p>
                </div>
              </div>
              <div className="flex items-center justify-between rounded-[28px] border border-slate-200 bg-white p-4 text-sm text-slate-700 shadow-sm">
                <span className="font-semibold text-slate-950">Confidence</span>
                <span className="font-black text-slate-950">{Math.round(result.confidence || 0)}%</span>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-black uppercase tracking-[0.24em] text-slate-500">Suspicious signals</h3>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                {result.signals.map((signal) => (
                  <div key={signal} className="flex items-start gap-3 rounded-[24px] border border-slate-200 bg-white p-4 text-sm text-slate-700 shadow-sm">
                    <ShieldAlert size={18} className="mt-0.5 text-rose-500" />
                    <span>{signal}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-black uppercase tracking-[0.24em] text-slate-500">Safety suggestions</h3>
              <div className="mt-3 grid gap-3 md:grid-cols-2">
                {result.suggestions.map((suggestion) => (
                  <div key={suggestion} className="flex items-start gap-3 rounded-[24px] border border-slate-200 bg-white p-4 text-sm text-slate-700 shadow-sm">
                    <CheckCircle2 size={18} className="mt-0.5 text-emerald-500" />
                    <span>{suggestion}</span>
                  </div>
                ))}
              </div>
            </div>

            <button className="btn-secondary w-full" onClick={saveReport} disabled={result.saved}>
              {result.saved ? 'Report saved' : 'Save report'}
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
