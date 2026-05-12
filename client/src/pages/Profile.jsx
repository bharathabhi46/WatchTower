import { useState } from 'react';
import { Bell, Save, UserRound } from 'lucide-react';
import { getErrorMessage } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';

export const Profile = () => {
  const { user, updateProfile } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    organization: user?.organization || '',
    alertEmails: (user?.alertEmails || []).join(', ')
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setMessage('');
    setError('');
    setLoading(true);
    try {
      await updateProfile({
        name: form.name,
        organization: form.organization,
        alertEmails: form.alertEmails.split(',').map((item) => item.trim()).filter(Boolean)
      });
      setMessage('Profile updated');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-black text-ink">Profile</h1>
        <p className="mt-1 text-sm text-slate-600">Manage analyst details and alert recipients.</p>
      </div>

      <form className="surface space-y-5 p-5 md:p-6" onSubmit={submit}>
        <div className="flex items-center gap-2">
          <UserRound size={19} />
          <h2 className="text-lg font-black text-ink">User profile</h2>
        </div>

        {message && <div className="rounded-md bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">{message}</div>}
        {error && <div className="rounded-md bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</div>}

        <div className="grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className="label">Name</span>
            <input className="input mt-1" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
          </label>
          <label className="block">
            <span className="label">Organization</span>
            <input className="input mt-1" value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })} />
          </label>
        </div>

        <label className="block">
          <span className="label">Primary email</span>
          <input className="input mt-1 bg-slate-50" value={user?.email || ''} disabled />
        </label>

        <label className="block">
          <span className="label">Additional alert emails</span>
          <div className="mt-1 flex gap-2">
            <span className="flex w-11 items-center justify-center rounded-md border border-slate-200 bg-slate-50 text-slate-500">
              <Bell size={18} />
            </span>
            <input
              className="input"
              value={form.alertEmails}
              onChange={(e) => setForm({ ...form, alertEmails: e.target.value })}
              placeholder="security@example.com, analyst@example.com"
            />
          </div>
        </label>

        <button className="btn-primary" disabled={loading}>
          <Save size={18} />
          {loading ? 'Saving...' : 'Save changes'}
        </button>
      </form>
    </div>
  );
};
