import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './AuthContext';
import { canAccessPath } from '../layout/menuConfig';
import Forbidden from '../pages/Forbidden';

/** Sends signed-out visitors to /login, remembering where they were going. */
export function RequireAuth({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) return <Navigate to="/login" replace state={{ from: location }} />;
  return <>{children}</>;
}

/** Renders a 403 page when the signed-in user's role may not open the current route. */
export function RequireAccess({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const { pathname } = useLocation();
  if (!user || !canAccessPath(pathname, user.role)) return <Forbidden />;
  return <>{children}</>;
}
