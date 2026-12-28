import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '@/stores/authStore';

/**
 * RequireLogin — route guard for surfaces that are not public yet.
 *
 * Sends an unauthenticated visitor to /login and preserves the intended
 * destination so PostLoginRedirect can return them there.
 *
 * Used by /the-council while the 2027 season is being built: the page exists
 * publicly in the codebase, but only signed-in users can read it.
 */
export const RequireLogin: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isLoading } = useAuthStore();
  const location = useLocation();

  if (isLoading) {
    return (
      <div
        style={{
          minHeight: '60vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: 'system-ui, sans-serif',
          fontSize: 13,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: '#616170',
        }}
      >
        Loading
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  return <>{children}</>;
};

export default RequireLogin;
