import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../../context/authSlice";
import { Button, Input } from "../../components/ui";

const LoginPage = () => {
  const [form, setForm] = useState({ email: "", password: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isLoading } = useSelector((s) => s.auth);

  const from = location.state?.from?.pathname || null;

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(loginUser(form));
    if (loginUser.fulfilled.match(result)) {
      const role = result.payload.role;
      const dest = from || (role === "SELLER" ? "/seller" : role === "DESIGNER" ? "/designer" : "/dashboard");
      navigate(dest, { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-ink-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-accent-500 flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-display font-black text-lg">3D</span>
          </div>
          <h1 className="text-2xl font-display font-bold text-white mb-1">Giriş Yap</h1>
          <p className="text-ink-400 text-sm">Hesabınıza giriş yapın</p>
        </div>

        <div className="bg-ink-900 border border-white/5 rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-4">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-ink-300">Email</label>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="ornek@email.com"
                  required
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-ink-800 border border-white/10 text-white placeholder:text-ink-500 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-ink-300">Şifre</label>
                  <Link to="/forgot-password" className="text-xs text-accent-400 hover:text-accent-300 transition-colors">
                    Şifremi unuttum
                  </Link>
                </div>
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  required
                  className="w-full px-4 py-2.5 rounded-xl text-sm bg-ink-800 border border-white/10 text-white placeholder:text-ink-500 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all"
                />
              </div>
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full" isLoading={isLoading}>
              Giriş Yap
            </Button>
          </form>
        </div>

        <p className="text-center text-sm text-ink-500 mt-6">
          Hesabınız yok mu?{" "}
          <Link to="/register" className="text-accent-400 hover:text-accent-300 font-medium transition-colors">
            Kayıt Ol
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
