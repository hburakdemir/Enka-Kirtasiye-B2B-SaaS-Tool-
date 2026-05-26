import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser } from "../../context/authSlice";
import { Button } from "../ui";

const Navbar = () => {
  const { isAuthenticated, user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = async () => {
    await dispatch(logoutUser());
    navigate("/");
  };

  const dashboardPath =
    user?.role === "SELLER" ? "/seller" : user?.role === "DESIGNER" ? "/designer" : "/dashboard";

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-ink-950/90 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-accent-500 flex items-center justify-center">
            <span className="text-white font-display font-black text-sm">3D</span>
          </div>
          <span className="font-display font-bold text-white text-lg tracking-tight">Print Studio</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link to="/#gallery" className="text-sm text-ink-300 hover:text-white transition-colors">Galeri</Link>
          <Link to="/#how-it-works" className="text-sm text-ink-300 hover:text-white transition-colors">Nasıl Çalışır</Link>
          <Link to="/#contact" className="text-sm text-ink-300 hover:text-white transition-colors">İletişim</Link>
        </div>

        <div className="flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link to={dashboardPath}>
                <Button variant="ghost" size="sm" className="text-ink-300 hover:text-white hover:bg-white/10">
                  Dashboard
                </Button>
              </Link>
              <Button variant="outline" size="sm" onClick={handleLogout} className="border-white/20 text-ink-300 hover:text-white hover:bg-white/10">
                Çıkış
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm" className="text-ink-300 hover:text-white hover:bg-white/10">
                  Giriş Yap
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="primary" size="sm">Başla</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
