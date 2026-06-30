import { Download, Save } from 'lucide-react';
import { api } from '../api/client.js';
import { formatDate, scoreColor, verdictColor } from '../utils/format.js';

export const ScanTable = ({ scans, onSaved }) => {
  const toggleSaved = async (scan) => {
    const { data } = await api.patch(`/scans/${scan._id}/save`, { saved: !scan.saved });
    onSaved?.(data.scan);
  };

  const download = async (scan) => {
    const response = await api.get(`/reports/${scan._id}/download`, { responseType: 'blob' });
    const url = URL.createObjectURL(response.data);
    const link = document.createElement('a');
    link.href = url;
    link.download = `watchtower-report-${scan._id}.txt`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  if (!scans?.length) {
    return <div className="rounded-[28px] border border-dashed border-slate-300/80 bg-white/80 p-10 text-center text-sm font-medium text-slate-500">No scans yet.</div>;
  }

  return (
    <div className="overflow-hidden rounded-[28px] border border-slate-200/80 bg-white shadow-soft">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-sm">
          <thead className="bg-slate-950 text-left text-xs font-bold uppercase tracking-wide text-slate-200/80">
            <tr>
              <th className="px-4 py-3">Content</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Risk</th>
              <th className="px-4 py-3">Verdict</th>
              <th className="px-4 py-3">Date</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {scans.map((scan) => (
              <tr key={scan._id}>
                <td className="max-w-xs px-4 py-3">
                  <p className="truncate font-semibold text-slate-950">{scan.content}</p>
                  <p className="text-xs uppercase text-slate-500">{scan.type}</p>
                </td>
                <td className="px-4 py-3 font-medium text-slate-700">{scan.category}</td>
                <td className={`px-4 py-3 font-black ${scoreColor(scan.riskScore)}`}>{Math.round(scan.riskScore)}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${verdictColor(scan.verdict)}`}>{scan.verdict}</span>
                </td>
                <td className="px-4 py-3 text-slate-500">{formatDate(scan.createdAt)}</td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <button className="btn-secondary px-3 py-2" onClick={() => toggleSaved(scan)} title={scan.saved ? 'Unsave report' : 'Save report'}>
                      <Save size={16} className={scan.saved ? 'fill-ink' : ''} />
                    </button>
                    <button className="btn-secondary px-3 py-2" onClick={() => download(scan)} title="Download report">
                      <Download size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
