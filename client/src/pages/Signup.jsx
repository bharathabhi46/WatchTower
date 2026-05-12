import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserPlus } from 'lucide-react';
import { getErrorMessage } from '../api/client.js';
import { AuthPanel } from '../components/AuthPanel.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export const Signup = () => {
  const { signup } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', organization: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);
    try {
      await signup(form);
      navigate('/');
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthPanel title="Create your workspace" subtitle="Start tracking suspicious messages, URLs, and job posts in one dashboard.">
      <form className="space-y-4" onSubmit={onSubmit}>
        {error && <div className="rounded-md bg-red-50 px-3 py-2 text-sm font-medium text-red-700">{error}</div>}
        <label className="block">
          <span className="label">Name</span>
          <input className="input mt-1" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        </label>
        <label className="block">
          <span className="label">Email</span>
          <input className="input mt-1" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
        </label>
        <label className="block">
          <span className="label">Organization</span>
          <input className="input mt-1" value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })} />
        </label>
        <label className="block">
          <span className="label">Password</span>
          <input className="input mt-1" type="password" minLength={8} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
        </label>
        <button className="btn-primary w-full" disabled={loading}>
          <UserPlus size={18} />
          {loading ? 'Creating account...' : 'Create account'}
        </button>
      </form>
      <p className="mt-5 text-center text-sm text-slate-600">
        Already have an account? <Link className="font-semibold text-ink" to="/login">Sign in</Link>
      </p>
    </AuthPanel>
  );
};
