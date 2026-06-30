import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[radial-gradient(circle_at_center,_rgba(56,189,248,0.12),_transparent_40%),_linear-gradient(180deg,_#f8fbff_0%,_#f1f8ff_100%)] text-sm font-semibold text-slate-700">
        <div className="rounded-[32px] border border-slate-200/80 bg-white/90 px-8 py-6 shadow-soft">
          Loading WatchTower...
        </div>
      </div>
    );
  }

  return user ? children : <Navigate to="/login" replace />;
};
