import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

// ─── Loading Spinner ──────────────────────────────────────────
const Spinner = () => (
  <div className="min-h-screen flex items-center justify-center bg-ink-950">
    <div className="flex flex-col items-center gap-4">
      <div className="w-10 h-10 border-2 border-accent-500 border-t-transparent rounded-full animate-spin" />
      <span className="text-ink-400 text-sm font-mono">Yükleniyor...</span>
    </div>
  </div>
);

// ─── Must Be Authenticated ────────────────────────────────────
export const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isInitializing } = useSelector((s) => s.auth);
  const location = useLocation();

  if (isInitializing) return <Spinner />;
  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />;

  return children;
};

// ─── Role-Based Route ─────────────────────────────────────────
export const RoleRoute = ({ children, roles }) => {
  const { user, isInitializing } = useSelector((s) => s.auth);
  const location = useLocation();

  if (isInitializing) return <Spinner />;
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  if (!roles.includes(user.role)) return <Navigate to="/unauthorized" replace />;

  return children;
};

// ─── Guest Only (redirect if logged in) ──────────────────────
export const GuestRoute = ({ children }) => {
  const { isAuthenticated, user, isInitializing } = useSelector((s) => s.auth);

  if (isInitializing) return <Spinner />;

  if (isAuthenticated && user) {
    const dashMap = { USER: "/dashboard", SELLER: "/seller", DESIGNER: "/designer" };
    return <Navigate to={dashMap[user.role] || "/"} replace />;
  }

  return children;
};
