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
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 border-r border-slate-200 bg-white px-4 py-5 lg:block">
        <Link to="/" className="flex items-center gap-3 px-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-ink text-white">
            <Shield size={22} />
          </span>
          <span>
            <span className="block text-lg font-black text-ink">WatchTower</span>
            <span className="text-xs font-medium text-slate-500">Fraud intelligence</span>
          </span>
        </Link>
        <nav className="mt-8 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-semibold transition ${
                  isActive ? 'bg-ink text-white' : 'text-slate-600 hover:bg-slate-100 hover:text-ink'
                }`
              }
            >
              <item.icon size={18} />
              {item.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur md:px-8">
          <div className="flex items-center justify-between gap-4">
            <Link to="/" className="flex items-center gap-2 font-black text-ink lg:hidden">
              <Shield size={22} />
              WatchTower
            </Link>
            <div className="hidden items-center gap-2 text-sm font-semibold text-slate-600 lg:flex">
              <Radar size={18} />
              Live threat workspace
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden text-right text-sm md:block">
                <span className="block font-semibold text-ink">{user?.name}</span>
                <span className="text-slate-500">{user?.email}</span>
              </span>
              <button className="btn-secondary px-3" onClick={onLogout} title="Log out">
                <LogOut size={18} />
              </button>
            </div>
          </div>
          <nav className="mt-3 grid grid-cols-4 gap-2 lg:hidden">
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
