import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../../context/authSlice";

const icons = {
  orders: "📦",
  newOrder: "➕",
  profile: "👤",
  allOrders: "📋",
  stats: "📊",
  gallery: "🖼️",
  designer: "🎨",
  logout: "🚪",
};

const navByRole = {
  USER: [
    { to: "/dashboard", label: "Siparişlerim", icon: icons.orders, end: true },
    { to: "/dashboard/new-order", label: "Yeni Sipariş", icon: icons.newOrder },
    { to: "/dashboard/profile", label: "Profilim", icon: icons.profile },
  ],
  SELLER: [
    { to: "/seller", label: "İstatistikler", icon: icons.stats, end: true },
    { to: "/seller/orders", label: "Tüm Siparişler", icon: icons.allOrders },
    { to: "/seller/gallery", label: "Galeri Yönetimi", icon: icons.gallery },
  ],
  DESIGNER: [
    { to: "/designer", label: "İşlerim", icon: icons.designer, end: true },
  ],
};

const DashboardLayout = ({ children }) => {
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const navItems = navByRole[user?.role] || [];

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-ink-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-ink-950 flex flex-col fixed inset-y-0 left-0 z-30">
        <div className="h-16 flex items-center px-6 border-b border-white/5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-accent-500 flex items-center justify-center">
              <span className="text-white font-display font-black text-sm">3D</span>
            </div>
            <span className="font-display font-bold text-white text-lg">Print Studio</span>
          </div>
        </div>

        {/* User info */}
        <div className="px-6 py-4 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-accent-500/20 border border-accent-500/30 flex items-center justify-center">
              <span className="text-accent-400 text-sm font-bold">
                {user?.firstName?.[0]}{user?.lastName?.[0]}
              </span>
            </div>
            <div className="min-w-0">
              <p className="text-sm font-medium text-white truncate">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-xs text-ink-400 capitalize">
                {user?.role === "USER" ? "Kullanıcı" : user?.role === "SELLER" ? "Satıcı" : "Tasarımcı"}
              </p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-accent-500/15 text-accent-400 border border-accent-500/20"
                    : "text-ink-400 hover:text-white hover:bg-white/5"
                }`
              }
            >
              <span className="text-base">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="px-4 py-4 border-t border-white/5">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-ink-400 hover:text-white hover:bg-white/5 transition-all"
          >
            <span className="text-base">{icons.logout}</span>
            Çıkış Yap
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 ml-64 min-h-screen">
        <div className="max-w-6xl mx-auto p-8">{children}</div>
      </main>
    </div>
  );
};

export default DashboardLayout;
