import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { Provider, useDispatch } from "react-redux";
import { Toaster } from "react-hot-toast";
import { store } from "./context/store";
import { fetchMe } from "./context/authSlice";
import { ProtectedRoute, RoleRoute, GuestRoute } from "./components/auth/ProtectedRoute";

// Pages
import LandingPage from "./pages/public/LandingPage";
import LoginPage from "./pages/auth/LoginPage";
import RegisterPage from "./pages/auth/RegisterPage";
import { ForgotPasswordPage, ResetPasswordPage } from "./pages/auth/PasswordPages";

import UserDashboard from "./pages/user/UserDashboard";
import NewOrderPage from "./pages/user/NewOrderPage";
import OrderDetailPage from "./pages/user/OrderDetailPage";

import SellerDashboard from "./pages/seller/SellerDashboard";
import GalleryManagementPage from "./pages/seller/GalleryManagementPage";

import DesignerDashboard from "./pages/designer/DesignerDashboard";

// ─── App Initializer ──────────────────────────────────────────
const AppInitializer = ({ children }) => {
  const dispatch = useDispatch();
  useEffect(() => { dispatch(fetchMe()); }, [dispatch]);
  return children;
};

// ─── Unauthorized Page ────────────────────────────────────────
const UnauthorizedPage = () => (
  <div className="min-h-screen bg-ink-950 flex items-center justify-center text-center p-6">
    <div>
      <div className="text-6xl mb-4">🚫</div>
      <h1 className="text-2xl font-display font-bold text-white mb-2">Yetkisiz Erişim</h1>
      <p className="text-ink-400 mb-6">Bu sayfaya erişim yetkiniz bulunmuyor.</p>
      <a href="/" className="px-6 py-3 rounded-xl bg-accent-500 text-white font-medium hover:bg-accent-600 transition-colors">
        Ana Sayfaya Dön
      </a>
    </div>
  </div>
);

// ─── Main App ─────────────────────────────────────────────────
const App = () => (
  <Provider store={store}>
    <BrowserRouter>
      <AppInitializer>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: "#1a1a18",
              color: "#f5f5f3",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "12px",
              fontSize: "14px",
            },
            success: { iconTheme: { primary: "#3ab583", secondary: "#fff" } },
            error: { iconTheme: { primary: "#e85520", secondary: "#fff" } },
          }}
        />
        <Routes>
          {/* Public */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/unauthorized" element={<UnauthorizedPage />} />

          {/* Auth — guest only */}
          <Route path="/login" element={<GuestRoute><LoginPage /></GuestRoute>} />
          <Route path="/register" element={<GuestRoute><RegisterPage /></GuestRoute>} />
          <Route path="/forgot-password" element={<GuestRoute><ForgotPasswordPage /></GuestRoute>} />
          <Route path="/reset-password" element={<GuestRoute><ResetPasswordPage /></GuestRoute>} />

          {/* User Dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <RoleRoute roles={["USER"]}>
                  <UserDashboard />
                </RoleRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/new-order"
            element={
              <ProtectedRoute>
                <RoleRoute roles={["USER"]}>
                  <NewOrderPage />
                </RoleRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/dashboard/orders/:id"
            element={
              <ProtectedRoute>
                <RoleRoute roles={["USER"]}>
                  <OrderDetailPage />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          {/* Seller Dashboard */}
          <Route
            path="/seller"
            element={
              <ProtectedRoute>
                <RoleRoute roles={["SELLER"]}>
                  <SellerDashboard />
                </RoleRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/seller/orders"
            element={
              <ProtectedRoute>
                <RoleRoute roles={["SELLER"]}>
                  <SellerDashboard />
                </RoleRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/seller/gallery"
            element={
              <ProtectedRoute>
                <RoleRoute roles={["SELLER"]}>
                  <GalleryManagementPage />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          {/* Designer Dashboard */}
          <Route
            path="/designer"
            element={
              <ProtectedRoute>
                <RoleRoute roles={["DESIGNER"]}>
                  <DesignerDashboard />
                </RoleRoute>
              </ProtectedRoute>
            }
          />

          {/* Catch all */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppInitializer>
    </BrowserRouter>
  </Provider>
);

export default App;
