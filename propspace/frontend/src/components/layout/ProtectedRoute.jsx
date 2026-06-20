import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

/**
 * Route guard: blocks access to nested routes unless authenticated.
 * Unauthenticated users are redirected to /login, with the originally
 * requested path preserved in state so they can be sent back after login.
 *
 * Waits for isInitializing to resolve first, so a page refresh with a
 * valid token doesn't briefly flash a redirect before the session check
 * completes.
 */
export default function ProtectedRoute() {
  const { isAuthenticated, isInitializing } = useAuth();
  const location = useLocation();

  if (isInitializing) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <span className="h-8 w-8 animate-spin rounded-full border-2 border-ink-200 border-t-ink-800" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Outlet />;
}
