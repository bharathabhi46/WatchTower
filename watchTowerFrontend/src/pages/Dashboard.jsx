import { useEffect, useMemo, useState } from 'react';
import { Bar, Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend } from 'chart.js';
import { AlertTriangle, Gauge, ScanLine } from 'lucide-react';
import { api, getErrorMessage } from '../api/client.js';
import { StatCard } from '../components/StatCard.jsx';
import { ScanTable } from '../components/ScanTable.jsx';

ChartJS.register(ArcElement, BarElement, CategoryScale, LinearScale, Tooltip, Legend);

export const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  const load = async () => {
    try {
      const { data } = await api.get('/scans/stats');
      setStats(data);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  useEffect(() => {
    load();
  }, []);

  const typeData = useMemo(() => {
    const labels = stats?.byType?.map((item) => item._id) || [];
    return {
      labels,
      datasets: [
        {
          label: 'Scans',
          data: stats?.byType?.map((item) => item.count) || [],
          backgroundColor: ['#15171a', '#d94d3f', '#f4b740']
        }
      ]
    };
  }, [stats]);

  const riskData = useMemo(() => {
    const labels = ['Low', 'Suspicious', 'High', 'Critical'];
    const values = [0, 0, 0, 0];
    stats?.riskBuckets?.forEach((bucket) => {
      const index = { 0: 0, 35: 1, 65: 2, 85: 3 }[bucket._id];
      if (index !== undefined) values[index] = bucket.count;
    });
    return {
      labels,
      datasets: [
        {
          data: values,
          backgroundColor: ['#2f9d73', '#f4b740', '#e97842', '#d94d3f'],
          borderWidth: 0
        }
      ]
    };
  }, [stats]);

  const summary = stats?.summary || {};

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-[32px] bg-white/90 p-6 shadow-soft md:flex-row md:items-end md:p-8">
        <div>
          <h1 className="text-3xl font-black text-slate-950">Threat dashboard</h1>
          <p className="mt-2 text-sm text-slate-600">Risk trends, scan volume, and recent detections across your workspace.</p>
        </div>
        <div className="rounded-3xl bg-slate-950/5 px-4 py-3 text-sm font-semibold text-slate-700">
          Updated in real time with AI risk signals.
        </div>
      </div>

      {error && <div className="rounded-[28px] bg-rose-50/80 px-4 py-3 text-sm font-medium text-rose-700 ring-1 ring-rose-200">{error}</div>}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total scans" value={summary.total || 0} helper="All analyzed items" />
        <StatCard label="Average risk" value={Math.round(summary.averageRisk || 0)} helper="Across scan history" tone="signal" />
        <StatCard label="High risk" value={summary.highRisk || 0} helper="Score 65 or above" tone="danger" />
        <StatCard label="Saved reports" value={summary.saved || 0} helper="Bookmarked analyses" tone="safe" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="card-glow">
          <div className="mb-4 flex items-center gap-3 text-slate-900">
            <Gauge size={20} className="text-sky-500" />
            <h2 className="text-lg font-black">Risk distribution</h2>
          </div>
          <div className="h-72 rounded-[28px] bg-white p-4 shadow-sm">
            <Doughnut data={riskData} options={{ maintainAspectRatio: false, plugins: { legend: { position: 'bottom', labels: { color: '#475569' } } } }} />
          </div>
        </section>
        <section className="card-glow">
          <div className="mb-4 flex items-center gap-3 text-slate-900">
            <ScanLine size={20} className="text-cyan-500" />
            <h2 className="text-lg font-black">Scans by type</h2>
          </div>
          <div className="h-72 rounded-[28px] bg-white p-4 shadow-sm">
            <Bar data={typeData} options={{ maintainAspectRatio: false, plugins: { legend: { display: false }, tooltip: { backgroundColor: '#0f172a', titleColor: '#fff', bodyColor: '#e2e8f0' } } }} />
          </div>
        </section>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2">
          <AlertTriangle size={19} />
          <h2 className="text-lg font-black text-ink">Recent scans</h2>
        </div>
        <ScanTable scans={stats?.recent || []} onSaved={load} />
      </section>
    </div>
  );
};
