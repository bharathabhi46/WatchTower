import { useEffect, useState } from 'react';
import { FileText, RefreshCw } from 'lucide-react';
import { api, getErrorMessage } from '../api/client.js';
import { ScanTable } from '../components/ScanTable.jsx';

export const Reports = () => {
  const [reports, setReports] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/reports/saved');
      setReports(data.items);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const onSaved = (updated) => {
    setReports((items) => items.filter((item) => item._id !== updated._id || updated.saved));
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-[32px] bg-white/90 p-6 shadow-soft md:flex-row md:items-end md:p-8">
        <div>
          <h1 className="text-3xl font-black text-slate-950">Saved reports</h1>
          <p className="mt-2 text-sm text-slate-600">Downloadable analysis records for escalations, training, and follow-up.</p>
        </div>
        <button className="btn-secondary rounded-3xl px-4 py-3" onClick={load} disabled={loading}>
          <RefreshCw size={18} />
          Refresh
        </button>
      </div>

      {error && <div className="rounded-[28px] bg-rose-50/80 px-4 py-3 text-sm font-medium text-rose-700 ring-1 ring-rose-200">{error}</div>}

      <section className="card-glow">
        <div className="mb-4 flex items-center gap-2">
          <FileText size={19} />
          <h2 className="text-lg font-black text-ink">Report library</h2>
        </div>
        <ScanTable scans={reports} onSaved={onSaved} />
      </section>
    </div>
  );
};
