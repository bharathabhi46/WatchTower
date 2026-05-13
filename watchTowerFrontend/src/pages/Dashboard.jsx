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
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="text-3xl font-black text-ink">Threat dashboard</h1>
          <p className="mt-1 text-sm text-slate-600">Risk trends, scan volume, and recent detections across your workspace.</p>
        </div>
      </div>

      {error && <div className="rounded-md bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</div>}

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Total scans" value={summary.total || 0} helper="All analyzed items" />
        <StatCard label="Average risk" value={Math.round(summary.averageRisk || 0)} helper="Across scan history" tone="signal" />
        <StatCard label="High risk" value={summary.highRisk || 0} helper="Score 65 or above" tone="danger" />
        <StatCard label="Saved reports" value={summary.saved || 0} helper="Bookmarked analyses" tone="safe" />
      </div>

      <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <section className="surface p-5">
          <div className="mb-4 flex items-center gap-2">
            <Gauge size={19} />
            <h2 className="text-lg font-black text-ink">Risk distribution</h2>
          </div>
          <div className="h-72">
            <Doughnut data={riskData} options={{ maintainAspectRatio: false, plugins: { legend: { position: 'bottom' } } }} />
          </div>
        </section>
        <section className="surface p-5">
          <div className="mb-4 flex items-center gap-2">
            <ScanLine size={19} />
            <h2 className="text-lg font-black text-ink">Scans by type</h2>
          </div>
          <div className="h-72">
            <Bar data={typeData} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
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
