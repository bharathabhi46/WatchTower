import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BarChart3, FileText, LogOut, Radar, ScanSearch, Shield, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const navItems = [
  { to: '/', label: 'Dashboard', icon: BarChart3 },
  { to: '/scan', label: 'Analyze', icon: ScanSearch },
  { to: '/reports', label: 'Reports', icon: FileText },
  { to: '/profile', label: 'Profile', icon: UserRound }
];

export const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const onLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-panel">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-72 border-r border-slate-200/80 bg-slate-950 px-5 py-6 text-slate-100 lg:block">
        <Link to="/" className="flex items-center gap-3 px-2">
          <span className="flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-sky-400 to-cyan-500 text-white shadow-lg shadow-cyan-400/20">
            <Shield size={24} />
          </span>
          <span>
            <span className="block text-lg font-black text-white">WatchTower</span>
            <span className="text-xs font-medium text-slate-300">Command center</span>
          </span>
        </Link>
        <nav className="mt-10 space-y-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-3xl px-4 py-3 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-gradient-to-r from-sky-500 to-cyan-500 text-white shadow-lg shadow-cyan-500/20'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`
              }
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-10 border-b border-slate-200/20 bg-slate-950/95 px-4 py-4 backdrop-blur md:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-3xl bg-white/10 text-sky-200 shadow-inner shadow-sky-900/10">
                <Shield size={20} />
              </span>
              <div>
                <p className="text-xs uppercase tracking-[0.24em] text-sky-300/80">Threat command</p>
                <h1 className="text-lg font-black text-white">WatchTower console</h1>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden text-right text-sm md:block">
                <span className="block font-semibold text-white">{user?.name}</span>
                <span className="text-slate-400">{user?.email}</span>
              </span>
              <button className="btn-secondary px-4 py-3 text-sm" onClick={onLogout} title="Log out">
                <LogOut size={18} />
              </button>
            </div>
          </div>
          <nav className="mt-4 grid grid-cols-4 gap-2 lg:hidden">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center justify-center rounded-md px-2 py-2 text-xs font-semibold ${
                    isActive ? 'bg-ink text-white' : 'bg-slate-100 text-slate-600'
                  }`
                }
              >
                <item.icon size={16} />
                <span className="sr-only">{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </header>
        <main className="px-4 py-6 md:px-8">{children}</main>
      </div>
    </div>
  );
};
