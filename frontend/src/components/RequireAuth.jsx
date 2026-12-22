// @ts-check
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { PageLoader } from './ui';

const FullPageLoader = () => (
  <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
    <PageLoader />
  </div>
);

/** @param {{ roles?: import('../context/AuthContext').Role[], children: import('react').ReactNode }} props */
export function RequireAuth({ roles, children }) {
  const { user, initializing } = useAuth();
  const location = useLocation();
  if (initializing) return <FullPageLoader />;
  if (!user) return <Navigate to={`/login?next=${encodeURIComponent(location.pathname + location.search)}`} replace />;
  if (roles && !roles.includes(user.role)) return <Navigate to="/app" replace />;
  return children;
}

// chỉ nhận đường dẫn nội bộ, chặn kiểu ?next=//evil.com
/** @param {string | null | undefined} v @returns {string} */
export const safeNext = (v) => (v && v.startsWith('/') && !v.startsWith('//') ? v : '/app');

// Đăng nhập xong component này render lại trước khi trang login kịp chuyển nên cũng phải xử lý ?next=
/** @param {{ children: import('react').ReactNode }} props */
export function GuestOnly({ children }) {
  const { user, initializing } = useAuth();
  const location = useLocation();
  if (initializing) return <FullPageLoader />;
  if (user) return <Navigate to={safeNext(new URLSearchParams(location.search).get('next'))} replace />;
  return children;
}
