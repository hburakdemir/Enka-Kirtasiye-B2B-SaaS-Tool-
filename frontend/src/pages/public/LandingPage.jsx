import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { galleryApi } from "../../api/services";
import Navbar from "../../components/layout/Navbar";

const steps = [
  {
    num: "01",
    title: "Sipariş Ver",
    desc: "Görsellerinizi yükleyin ve projenizi detaylıca açıklayın.",
    icon: "📤",
  },
  {
    num: "02",
    title: "Onay Süreci",
    desc: "Ekibimiz siparişinizi inceler ve en kısa sürede onaylar.",
    icon: "✅",
  },
  {
    num: "03",
    title: "3D Tasarım",
    desc: "Uzman tasarımcımız projenizi hayata geçirir.",
    icon: "🎨",
  },
  {
    num: "04",
    title: "Teslim",
    desc: "Tamamlanan ürün kapınıza kadar teslim edilir.",
    icon: "🚚",
  },
];

const testimonials = [
  {
    name: "Ayşe K.",
    role: "Mimar",
    text: "Proje modellerimi 3D baskıya dönüştürmek için mükemmel bir hizmet. Kalite ve hız konusunda beklentilerimi aştı.",
    avatar: "A",
  },
  {
    name: "Murat D.",
    role: "Ürün Tasarımcısı",
    text: "Sipariş sürecini takip edebilmek çok büyük avantaj. Gerçek zamanlı durum bildirimleri harika.",
    avatar: "M",
  },
  {
    name: "Elif S.",
    role: "Girişimci",
    text: "Prototip üretim sürecini çok hızlandırdı. Kesinlikle tekrar tercih edeceğim.",
    avatar: "E",
  },
];

const faqs = [
  {
    q: "Hangi dosya formatlarını gönderebilirim?",
    a: "JPEG, PNG ve WebP formatındaki görselleri yükleyebilirsiniz. Her sipariş için en fazla 10 görsel ekleyebilirsiniz.",
  },
  {
    q: "Teslimat süresi ne kadar?",
    a: "Siparişin karmaşıklığına göre genellikle 3-7 iş günü içinde teslim yapılmaktadır.",
  },
  {
    q: "Sipariş durumumu nasıl takip edebilirim?",
    a: "Dashboard'unuzdan anlık durum takibi yapabilir, her durum değişikliğinde email bildirimi alırsınız.",
  },
  {
    q: "Sipariş reddedilirse ne olur?",
    a: "Reddedilen siparişler için sebep belirtilir. Gerekli düzenlemeleri yaparak yeni sipariş oluşturabilirsiniz.",
  },
];

const LandingPage = () => {
  const [gallery, setGallery] = useState([]);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    galleryApi.getAll().then((res) => setGallery(res.data.data.images)).catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-ink-950 text-white">
      <Navbar />

      {/* ─── Hero ──────────────────────────────────────────────── */}
      <section className="pt-32 pb-24 px-6 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-accent-500/10 blur-[120px] rounded-full" />
        </div>

        <div className="max-w-5xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-ink-300 mb-8">
            <span className="w-2 h-2 rounded-full bg-jade-400 animate-pulse" />
            Siparişler alınıyor
          </div>

          <h1 className="font-display text-5xl md:text-7xl font-black tracking-tight leading-[1.05] mb-6">
            Tasarımlarınızı
            <br />
            <span className="text-accent-400">Gerçeğe Dönüştürün</span>
          </h1>

          <p className="text-lg text-ink-300 max-w-xl mx-auto mb-10 leading-relaxed">
            Profesyonel 3D baskı hizmetimizle hayalinizdeki ürünleri üretin.
            Hızlı, kaliteli ve güvenilir.
          </p>

          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link
              to="/register"
              className="px-8 py-4 rounded-2xl bg-accent-500 hover:bg-accent-600 text-white font-semibold text-base transition-all hover:shadow-lg hover:shadow-accent-500/25 hover:-translate-y-0.5"
            >
              Ücretsiz Başla →
            </Link>
            <a
              href="#how-it-works"
              className="px-8 py-4 rounded-2xl border border-white/10 hover:bg-white/5 text-ink-300 font-medium text-base transition-all"
            >
              Nasıl Çalışır?
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mt-16 max-w-lg mx-auto">
            {[
              { val: "500+", label: "Tamamlanan Sipariş" },
              { val: "4.9★", label: "Ortalama Puan" },
              { val: "3-7", label: "Gün Teslimat" },
            ].map((s) => (
              <div key={s.val} className="text-center">
                <p className="text-2xl font-display font-black text-accent-400">{s.val}</p>
                <p className="text-xs text-ink-500 mt-0.5">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Gallery ───────────────────────────────────────────── */}
      {gallery.length > 0 && (
        <section id="gallery" className="py-20 px-6 bg-ink-900/50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">Örnek Çalışmalar</h2>
              <p className="text-ink-400">Daha önce tamamladığımız projelerden örnekler</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {gallery.map((img) => (
                <div key={img.id} className="relative group aspect-square rounded-2xl overflow-hidden bg-ink-800">
                  <img
                    src={img.url}
                    alt={img.title || "gallery"}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  {img.title && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <p className="text-sm font-medium text-white">{img.title}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── How It Works ──────────────────────────────────────── */}
      <section id="how-it-works" className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">Nasıl Çalışır?</h2>
            <p className="text-ink-400">Dört adımda hayalinizdeki ürün kapınızda</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {steps.map((step, idx) => (
              <div key={step.num} className="relative">
                {idx < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 left-full w-full h-px bg-gradient-to-r from-accent-500/40 to-transparent -translate-y-1/2 z-0" />
                )}
                <div className="relative z-10 text-center">
                  <div className="w-20 h-20 rounded-2xl bg-ink-800 border border-white/5 flex flex-col items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">{step.icon}</span>
                    <span className="text-xs font-mono text-accent-400 mt-0.5">{step.num}</span>
                  </div>
                  <h3 className="font-display font-semibold text-white mb-2">{step.title}</h3>
                  <p className="text-sm text-ink-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Testimonials ──────────────────────────────────────── */}
      <section className="py-20 px-6 bg-ink-900/50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">Müşteri Yorumları</h2>
            <p className="text-ink-400">Memnun müşterilerimiz ne diyor?</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="p-6 rounded-2xl bg-ink-800/50 border border-white/5 hover:border-white/10 transition-all"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-accent-500/20 border border-accent-500/30 flex items-center justify-center font-bold text-accent-400">
                    {t.avatar}
                  </div>
                  <div>
                    <p className="font-semibold text-white text-sm">{t.name}</p>
                    <p className="text-xs text-ink-500">{t.role}</p>
                  </div>
                </div>
                <p className="text-sm text-ink-300 leading-relaxed">"{t.text}"</p>
                <div className="flex gap-1 mt-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span key={i} className="text-accent-400 text-sm">★</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Contact / CTA ─────────────────────────────────────── */}
      <section id="contact" className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="p-10 rounded-3xl bg-gradient-to-br from-accent-500/20 to-accent-600/10 border border-accent-500/20">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-3">
              Projenizi Başlatmaya Hazır mısınız?
            </h2>
            <p className="text-ink-300 mb-8">
              Hemen üye olun ve ilk siparişinizi verin. Sorularınız için bize ulaşabilirsiniz.
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <Link
                to="/register"
                className="px-8 py-4 rounded-2xl bg-accent-500 hover:bg-accent-600 text-white font-semibold transition-all hover:shadow-lg hover:shadow-accent-500/25"
              >
                Hemen Başla
              </Link>
              <a
                href="mailto:info@3dprintstudio.com"
                className="px-8 py-4 rounded-2xl border border-white/10 hover:bg-white/5 text-ink-300 font-medium transition-all"
              >
                İletişime Geç
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FAQ ───────────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-ink-900/50">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold mb-3">Sık Sorulan Sorular</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-white/5 bg-ink-800/50 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full text-left px-6 py-4 flex items-center justify-between gap-4"
                >
                  <span className="font-medium text-white text-sm">{faq.q}</span>
                  <span className={`text-ink-400 transition-transform ${openFaq === idx ? "rotate-180" : ""}`}>
                    ↓
                  </span>
                </button>
                {openFaq === idx && (
                  <div className="px-6 pb-5">
                    <p className="text-sm text-ink-400 leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-accent-500 flex items-center justify-center">
              <span className="text-white font-display font-black text-xs">3D</span>
            </div>
            <span className="font-display font-bold text-white">Print Studio</span>
          </div>
          <p className="text-xs text-ink-600">© 2025 3D Print Studio. Tüm hakları saklıdır.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
