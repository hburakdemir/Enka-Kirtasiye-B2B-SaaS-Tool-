import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../../context/authSlice";
import { Button } from "../../components/ui";

const RegisterPage = () => {
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "" });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading } = useSelector((s) => s.auth);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(registerUser(form));
    if (registerUser.fulfilled.match(result)) {
      navigate("/login");
    }
  };

  const inputClass = "w-full px-4 py-2.5 rounded-xl text-sm bg-ink-800 border border-white/10 text-white placeholder:text-ink-500 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all";
  const labelClass = "text-sm font-medium text-ink-300";

  return (
    <div className="min-h-screen bg-ink-950 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-accent-500 flex items-center justify-center mx-auto mb-4">
            <span className="text-white font-display font-black text-lg">3D</span>
          </div>
          <h1 className="text-2xl font-display font-bold text-white mb-1">Hesap Oluştur</h1>
          <p className="text-ink-400 text-sm">Birkaç adımda başlayın</p>
        </div>

        <div className="bg-ink-900 border border-white/5 rounded-2xl p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-1.5">
                <label className={labelClass}>İsim <span className="text-accent-500">*</span></label>
                <input type="text" name="firstName" value={form.firstName} onChange={handleChange} placeholder="Ahmet" required className={inputClass} />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className={labelClass}>Soyisim <span className="text-accent-500">*</span></label>
                <input type="text" name="lastName" value={form.lastName} onChange={handleChange} placeholder="Yılmaz" required className={inputClass} />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className={labelClass}>Email <span className="text-accent-500">*</span></label>
              <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="ornek@email.com" required className={inputClass} />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className={labelClass}>Şifre <span className="text-accent-500">*</span></label>
              <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="En az 8 karakter, 1 büyük harf, 1 rakam" required className={inputClass} />
              <p className="text-xs text-ink-500">En az 8 karakter, bir büyük harf ve bir rakam içermelidir.</p>
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full" isLoading={isLoading}>
              Kayıt Ol
            </Button>
          </form>
        </div>

        <p className="text-center text-sm text-ink-500 mt-6">
          Zaten hesabınız var mı?{" "}
          <Link to="/login" className="text-accent-400 hover:text-accent-300 font-medium transition-colors">
            Giriş Yap
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
