import React, { useState } from "react";
import { Link, useSearchParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { forgotPassword, resetPassword } from "../../context/authSlice";
import { Button } from "../../components/ui";

const inputClass = "w-full px-4 py-2.5 rounded-xl text-sm bg-ink-800 border border-white/10 text-white placeholder:text-ink-500 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all";

// ─── Forgot Password Page ────────────────────────────────────
export const ForgotPasswordPage = () => {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const dispatch = useDispatch();
  const { isLoading } = useSelector((s) => s.auth);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(forgotPassword({ email }));
    if (forgotPassword.fulfilled.match(result)) setSent(true);
  };

  return (
    <div className="min-h-screen bg-ink-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-accent-500 flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-2xl">🔑</span>
          </div>
          <h1 className="text-2xl font-display font-bold text-white mb-1">Şifremi Unuttum</h1>
          <p className="text-ink-400 text-sm">Email adresinize sıfırlama bağlantısı göndereceğiz</p>
        </div>

        <div className="bg-ink-900 border border-white/5 rounded-2xl p-8">
          {sent ? (
            <div className="text-center">
              <div className="text-4xl mb-4">📧</div>
              <h2 className="text-white font-semibold mb-2">Email Gönderildi</h2>
              <p className="text-ink-400 text-sm mb-6">
                <strong className="text-ink-300">{email}</strong> adresine şifre sıfırlama bağlantısı gönderdik. Gelen kutunuzu kontrol edin.
              </p>
              <Link to="/login" className="text-accent-400 hover:text-accent-300 text-sm font-medium transition-colors">
                Giriş sayfasına dön
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-ink-300">Email Adresi</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ornek@email.com"
                  required
                  className={inputClass}
                />
              </div>
              <Button type="submit" variant="primary" size="lg" className="w-full" isLoading={isLoading}>
                Sıfırlama Bağlantısı Gönder
              </Button>
              <div className="text-center">
                <Link to="/login" className="text-sm text-ink-500 hover:text-ink-300 transition-colors">
                  Giriş sayfasına dön
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

// ─── Reset Password Page ──────────────────────────────────────
export const ResetPasswordPage = () => {
  const [password, setPassword] = useState("");
  const [done, setDone] = useState(false);
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading } = useSelector((s) => s.auth);
  const token = searchParams.get("token");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(resetPassword({ token, password }));
    if (resetPassword.fulfilled.match(result)) {
      setDone(true);
      setTimeout(() => navigate("/login"), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-ink-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-accent-500 flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-2xl">🔐</span>
          </div>
          <h1 className="text-2xl font-display font-bold text-white mb-1">Yeni Şifre Belirle</h1>
          <p className="text-ink-400 text-sm">Hesabınız için güçlü bir şifre oluşturun</p>
        </div>

        <div className="bg-ink-900 border border-white/5 rounded-2xl p-8">
          {done ? (
            <div className="text-center">
              <div className="text-4xl mb-4">✅</div>
              <h2 className="text-white font-semibold mb-2">Şifreniz Güncellendi</h2>
              <p className="text-ink-400 text-sm">Giriş sayfasına yönlendiriliyorsunuz...</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-ink-300">Yeni Şifre</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="En az 8 karakter, 1 büyük harf, 1 rakam"
                  required
                  className={inputClass}
                />
                <p className="text-xs text-ink-500">En az 8 karakter, bir büyük harf ve bir rakam içermelidir.</p>
              </div>
              <Button type="submit" variant="primary" size="lg" className="w-full" isLoading={isLoading} disabled={!token}>
                Şifremi Güncelle
              </Button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
